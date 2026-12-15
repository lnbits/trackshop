use crate::{Result, host::*, lnbits::extension::host as wit, model::*, split as payments};
use serde_json::{Value, json};
pub fn list_wallets(_: Value) -> Result {
    Ok(json!(wallets()))
}
pub fn select_stream(v: Value) -> Result {
    let wallet = owned(&v)?;
    let origin = url(v["origin"].as_str().ok_or("Missing server origin.")?, true)?;
    ensure_job()?;
    let s = transaction(|tx| {
        let mut rows: Vec<Stream> =
            page("streams", json!({"wallet":wallet}), "id", 1, 0, Some(tx))?;
        if let Some(s) = rows.pop() {
            return Ok(s);
        }
        let s = Stream {
            id: id("stream"),
            wallet: wallet.into(),
            origin,
            fee_pct: 10,
            current_track: String::new(),
        };
        set_in("streams", &s, Some(tx))?;
        Ok(s)
    })?;
    catalog(s)
}
pub fn overview(v: Value) -> Result {
    catalog(get("streams", key(&v, "stream_id")?)?)
}
pub fn fee(v: Value) -> Result {
    let mut s: Stream = get("streams", key(&v, "stream_id")?)?;
    s.fee_pct = v["fee_pct"]
        .as_u64()
        .filter(|n| *n <= 100)
        .ok_or("Use a whole percent from 0 to 100.")?;
    set("streams", &s)?;
    catalog(s)
}
pub fn current(v: Value) -> Result {
    let mut s: Stream = get("streams", key(&v, "stream_id")?)?;
    let track = v["track_id"].as_str().unwrap_or_default();
    if !track.is_empty() && get::<Track>("tracks", track)?.livestream != s.id {
        return Err("Wrong stream.");
    }
    s.current_track = track.into();
    set("streams", &s)?;
    catalog(s)
}
pub fn receiver(v: Value) -> Result {
    let row = json!({"id":format!("r_{}",secret()),"name":key(&v,"name")?,"wallet":owned(&v)?});
    set("receivers", &row)?;
    Ok(row)
}
pub fn receivers(_: Value) -> Result {
    Ok(json!(page::<Value>(
        "receivers",
        json!({}),
        "name",
        100,
        0,
        None
    )?))
}
pub fn add_track(v: Value) -> Result {
    let stream = key(&v, "stream_id")?.to_owned();
    save(&v, &stream, &id("track"))
}
pub fn update_track(v: Value) -> Result {
    let old: Track = get("tracks", key(&v, "track_id")?)?;
    save(&v, &old.livestream, &old.id)
}
pub fn delete_track(v: Value) -> Result {
    let t: Track = get("tracks", key(&v, "track_id")?)?;
    let mut s: Stream = get("streams", &t.livestream)?;
    transaction(|tx| {
        if t.id == s.current_track {
            s.current_track.clear();
            set_in("streams", &s, Some(tx))?
        }
        remove("tracks", &t.id, tx)?;
        Ok(Value::Null)
    })
}
pub fn sales(v: Value) -> Result {
    let s: Stream = get("streams", key(&v, "stream_id")?)?;
    let mut rows = page::<Sale>(
        "sales",
        json!({"livestream":s.id,"paid":true}),
        "created",
        100,
        0,
        None,
    )?;
    rows.reverse();
    Ok(json!(rows.iter().map(Sale::view).collect::<Vec<_>>()))
}
pub fn resume(v: Value) -> Result {
    let mut sale: Sale = get("sales", key(&v, "sale_id")?)?;
    if sale.state == "grant" {
        payments::change(&mut sale, |s| {
            s.state = "ready".into();
            s.active = true;
            Ok(())
        })?;
    }
    // An interactive action can reconcile, but may never spend using the caller's authority.
    Ok(payments::advance(&sale.id, false, true)?.view())
}
pub fn live(v: Value) -> Result {
    let s: Stream = get("streams", key(&v, "stream_id")?)?;
    if s.current_track.is_empty() {
        return Err("This livestream is offline.");
    }
    details(get("tracks", &s.current_track)?, s)
}
pub fn offer(v: Value) -> Result {
    let t: Track = get("tracks", key(&v, "track_id")?)?;
    let s: Stream = get("streams", &t.livestream)?;
    details(t, s)
}
pub fn charge(v: Value) -> Result {
    let t: Track = get("tracks", key(&v, "track_id")?)?;
    let (amount, comment) = t.quote(&v)?;
    let s: Stream = get("streams", &t.livestream)?;
    let producer: Producer = get("producers", &t.producer)?;
    let memo = t.metadata(&producer.name);
    let proof = secret();
    let qualifies = !t.download_url.is_empty() && amount * 1000 >= t.price_msat;
    let mut sale = Sale {
        id: id("sale"),
        wallet: s.wallet,
        track: t.id,
        livestream: s.id,
        title: t.name,
        receiver: producer.receiver,
        name: producer.name,
        amount,
        share: split(amount, s.fee_pct)?,
        comment,
        url: if qualifies {
            t.download_url
        } else {
            String::new()
        },
        proof: if qualifies { proof } else { String::new() },
        created: now(),
        checked: now(),
        state: "issuing".into(),
        ..Default::default()
    };
    set("sales", &sale)?;
    let (hash, pr, _) = invoice(&sale.id, amount, Some(&memo), "DJ Livestream")?;
    transaction(|tx| {
        if exists_in("claims", &hash, Some(tx)) {
            return Err("Duplicate invoice.");
        }
        sale.hash = hash;
        sale.state = "waiting".into();
        sale.active = true;
        set_in("claims", &json!({"id":sale.hash,"sale":sale.id}), Some(tx))?;
        set_in("sales", &sale, Some(tx))
    })?;
    let mut reply = json!({"pr":pr,"routes":[]});
    if qualifies {
        reply["successAction"] = json!({"tag":"url","description":format!("Download {}",sale.title),"url":format!("{}/ext/trackshop/download/{}/{}",s.origin,sale.id,sale.proof)})
    }
    Ok(reply)
}
pub fn download(v: Value) -> Result {
    let sale: Sale = get("sales", key(&v, "sale_id")?)?;
    let proof = key(&v, "proof")?;
    if proof != sale.proof {
        return Err("Invalid receipt.");
    }
    payments::advance(&sale.id, false, false)?.entitlement(proof)
}
pub fn record_payment(evt: Value) -> Result {
    let id = key(&evt["extra"], "source_id")?;
    if id.starts_with("r_") {
        // Only the producer account may attest to its incoming invoice.
        let row: Value = get("receivers", id)?;
        let hash = key(&evt, "paymentHash")?;
        if evt["extension"] != "trackshop"
            || evt["status"] != "success"
            || evt["pending"] != false
            || evt["walletId"] != row["wallet"]
        {
            return Err("Invalid producer event.");
        }
        let s = status(hash, id);
        if !s.paid || s.failed || s.pending || s.amount_msat <= 0 || evt["amount"] != s.amount_msat
        {
            return Err("Invalid producer credit.");
        }
        set(
            "settlements",
            &json!({"id":hash,"receiver":id,"amount":s.amount_msat}),
        )?;
        return Ok(json!({"ok":true}));
    }
    let sale: Sale = get("sales", id)?;
    sale.event(&evt)?;
    payments::advance(id, true, false)?;
    Ok(json!({"ok":true}))
}
pub fn recover(_: Value) -> Result {
    for mut sale in page::<Sale>("sales", json!({"active":true}), "checked", 10, 0, None)? {
        sale.checked = now();
        set("sales", &sale)?;
        payments::advance(&sale.id, true, true)?;
    }
    Ok(json!({"ok":true}))
}
fn details(t: Track, s: Stream) -> Result {
    if t.livestream != s.id {
        return Err("Invalid stream.");
    }
    let producer: Producer = get("producers", &t.producer)?;
    let (min, max) = t.range();
    Ok(
        json!({"tag":"payRequest","callback":format!("{}/api/v1/ext/trackshop/lnurl/cb/{}?version={}",s.origin,t.id,t.version),"minSendable":min,"maxSendable":max,"metadata":t.metadata(&producer.name),"commentAllowed":300}),
    )
}
fn owned(v: &Value) -> Result<&str> {
    let w = key(v, "wallet")?;
    if !wallets().iter().any(|r| r["value"] == w) {
        return Err("Choose an owned Lightning wallet.");
    }
    Ok(w)
}
fn catalog(s: Stream) -> Result {
    let tracks = page::<Track>("tracks", json!({"livestream":s.id}), "name", 100, 0, None)?;
    let producers = page::<Producer>(
        "producers",
        json!({"livestream":s.id}),
        "name",
        100,
        0,
        None,
    )?;
    Ok(
        json!({"livestream":s,"tracks":tracks,"producers":producers.iter().map(|p|json!({"id":p.id,"name":p.name})).collect::<Vec<_>>()}),
    )
}
fn save(v: &Value, stream: &str, track_id: &str) -> Result {
    let s: Stream = get("streams", stream)?;
    let price = v["price_msat"]
        .as_u64()
        .filter(|n| *n <= 100000000000 && n.is_multiple_of(1000))
        .ok_or("Enter a nonnegative amount in whole sats.")?;
    let link = url(v["download_url"].as_str().unwrap_or_default(), false)?;
    let name = key(v, "name")?;
    let new = if v["producer_id"].is_null() {
        let code = key(v, "receiver")?;
        let raw = wit::storage_get_public(&wit::StorageGetRequest {
            table: "receivers".into(),
            id: code.into(),
            tx_id: None,
        });
        let public: Value = serde_json::from_str(&raw.data_json.ok_or("Invalid producer code.")?)
            .map_err(|_| "Invalid producer.")?;
        if public["id"] != code || public["name"] != v["producer_name"] {
            return Err("Producer name and receiver code must match.");
        }
        if exists_in("receivers", code, None)
            && get::<Value>("receivers", code)?["wallet"] == s.wallet
        {
            return Err("Select a different producer wallet.");
        }
        Some(Producer {
            id: id("artist"),
            livestream: stream.into(),
            name: key(&public, "name")?.into(),
            receiver: code.into(),
        })
    } else {
        None
    };
    transaction(|tx| {
        let producer = if let Some(row) = new {
            set_in("producers", &row, Some(tx))?;
            row
        } else {
            get_in("producers", key(v, "producer_id")?, Some(tx))?
        };
        if producer.livestream != stream {
            return Err("Producer belongs to another stream.");
        }
        let t = Track {
            id: track_id.into(),
            livestream: stream.into(),
            producer: producer.id,
            name: name.into(),
            price_msat: price,
            download_url: link,
            version: id("offer"),
        };
        set_in("tracks", &t, Some(tx))?;
        Ok(json!(t))
    })
}

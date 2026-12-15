use crate::Result;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
#[derive(Serialize, Deserialize)]
pub struct Stream {
    pub id: String,
    pub wallet: String,
    pub origin: String,
    pub current_track: String,
    pub fee_pct: u64,
}
#[derive(Serialize, Deserialize)]
pub struct Producer {
    pub id: String,
    pub name: String,
    pub receiver: String,
    pub livestream: String,
}
#[derive(Serialize, Deserialize)]
pub struct Track {
    pub id: String,
    pub livestream: String,
    pub name: String,
    pub producer: String,
    pub price_msat: u64,
    pub download_url: String,
    pub version: String,
}
impl Track {
    pub fn range(&self) -> (u64, u64) {
        let min = if self.price_msat == 0 {
            100000
        } else {
            self.price_msat.min(100000)
        };
        (min, 50000000.max(self.price_msat * 5))
    }
    pub fn metadata(&self, producer: &str) -> String {
        let mut desc = format!(
            "'{}', from {producer}. Like this track? Send some sats in appreciation.",
            self.name
        );
        if !self.download_url.is_empty() {
            desc.push_str(&format!(
                " Send {} sats or more and you can download it.",
                self.price_msat / 1000
            ))
        }
        json!([["text/plain", desc]]).to_string()
    }
    pub fn quote(&self, v: &Value) -> Result<(u64, String)> {
        let (min, max) = self.range();
        let amount = key(v, "amount")?
            .parse::<u64>()
            .map_err(|_| "Invalid amount.")?;
        if v["version"] != self.version
            || !(min..=max).contains(&amount)
            || !amount.is_multiple_of(1000)
        {
            return Err("Use whole satoshis within the current offer.");
        }
        let comment = v["comment"].as_str().unwrap_or_default();
        if comment.chars().count() > 300 || comment.chars().any(|c| c.is_control()) {
            return Err("Invalid comment.");
        }
        Ok((amount / 1000, comment.into()))
    }
}
#[derive(Serialize, Deserialize, Default, Clone, PartialEq)]
pub struct Sale {
    pub id: String,
    pub livestream: String,
    pub track: String,
    pub wallet: String,
    pub receiver: String,
    pub title: String,
    pub name: String,
    pub amount: u64,
    pub share: u64,
    pub url: String,
    pub proof: String,
    pub comment: String,
    pub hash: String,
    pub payout: String,
    pub checking: String,
    pub state: String,
    pub paid: bool,
    pub active: bool,
    pub created: u64,
    pub checked: u64,
}
impl Sale {
    pub fn view(&self) -> Value {
        json!({"id":self.id,"track":self.track,"title":self.title,"producer":self.name,"amount":self.amount,"producer_share":self.share,"comment":self.comment,"paid":self.paid,"state":self.state,"created":self.created})
    }
    pub fn entitlement(&self, proof: &str) -> Result {
        if !self.paid || self.proof.is_empty() || self.proof != proof || self.url.is_empty() {
            return Err("Download not authorized.");
        }
        Ok(json!({"title":self.title,"url":self.url}))
    }
    pub fn event(&self, v: &Value) -> Result<()> {
        if v["extension"] != "trackshop"
            || v["status"] != "success"
            || v["pending"] != false
            || v["amount"] != self.amount * 1000
            || v["walletId"] != self.wallet
            || v["extra"]["source_id"] != self.id
            || self.hash.is_empty()
            || v["paymentHash"] != self.hash
        {
            return Err("Unexpected payment.");
        }
        Ok(())
    }
    pub fn settle(&mut self, msat: i64) -> Result<()> {
        if self.state != "waiting"
            || self.hash.is_empty()
            || self.paid
            || msat != (self.amount * 1000) as i64
        {
            return Err("Wrong settlement.");
        }
        self.paid = true;
        if self.share == 0 {
            self.complete()
        } else {
            self.state = "ready".into()
        }
        Ok(())
    }
    pub fn reserve(&mut self, hash: &str) -> Result<()> {
        if !self.paid
            || self.state != "ready"
            || hash.is_empty()
            || self.hash == hash
            || self.share == 0
            || self.share > self.amount
        {
            return Err("Cannot reserve payout.");
        }
        self.payout = hash.into();
        self.state = "reserved".into();
        self.checking.clear();
        Ok(())
    }
    pub fn confirmed(&mut self, hash: &str, msat: u64) -> Result<()> {
        if self.state != "reserved"
            || self.payout != hash
            || hash.is_empty()
            || msat != self.share * 1000
        {
            return Err("Payout mismatch.");
        }
        self.complete();
        Ok(())
    }
    fn complete(&mut self) {
        self.state = "complete".into();
        self.active = false
    }
}
pub fn key<'a>(v: &'a Value, k: &str) -> Result<&'a str> {
    v[k].as_str()
        .filter(|s| !s.trim().is_empty() && s.len() <= 128 && !s.chars().any(char::is_control))
        .ok_or("Missing or invalid field.")
}
pub fn split(sats: u64, fee: u64) -> Result<u64> {
    if fee > 100 || sats == 0 || sats > 500000000 {
        return Err("Invalid rate or amount.");
    }
    Ok(sats * (100 - fee) / 100)
}
pub fn url(raw: &str, origin: bool) -> Result<String> {
    if raw.is_empty() && !origin {
        return Ok(String::new());
    }
    if raw.len() > 2048
        || raw
            .chars()
            .any(|c| c.is_control() || c.is_whitespace() || c == '\\')
    {
        return Err("Invalid URL.");
    }
    let host = raw
        .strip_prefix("https://")
        .or_else(|| {
            raw.strip_prefix("http://")
                .filter(|h| origin && h.starts_with("127.0.0.1:"))
        })
        .ok_or("Use an HTTPS URL.")?;
    let authority = host.split(['/', '?', '#']).next().unwrap_or_default();
    let (host_name, port) = authority.split_once(':').unwrap_or((authority, "443"));
    if (origin && host != authority)
        || host_name.is_empty()
        || !host_name
            .bytes()
            .all(|c| c.is_ascii_alphanumeric() || c == b'.' || c == b'-')
        || port.parse::<u16>().unwrap_or_default() == 0
    {
        return Err("Invalid URL.");
    }
    Ok(raw.into())
}

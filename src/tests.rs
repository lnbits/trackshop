use crate::model::*;
use serde_json::json;
fn track() -> Track {
    Track {
        id: "track".into(),
        livestream: "dj".into(),
        name: "Tune".into(),
        producer: "artist".into(),
        price_msat: 500000,
        download_url: "https://example.org/song".into(),
        version: "v1".into(),
    }
}
fn sale() -> Sale {
    Sale {
        id: "sale".into(),
        wallet: "dj".into(),
        amount: 20,
        share: 18,
        hash: "in".into(),
        state: "waiting".into(),
        active: true,
        proof: "private".into(),
        url: "https://example.org/song".into(),
        ..Default::default()
    }
}
#[test]
fn range() {
    let mut t = track();
    assert_eq!(t.range(), (100000, 50000000));
    t.price_msat = 20000;
    assert_eq!(t.range(), (20000, 50000000));
    t.price_msat = 50000000;
    assert_eq!(t.range(), (100000, 250000000));
    assert!(t.metadata("Artist").contains("50000 sats"));
}
#[test]
fn exact_quote() {
    let t = track();
    for amount in ["0", "-1", "1.5", "2000", "100001", "51000000"] {
        assert!(t.quote(&json!({"amount":amount,"version":"v1"})).is_err())
    }
    let mut v = json!({"amount":"100000","version":"v1","comment":"a".repeat(300)});
    assert_eq!(t.quote(&v).unwrap().0, 100);
    v["comment"] = json!("a".repeat(301));
    assert!(t.quote(&v).is_err());
    v["comment"] = json!("");
    v["version"] = json!("v0");
    assert!(t.quote(&v).is_err());
}
#[test]
fn fee_rounding() {
    assert_eq!(split(20, 10), Ok(18));
    assert_eq!(split(19, 10), Ok(17));
    assert_eq!(split(20, 100), Ok(0));
    assert_eq!(split(1, 0), Ok(1));
    assert!(split(10, 101).is_err());
    assert!(split(u64::MAX, 0).is_err())
}
#[test]
fn receipt() {
    let mut s = sale();
    assert!(s.entitlement("private").is_err());
    s.settle(20000).unwrap();
    assert!(s.entitlement("wrong").is_err());
    assert!(s.entitlement("private").is_ok());
    s.url.clear();
    assert!(s.entitlement("private").is_err());
    assert!(s.view().get("proof").is_none());
}
#[test]
fn event_binding() {
    let v = json!({"extension":"trackshop","walletId":"dj","extra":{"source_id":"sale"},"paymentHash":"in","amount":20000,"pending":false,"status":"success"});
    sale().event(&v).unwrap();
    for k in [
        "extension",
        "walletId",
        "extra",
        "paymentHash",
        "amount",
        "pending",
        "status",
    ] {
        let mut bad = v.clone();
        bad[k] = json!(-20000);
        assert!(sale().event(&bad).is_err())
    }
}
#[test]
fn no_second_spend() {
    let mut s = sale();
    assert!(s.reserve("out").is_err());
    assert!(s.settle(-20000).is_err());
    s.settle(20000).unwrap();
    assert!(s.settle(20000).is_err());
    assert!(s.reserve("in").is_err());
    s.reserve("out").unwrap();
    let mut restored: Sale = serde_json::from_value(json!(s)).unwrap();
    assert!(restored.reserve("again").is_err());
    assert!(restored.confirmed("other", 18000).is_err());
    assert!(restored.confirmed("out", 17999).is_err());
    restored.confirmed("out", 18000).unwrap();
    assert!(!restored.active);
    assert!(restored.reserve("again").is_err())
}
#[test]
fn link_safety() {
    for link in [
        "https://a@b",
        "https://a\\b",
        "https://a\nb",
        "http://example.org",
        "file:///tmp/song",
        "javascript:demo",
    ] {
        assert!(url(link, false).is_err())
    }
    assert!(url("https://example.org/path", true).is_err());
    assert!(url("https://example.org/track?id=1", false).is_ok());
}

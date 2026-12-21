use crate::{Result, host::*, lnbits::extension::host as wit, model::Sale};
use serde_json::json;

pub fn advance(id: &str, background: bool, refresh: bool) -> Result<Sale> {
    let mut sale: Sale = get("sales", id)?;
    if sale.state == "waiting" {
        let s = status(&sale.hash, &sale.id);
        if s.paid && !s.failed && !s.pending {
            change(&mut sale, |v| v.settle(s.amount_msat))?
        } else if s.failed && !s.paid && !s.pending {
            change(&mut sale, |v| {
                v.state = "expired".into();
                v.active = false;
                Ok(())
            })?;
        }
    }
    if sale.state == "reserved" {
        // Check the exact producer invoice, including interruptions before a checking ID was returned.
        let proof = wit::storage_get_public(&wit::StorageGetRequest {
            table: "settlements".into(),
            id: sale.payout.clone(),
            tx_id: None,
        });
        let ack: serde_json::Value =
            serde_json::from_str(proof.data_json.as_deref().unwrap_or("null"))
                .map_err(|_| "Invalid settlement receipt.")?;
        if ack["id"] == sale.payout
            && ack["receiver"] == sale.receiver
            && ack["amount"] == sale.share * 1000
        {
            let hash = sale.payout.clone();
            change(&mut sale, |v| v.confirmed(&hash, v.share * 1000))?
        } else if refresh && !sale.checking.is_empty() {
            let p = wit::refresh_payment(&wit::RefreshPaymentRequest {
                wallet_id: sale.wallet.clone(),
                checking_id: sale.checking.clone(),
            });
            if p.checking_id == sale.checking
                && p.payment_hash == sale.payout
                && p.amount_msat == sale.share * 1000
                && !p.pending
                && p.success
                && p.status == "success"
            {
                change(&mut sale, |v| v.confirmed(&p.payment_hash, p.amount_msat))?
            }
        }
    }
    if background && sale.state == "ready" {
        send(&mut sale)?
    }
    Ok(sale)
}
pub fn change(sale: &mut Sale, f: impl FnOnce(&mut Sale) -> Result<()>) -> Result<()> {
    *sale = transaction(|tx| {
        let mut current: Sale = get_in("sales", &sale.id, Some(tx))?;
        if current != *sale {
            return Err("Sale changed.");
        }
        f(&mut current)?;
        set_in("sales", &current, Some(tx))?;
        Ok(current)
    })?;
    Ok(())
}
fn send(sale: &mut Sale) -> Result<()> {
    let (hash, pr, _) = invoice(&sale.receiver, sale.share, None, "Track producer share")?;
    *sale = transaction(|tx| {
        let mut current: Sale = get_in("sales", &sale.id, Some(tx))?;
        if current != *sale || exists_in("claims", &hash, Some(tx)) {
            return Err("Duplicate producer invoice.");
        }
        current.reserve(&hash)?;
        set_in("claims", &json!({"id":hash,"sale":sale.id}), Some(tx))?;
        set_in("sales", &current, Some(tx))?;
        Ok(current)
    })?;
    let p = wit::pay_invoice(&wit::PayInvoiceRequest {
        wallet_id: sale.wallet.clone(),
        payment_request: pr,
        max_sat: Some(sale.share),
        description: "Track producer share".into(),
        extra: vec![("sale".into(), sale.id.clone())],
    });
    if !p.ok {
        if grant_denied(&p) {
            change(sale, |v| {
                v.state = "grant".into();
                v.active = false;
                Ok(())
            })?;
        }
        return Ok(());
    }
    if p.payment_hash.as_deref() != Some(&hash) || p.amount_msat != sale.share * 1000 {
        return Ok(());
    }
    if let Some(checking) = p.checking_id {
        change(sale, |v| {
            v.checking = checking;
            if p.success && !p.pending && p.status.as_deref() == Some("success") {
                v.confirmed(&hash, p.amount_msat)?
            }
            Ok(())
        })?
    }
    Ok(())
}

fn grant_denied(p: &wit::PayResponse) -> bool {
    !p.ok
        && !p.pending
        && !p.success
        && p.payment_hash.is_none()
        && p.checking_id.is_none()
        && p.payment_request.is_none()
        && p.status.is_none()
        && p.amount_msat == 0
        && p.fee_msat == 0
        && matches!(
            p.error.as_deref(),
            Some(
                "missing background payment grant"
                    | "missing wallet background grant"
                    | "background grant disabled"
                    | "payment exceeds max amount"
                    | "Background payment destination not allowed."
                    | "Background payments to the same wallet are not allowed."
                    | "Could not validate background payment destination."
                    | "external destination not allowed"
                    | "destination wallet is not owned by user"
                    | "wallet cannot send payments"
                    | "extension disabled for user"
                    | "extension access revoked"
            )
        )
}

#[test]
fn destination_denials_require_no_evidence_of_dispatch() {
    for reason in [
        "Background payment destination not allowed.",
        "Background payments to the same wallet are not allowed.",
        "Could not validate background payment destination.",
    ] {
        let mut p = wit::PayResponse {
            ok: false,
            error: Some(reason.into()),
            checking_id: None,
            payment_hash: None,
            status: None,
            amount_msat: 0,
            fee_msat: 0,
            pending: false,
            success: false,
            payment_request: None,
        };
        assert!(grant_denied(&p));
        p.pending = true;
        assert!(!grant_denied(&p));
        p.pending = false;
        p.payment_hash = Some("ab".repeat(32));
        assert!(!grant_denied(&p));
        p.payment_hash = None;
        p.error = Some(format!("Payment failed: {reason}"));
        assert!(!grant_denied(&p));
        p.error = Some("timeout".into());
        assert!(!grant_denied(&p));
    }
}

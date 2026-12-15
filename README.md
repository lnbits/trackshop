# DJ Track Shop

Rust WASM migration of [LNbits DJ Livestream](https://github.com/lnbits/livestream/tree/f72e91e90dc30cae03ff32eeeabd56ca3f2656e7), originally by fiatjaf and cryptograffiti. This work reuses the original MIT templates and icon. The QR component follows the LNbits Satroll implementation. See [license](LICENSE) and [bridge and WIT credits](THIRD_PARTY_LICENSE).

**Development only.** Requires [LNbits dev e3a66e8035a8708cae1614312dadfe57cd26d21e](https://github.com/lnbits/lnbits/commit/e3a66e8035a8708cae1614312dadfe57cd26d21e). Released 1.7.1 shares the numeric version and lacks the storage transactions used here. Use new storage. Existing Python records stay in Livestream.

![Track management](docs/tracks.png)
<img src="docs/new-track.png" width="300" alt="Add a track on mobile">

## Using the local build

The integration target installs the ZIP through a clean extension manager and enables it after permission approval. Use disposable test accounts and FakeWallet.

1. The producer selects a receiving wallet in their own account, opens **Producer setup**, creates a receiver code and shares it privately with the DJ.
2. The DJ selects a different wallet, sets the whole percentage to retain and opens **Add new track**. Enter the producer's name and receiver code or choose an existing producer. Add an HTTPS download URL and the minimum price in sats if the track has a download.
3. Approve a background spending grant for the DJ wallet with an appropriate cap. A payment to a different owner requires permission to pay external destinations. Share the live LNURL QR or a per-track QR. The stream can be stopped independently.
4. Only a settled sale at or above the price unlocks its receipt. Protect the entire link as a bearer credential. Use HTTPS and redact request paths from logs. A grant denial leaves a share unpaid. After correcting the grant, use **Reconcile** and allow the schedule to run. Unknown results stay reserved until a matching producer settlement or outgoing payment confirms the result.

## Permissions and API

Read and write private storage for the catalog and receipts. Transactions associate one incoming payment with one obligation. Public storage exposes receiver names and opaque IDs, plus acknowledgment fields for exact producer invoices. Wallet listing and public invoice creation verify ownership on both accounts. Basic Lightning utilities check amounts and hashes. The payment event, invoice status, capped background payment, outgoing refresh and per-user schedule reconcile transfers. No file host credentials are sent through the public pages.

The API root is `/api/v1/ext/trackshop`. Management uses authenticated `/streams`, `/receivers`, `/tracks` and `/sales` routes. See [manifest](config.json). The original defines two PUT handlers on one path. Track selection has its own route here. LNURL offers bind the selection, amount, 300-character comment limit and exact description hash. Offers use whole sats. The producer gets the whole-satoshi floor of the settled amount times their percentage. The remainder stays with the DJ.

## Outstanding compatibility issues

* The original creates another user and a wallet for the producer. The host can create only a wallet owned by the caller and automatically grants spending rights. This extension uses producer-controlled enrollment. It cannot issue a separate user's wallet link.
* The original uses an HTTP redirect after payment. The host rejects Location. The receipt page verifies the sale and opens the stored destination after a parent confirmation. The permission boundary is reproduced by `dev/probes.py`.
* The frame bounds the dialog and adds setup and reconciliation panels. The legacy blank price and percentage fields now show their stored values. Owner notifications use periodic refresh. The tests use simulated data and no physical NFC device, printer or live download host.

## Build, tests and release

Set `LNBITS_CORE_PATH` to an isolated checkout of the linked SHA, `LNBITS_REGISTRY_PATH` to lnbits/lnbits-extensions-wasm at `f8fc89e69dd1ee6c6a90f42f33405ddf7cf25687`, and `PYTHON_SOURCE` to the linked Python checkout for paired captures. Use absolute paths, Rust 1.96.1, Node 24, uv and Python 3.12.

```sh
rustup target add wasm32-wasip2
(cd "$LNBITS_CORE_PATH" && uv sync --locked && npm ci && npx playwright install chromium)
npm ci --ignore-scripts
make check
make package PYTHON="$LNBITS_CORE_PATH/.venv/bin/python"
"$LNBITS_CORE_PATH/.venv/bin/python" dev/probes.py
make test-integration PYTHON="$LNBITS_CORE_PATH/.venv/bin/python"
```

[Checks](CHECKLIST.md) include permissions, reactivation, two owners, failed authorization, amount boundaries, stale offers, underpriced receipts, competing reads, event replay, scheduled recovery, separate producer credits, and owner and receipt workflows in Chromium. Compare 1440 and 390 pixel widths under both themes in `dist`.

Keep the migration local while blocked. After full verification, push to main, wait for CI, then tag the verified commit with the matching version. Actions verifies and forwards the same ZIP, SHA256SUMS and notes for release. Recheck both public downloads against the tested files.

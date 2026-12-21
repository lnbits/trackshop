# DJ Track Shop 0.1.0 development prerelease

Rust WASM migration of [lnbits/livestream](https://github.com/lnbits/livestream/tree/f72e91e90dc30cae03ff32eeeabd56ca3f2656e7). Accept LNURL tips, sell track downloads and route shares to producers.

Requires LNbits 1.8.0-rc1 or later. Tested against LNbits dev `65ac92cb83845e841560c122f2f4f53720c8f9ae`. The numbered 1.7.1 release lacks storage transactions and HTML printing. Fresh installs only.

Handles destination and self-payment denials before dispatch while preserving reservations for uncertain payments.

# Asset capture

Capture metadata for `sdkwork-dtupay-portal`.

- Machine contract: [`capture.config.json`](capture.config.json)
- Raw output: an ignored directory (`.sdkwork/tmp/assets-capture`), never committed
- Curated output: `assets/media/`

The capture command must be deterministic and fail closed when a declared surface cannot be
captured (`APP_ASSETS_SPEC.md`).

There is no capture runner yet; it arrives with the first curated screenshot set.

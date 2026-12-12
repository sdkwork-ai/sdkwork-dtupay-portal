# bin

Cross-platform operational entry scripts for `sdkwork-dtupay-portal`.

Authority: `../sdkwork-specs/MODULE_BIN_SPEC.md` and `../sdkwork-specs/PORTABILITY_SPEC.md`.

## Rules

- Package commands remain the canonical development interface; scripts here may only call them.
- Platform-specific helpers live in `windows/`, `linux/`, and `macos/`.
- This repository ships no server or desktop process, so there are no start/stop/status scripts and
  no `agent.app.config.json` at the repository root (`check-module-bin` audits repository-root
  modules only).

```text
bin/
  windows/
  linux/
  macos/
```

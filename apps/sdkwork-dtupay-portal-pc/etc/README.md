# `etc/` — app-root source configuration

Authored source configuration for the `sdkwork-dtupay-portal-pc` deployable root
(`SOURCE_CONFIG_SPEC.md`). Nothing here is generated.

| File | Owns |
| --- | --- |
| `sdkwork.deployment.config.json` | Component deployment projection: the ten canonical profile ids and the runtime-env carrier each one materializes. |
| `browser/runtime-env.<profileId>.json` | Authored browser runtime document for one deployment profile + lifecycle environment. |

## Rules

- `public/runtime-env.json` is derived per build; never edit it by hand.
- Standalone profiles are same-origin (`/`); cloud profiles point at the unified cloud API edge for
  their lifecycle environment.
- Never commit secrets, tokens, signing keys, or private service endpoints here.

Verification:

```bash
pnpm check:source-config
pnpm check:runtime-env
```

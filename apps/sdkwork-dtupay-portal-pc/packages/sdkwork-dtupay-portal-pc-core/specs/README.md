# DTU Pay Portal PC Core spec

Machine authority: [`component.spec.json`](component.spec.json). This file is the human index only;
it never restates a global standard body.

- Package: `@sdkwork/dtupay-portal-pc-core` (node-package)
- Layer role: `frontend-core`
- Surface: `app`
- Public exports: `.`, `./sdk`, `./modules`, `./host`, `./session`, `./composition`

## Authority

- `COMPONENT_SPEC.md` — Component contract and local spec system.
- `CODE_STYLE_SPEC.md` — Code organization for authored source.
- `NAMING_SPEC.md` — Canonical naming for the package and its exports.
- `TYPESCRIPT_CODE_SPEC.md` — TypeScript language authority.
- `APP_PC_ARCHITECTURE_SPEC.md` — PC package taxonomy, surfaces, and boundaries.
- `BROWSER_RUNTIME_ENV_SPEC.md` — Runtime document contract the parser consumes.

## Verification

```bash
pnpm --filter @sdkwork/dtupay-portal-pc typecheck
pnpm --filter @sdkwork/dtupay-portal-pc test
```

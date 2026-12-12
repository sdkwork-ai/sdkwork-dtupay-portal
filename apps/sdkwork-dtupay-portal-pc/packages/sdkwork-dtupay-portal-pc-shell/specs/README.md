# DTU Pay Portal PC Shell spec

Machine authority: [`component.spec.json`](component.spec.json). This file is the human index only;
it never restates a global standard body.

- Package: `@sdkwork/dtupay-portal-pc-shell` (node-package)
- Layer role: `frontend-shell`
- Surface: `app`
- Public exports: `.`

## Authority

- `COMPONENT_SPEC.md` — Component contract and local spec system.
- `APP_PC_ARCHITECTURE_SPEC.md` — PC package taxonomy, surfaces, and boundaries.
- `APP_PC_REACT_UI_SPEC.md` — React package UI boundary.
- `ICON_SPEC.md` — Navigation icon roles when navigation gains icons.

## Verification

```bash
pnpm --filter @sdkwork/dtupay-portal-pc typecheck
pnpm --filter @sdkwork/dtupay-portal-pc test
```

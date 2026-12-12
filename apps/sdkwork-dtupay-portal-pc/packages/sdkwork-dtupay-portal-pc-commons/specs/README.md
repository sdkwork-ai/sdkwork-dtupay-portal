# DTU Pay Portal PC Commons spec

Machine authority: [`component.spec.json`](component.spec.json). This file is the human index only;
it never restates a global standard body.

- Package: `@sdkwork/dtupay-portal-pc-commons` (node-package)
- Layer role: `frontend-commons`
- Surface: `app`
- Public exports: `.`

## Authority

- `COMPONENT_SPEC.md` — Component contract and local spec system.
- `CODE_STYLE_SPEC.md` — Code organization for authored source.
- `APP_PC_REACT_UI_SPEC.md` — React package UI boundary.
- `UI_ARCHITECTURE_SPEC.md` — UI architecture selection.

## Verification

```bash
pnpm --filter @sdkwork/dtupay-portal-pc typecheck
pnpm --filter @sdkwork/dtupay-portal-pc test
```

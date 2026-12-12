# Developer guide

## First run

```bash
pnpm install
pnpm dev
```

## Layout

- `apps/sdkwork-dtupay-portal-pc/` — the only application root.
- `apps/sdkwork-dtupay-portal-pc/packages/` — `pc-core`, `pc-commons`, `pc-shell`.
- `apps/sdkwork-dtupay-portal-pc/etc/` — authored runtime-env carriers; never hand-edit
  `public/runtime-env.json`.

## Gates

```bash
pnpm typecheck
pnpm test
pnpm check
```

Authority: `../../sdkwork-specs/CODE_STYLE_SPEC.md`, `../../sdkwork-specs/TYPESCRIPT_CODE_SPEC.md`.

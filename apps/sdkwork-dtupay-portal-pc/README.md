# sdkwork-dtupay-portal-pc

The PC browser application root for `sdkwork-dtupay-portal`: one React + Vite renderer, app-api
consumption only, no Rust backend, no server process, no desktop/tablet native host.

## Authority

- Root architecture: `APP_PC_ARCHITECTURE_SPEC.md` §2, `APP_CLIENT_ARCHITECTURE_ALIGNMENT_SPEC.md`
- Package UI: `APP_PC_REACT_UI_SPEC.md`, `UI_ARCHITECTURE_SPEC.md`
- Source configuration: `SOURCE_CONFIG_SPEC.md`, `BROWSER_RUNTIME_ENV_SPEC.md`
- Commands: `PNPM_SCRIPT_SPEC.md`
- Repository routing: [`../../AGENTS.md`](../../AGENTS.md)

## Layout

```text
apps/sdkwork-dtupay-portal-pc/
  etc/                     authored deployment projection + browser runtime-env carriers
  public/                  browser-served static assets (runtime-env.json is generated)
  sdks/                    app-root SDK workspace metadata (generator-owned)
  specs/                   app-root component contracts
  src/                     thin shell: bootstrap, routes, App, styles
  packages/
    sdkwork-dtupay-portal-pc-core/       runtime configuration, routes, host-neutral utilities
    sdkwork-dtupay-portal-pc-commons/    domain-neutral components and utilities
    sdkwork-dtupay-portal-pc-shell/      layout, header, footer
  tests/                   application-level contract tests
  agent.app.config.json    v3 application manifest (identity, media, artifacts, release)
  index.html
  vite.config.ts
  vitest.config.ts
  tsconfig.json
```

Capability packages follow `sdkwork-dtupay-portal-pc-<capability>`,
`sdkwork-dtupay-portal-pc-console-<capability>`, and `sdkwork-dtupay-portal-pc-admin-<capability>`
(`APP_PC_ARCHITECTURE_SPEC.md` §3).

## Commands

```bash
pnpm --filter @sdkwork/dtupay-portal-pc dev        # Vite dev server
pnpm --filter @sdkwork/dtupay-portal-pc typecheck  # tsc --noEmit
pnpm --filter @sdkwork/dtupay-portal-pc test       # vitest run
pnpm build:pc:prod                                 # from the repository root
```

## Runtime configuration

`etc/browser/runtime-env.<profileId>.json` is the authored source. `public/runtime-env.json` is
materialized per build by the canonical runner and is never edited by hand. The Vite plugin serves
the same contract in dev and publishes it to `globalThis.SDKWORK_RUNTIME_ENV`
(`BROWSER_RUNTIME_ENV_SPEC.md` §4).

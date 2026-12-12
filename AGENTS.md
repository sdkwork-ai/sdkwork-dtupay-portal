# Repository Guidelines — sdkwork-dtupay-portal

<!-- SDKWORK-AGENTS-GENERATED: v1 -->

## SDKWORK Soul

Read `../sdkwork-specs/SOUL.md` before executing tasks in this repository.

## SDKWORK Standards

<!-- SDKWORK-PROGRESSIVE-LOADING: v1 -->
Resolve this standards root once and use it as the global authority for the current task:

- `../sdkwork-specs/README.md`
- `../sdkwork-specs/SOUL.md`
- `../sdkwork-specs/AGENTS_SPEC.md`

Read only the relevant README task-matrix row or navigation heading, then load the selected
authority sections.
<!-- /SDKWORK-PROGRESSIVE-LOADING: v1 -->

The application root lives at `apps/sdkwork-dtupay-portal-pc/` and carries its own `AGENTS.md`;
this file is the repository entrypoint only.

## Application Identity

Read `apps/sdkwork-dtupay-portal-pc/agent.app.config.json` for application identity, release
metadata, media, and artifact declarations. Read `apps/sdkwork-dtupay-portal-pc/etc/` for concrete
environment, Base URL, and deployment values — `etc/` is the deployable-root source configuration
(`SOURCE_CONFIG_SPEC.md`), and the app manifest is not runtime configuration authority.

## Local Dictionary Structure

Use `AGENTS.md` as the local routing entrypoint. Read only the location the current task reaches:

- `apps/sdkwork-dtupay-portal-pc/AGENTS.md` — application-root routing (layout, package taxonomy, verification).
- `apps/sdkwork-dtupay-portal-pc/etc/` — authored deployment profiles and browser runtime-env carriers.
- `apps/sdkwork-dtupay-portal-pc/packages/` — `pc-core`, `pc-commons`, `pc-shell` package families.
- `apps/sdkwork-dtupay-portal-pc/specs/` — application-root component contracts.
- `specs/` — repository-scope contracts that span the app root.
- `docs/` — Canon documentation: [docs/README.md](docs/README.md), [docs/product/prd/PRD.md](docs/product/prd/PRD.md), [docs/architecture/tech/TECH_ARCHITECTURE.md](docs/architecture/tech/TECH_ARCHITECTURE.md).
- `scripts/` — repository-level verification, dev, and clean utilities.
- `tools/` — repository-local tool namespace (reserved).
- `assets/` — repository-scope catalog and store media.
- `.sdkwork/` — repository-local plugins and workspace metadata.

## Spec Resolution Order

<!-- SDKWORK-PROGRESSIVE-LOADING: v1 -->
Use dynamic progressive loading for the current task: resolve the selected root and task category
before reading broad source context.

1. Read this `AGENTS.md` routing material and classify the owned surface.
2. Read the nearest `AGENTS.md` for the application root, then `agent.app.config.json`, package
   `specs/`, and `.sdkwork/` only when the task reaches the contract each item governs.
3. Locate only the relevant task-matrix row or navigation heading in `../sdkwork-specs/README.md`;
   do not load the full catalog.
4. Read only the task-specific global spec sections selected by that route, then inspect
   implementation files.
<!-- /SDKWORK-PROGRESSIVE-LOADING: v1 -->

## Required Specs By Task Type

This repository is a pure front-end PC application: one React + Vite browser renderer, app-api
consumption only, and no Rust backend or desktop/tablet native host. The routing gates are:

| Task | Read before editing | Load when the task reaches the condition |
| --- | --- | --- |
| Application root layout, package taxonomy, route ownership | `APP_PC_ARCHITECTURE_SPEC.md` | `APP_CLIENT_ARCHITECTURE_ALIGNMENT_SPEC.md`, `UI_ARCHITECTURE_SPEC.md`, `APP_PC_REACT_UI_SPEC.md` |
| Application identity, media, artifacts, release metadata | `APP_MANIFEST_SPEC.md` | `APP_ASSETS_SPEC.md`; verify with `check-app-manifest-standard.mjs` |
| `etc/` profiles, browser runtime env, dist layout | `SOURCE_CONFIG_SPEC.md`, `ENVIRONMENT_SPEC.md` §5.1, `BROWSER_RUNTIME_ENV_SPEC.md` | `APP_RUNTIME_ENV_SPEC.md`; verify with `check-source-config-standard.mjs` and `check-browser-runtime-env-standard.mjs` |
| SDK consumption | `APP_SDK_INTEGRATION_SPEC.md`, `SDK_SPEC.md` | `SDK_WORKSPACE_GENERATION_SPEC.md`, `IAM_LOGIN_INTEGRATION_SPEC.md` |
| Package commands and scripts | `PNPM_SCRIPT_SPEC.md` | `CODE_STYLE_SPEC.md` §7 |
| React/TypeScript source change | `CODE_STYLE_SPEC.md`, `NAMING_SPEC.md` | `TYPESCRIPT_CODE_SPEC.md`, `FRONTEND_CODE_SPEC.md` |
| List/search surface | `PAGINATION_SPEC.md` | verify with `../sdkwork-specs/tools/check-pagination.mjs` |
| CI packaging | `GITHUB_WORKFLOW_SPEC.md` | `RELEASE_SPEC.md`, `QUALITY_GATE_SPEC.md` |
| Closing any change | `TEST_SPEC.md` | `QUALITY_GATE_SPEC.md`, `CODE_REVIEW_SPEC.md` |

Language-specific specs are on-demand only: `TYPESCRIPT_CODE_SPEC.md` and `FRONTEND_CODE_SPEC.md`
load when the touched files reach TypeScript or React source, never as a startup bundle. Rust and
Java authorities do not apply here.

## Code Style Rules

Use `../sdkwork-specs/CODE_STYLE_SPEC.md` and `../sdkwork-specs/NAMING_SPEC.md` for authored changes.

- Package specifiers are never aliased in `vite.config.ts` / `vitest.config.ts`
  (`APP_PC_ARCHITECTURE_SPEC.md` §2.0.1).
- Generated TypeScript SDKs keep `int64` as `string`; never convert ids to `number`.
- `.gitignore` must never hide authored content: no directory-glob ignores for `*.js` or `*.d.ts`
  under sources (`REPOSITORY_BASELINE_SPEC.md` §2).

## Build, Test, and Verification

<!-- SDKWORK-VERIFICATION-ROUTING: v1 -->
Choose only the narrowest verification selected by the changed surface; `bootstrap-*`, `align-*`,
`sync-*`, and `--write` commands are not verification defaults.
<!-- /SDKWORK-VERIFICATION-ROUTING: v1 -->

```bash
pnpm --filter @sdkwork/dtupay-portal-pc dev        # Vite dev server, standalone.development
pnpm --filter @sdkwork/dtupay-portal-pc typecheck  # tsc program for the app root
pnpm --filter @sdkwork/dtupay-portal-pc test       # vitest program
pnpm build:pc:prod                                 # production build -> dist/standalone/prod/
```

`build:pc:*` runs `../sdkwork-specs/tools/build-browser-client.mjs`, which materializes
`public/runtime-env.json` from `etc/browser/` and emits `dist/<profile>/<envAlias>/`. A bare `dist/`
is never a publish target.

## Agent Execution Rules

<!-- SDKWORK-PROGRESSIVE-LOADING: v1 -->
Use dynamic progressive loading for the current task; treat indexes and cross-references as
discovery, not as a startup bundle. Keep `../sdkwork-specs/SOUL.md` and the task-selected standards
authoritative.
<!-- /SDKWORK-PROGRESSIVE-LOADING: v1 -->

- Never hand-edit `.env.<deployment-profile>.<environment>` or `public/runtime-env.json`; both are
  derived from `etc/`.
- `etc/` is deployable-root source configuration. Never commit secrets, tokens, signing keys,
  database URLs, or private service endpoints there.
- The runtime document reaches the renderer only through `/runtime-env.js` →
  `globalThis.SDKWORK_RUNTIME_ENV` (`BROWSER_RUNTIME_ENV_SPEC.md` §4).
- No Rust service, database, or RPC contract may be introduced in this repository
  (`MODULE_SPEC.md` §4.3, `sdkwork-*-portal` is frontend-only).

## Human Review Rules

Request human review before changing:

- the application identity (`app.key`, `app.appType`, package identifiers) in `agent.app.config.json`;
- the supported deployment profile set, the default profile, or the cloud API edge in `etc/`;
- adding or retiring a workspace package;
- the repository kind or the Canon documentation layout.

## Documentation Canon

- [`docs/README.md`](docs/README.md)
- [`docs/product/prd/PRD.md`](docs/product/prd/PRD.md)
- [`docs/architecture/tech/TECH_ARCHITECTURE.md`](docs/architecture/tech/TECH_ARCHITECTURE.md)

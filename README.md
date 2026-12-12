# sdkwork-dtupay-portal

repository-kind: application

DTU Pay Portal — the pure front-end PC browser portal for DTU Pay. This repository ships one
React + Vite browser renderer that consumes the already-deployed SDKWork application API
(`APP_SDK_INTEGRATION_SPEC.md`, `API_SPEC.md`). It owns no Rust backend, no server process, no
database, and no desktop/tablet native host.

## Authority

- Repository workspace and baseline: `SDKWORK_WORKSPACE_SPEC.md`, `REPOSITORY_BASELINE_SPEC.md`
- Root architecture: `APP_PC_ARCHITECTURE_SPEC.md` §2, `APP_CLIENT_ARCHITECTURE_ALIGNMENT_SPEC.md`
- Package UI: `APP_PC_REACT_UI_SPEC.md`, `UI_ARCHITECTURE_SPEC.md`
- Source configuration: `SOURCE_CONFIG_SPEC.md`, `ENVIRONMENT_SPEC.md` §5.1, `BROWSER_RUNTIME_ENV_SPEC.md`
- Commands: `PNPM_SCRIPT_SPEC.md`
- Agent routing: [`AGENTS.md`](AGENTS.md)

## Canon

- [docs/README.md](docs/README.md)
- [docs/product/prd/PRD.md](docs/product/prd/PRD.md)
- [docs/architecture/tech/TECH_ARCHITECTURE.md](docs/architecture/tech/TECH_ARCHITECTURE.md)

## Standard root layout

```text
sdkwork-dtupay-portal/
  .sdkwork/                     # source-controlled workspace metadata and local plugins
  skills/                       # repository-owned agent skills
  bin/                          # operational helpers: windows/, linux/, macos/
  docs/                         # Canon documentation
  etc/                          # authored deployment index (SOURCE_CONFIG_SPEC.md)
  specs/                        # repository-scope contracts (topology.spec.json)
  scripts/                      # repository-level verification, dev, and clean utilities
  tools/                        # repository-local tool namespace (reserved)
  assets/                       # repository-scope catalog and store media
  apps/
    sdkwork-dtupay-portal-pc/   # the PC browser application root
  package.json                  # workspace root command surface
  pnpm-workspace.yaml           # the single workspace declaration
```

There is deliberately no repository-root `src/`, `packages/`, or `config/`: those are
architecture-local directories under `apps/sdkwork-dtupay-portal-pc/`
(`SDKWORK_WORKSPACE_SPEC.md` §1.1).

## Application roots

- [apps/README.md](apps/README.md) — directory index for application roots
- [apps/sdkwork-dtupay-portal-pc/README.md](apps/sdkwork-dtupay-portal-pc/README.md) — the PC browser root

## Commands

```bash
pnpm install              # workspace install at the repository root
pnpm dev                  # browser renderer dev server (standalone.development)
pnpm dev:cloud            # browser renderer dev server against the cloud profile
pnpm build:pc:prod        # production browser build -> dist/standalone/prod/
pnpm build:pc:prod:cloud  # production cloud build -> dist/cloud/prod/
pnpm typecheck            # app-root TypeScript program
pnpm test                 # app-root vitest program
pnpm check                # repository gates
pnpm verify               # check + typecheck + test
```

Browser builds emit `dist/<deployment-profile>/<envAlias>/`; a bare `dist/` is never a publish
target (`APP_CLIENT_ARCHITECTURE_ALIGNMENT_SPEC.md` §2.1).

## Status

Standards-aligned scaffold. In place today:

- the L1/L2/L3 repository baseline: agent entrypoints, Canon documentation, `.sdkwork/`, skills
  declaration, `etc/` deployment index, `specs/topology.spec.json`, `agent.workflow.json`, and the
  thin `.github/workflows/{package,verify}.yml` entrypoints;
- a v3 application manifest (`agent.app.config.json`) with a dual-profile browser artifact binding;
- an authored `etc/` deployment projection plus ten browser runtime-env carriers in the app root;
- the `sdkwork-dtupay-portal-pc-{core,commons,shell}` package skeleton with `component.spec.json`;
- `pnpm check`, `pnpm typecheck`, `pnpm test`, and the `build:pc:*` command family.

Not implemented yet: generated SDK clients wired to a live application API, and real IAM login.
The renderer is a minimal shell that resolves the runtime document locally.

Known alignment debt is recorded in
[`apps/sdkwork-dtupay-portal-pc/AGENTS.md`](apps/sdkwork-dtupay-portal-pc/AGENTS.md#known-alignment-debt).

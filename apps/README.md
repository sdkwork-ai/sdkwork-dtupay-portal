# Application roots

Directory index for the application roots owned by `sdkwork-dtupay-portal`.

The repository root is not the primary app surface: the repository root owns the workspace, the
standards entrypoints, and the repository-scope contracts, while every deployable client surface
lives under `apps/` (`SDKWORK_WORKSPACE_SPEC.md` §1.1, `APPLICATION_SPEC.md`).

## Directory index

| Root | Architecture | Runtime target | Owns |
| --- | --- | --- | --- |
| [`sdkwork-dtupay-portal-pc`](sdkwork-dtupay-portal-pc/README.md) | PC browser | `browser` | The single React + Vite renderer, its `etc/` runtime-env carriers, and the `sdkwork-dtupay-portal-pc-*` packages. |

## Rules

- A new client surface is a new `apps/sdkwork-<code>-<architecture>/` root, never a directory inside
  an existing root (`APP_CLIENT_ARCHITECTURE_ALIGNMENT_SPEC.md`).
- Each root carries its own `AGENTS.md`, `agent.app.config.json`, `etc/`, and `specs/`.
- The repository root owns the single pnpm workspace; app roots never declare an overlapping
  `pnpm-workspace.yaml`.

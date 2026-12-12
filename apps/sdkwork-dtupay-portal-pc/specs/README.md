# App-root specs

Application-root contracts for `sdkwork-dtupay-portal-pc`.

Authority: `../../../sdkwork-specs/COMPONENT_SPEC.md`,
`../../../sdkwork-specs/APP_PC_ARCHITECTURE_SPEC.md`.

## Rules

- A spec here narrows a global `*_SPEC.md` for this root; it `MUST NOT` contradict or copy one.
- Repository-scope contracts (runtime topology, deployment index) live in `../../../specs/` and
  `../../../etc/` instead.
- The machine identity authority of this root is `../agent.app.config.json`; the runtime
  configuration authority is `../etc/`.

## Contracts

| File | Owns |
| --- | --- |
| `dtupay-pc-architecture.spec.json` | Package taxonomy, surface split, and route ownership for this root. |

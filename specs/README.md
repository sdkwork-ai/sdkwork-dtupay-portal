# Repository specs

Repository-scope contracts for `sdkwork-dtupay-portal` that span the application root.

Authority: `../sdkwork-specs/COMPONENT_SPEC.md` and `../sdkwork-specs/AGENTS_SPEC.md`.

## Rules

- A spec here may **extend** a global `*_SPEC.md`; it `MUST NOT` contradict or copy one.
- Application-root contracts that belong to one surface live in
  `apps/sdkwork-dtupay-portal-pc/specs/` instead.
- Every spec records its authority, owner, and verification command.

## Contracts

| File | Owns |
| --- | --- |
| `topology.spec.json` | Runtime topology v5: client-only root with a single `platform.api-gateway` edge (`APP_RUNTIME_TOPOLOGY_SPEC.md`). |

# @sdkwork/dtupay-portal-pc-core

Runtime configuration, route identity, and host-neutral utilities for `sdkwork-dtupay-portal-pc`.

Machine authority: [`specs/component.spec.json`](specs/component.spec.json); human index:
[`specs/README.md`](specs/README.md).

## Exports

- `.` — runtime environment parsing, deployment profile types, route table and resolver.

## Boundaries

- No React dependency.
- No HTTP client: SDK clients are constructed at the app boundary
  (`APP_SDK_INTEGRATION_SPEC.md`).

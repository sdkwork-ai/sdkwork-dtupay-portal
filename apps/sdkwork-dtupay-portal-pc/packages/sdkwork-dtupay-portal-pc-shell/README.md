# @sdkwork/dtupay-portal-pc-shell

Application frame, header, and footer for `sdkwork-dtupay-portal-pc`.

Machine authority: [`specs/component.spec.json`](specs/component.spec.json); human index:
[`specs/README.md`](specs/README.md).

## Exports

- `.` — `AppLayout`, `PortalHeader`, `PortalFooter`.

## Boundaries

The shell owns layout and navigation only. Console and admin surfaces get their own
`sdkwork-dtupay-portal-pc-{console,admin}-*` packages.

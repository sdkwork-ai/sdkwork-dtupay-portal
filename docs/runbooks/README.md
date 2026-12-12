# Runbooks

Operator runbooks for `sdkwork-dtupay-portal`.

The repository ships a static browser bundle, so the runbook set is intentionally small:

| Runbook | Trigger |
| --- | --- |
| Release and rollback | A packaging run fails, or a published bundle must be replaced |
| Runtime configuration change | A base URL or runtime profile value changes |

Add a runbook here before operating a new deployment surface
(`../../sdkwork-specs/OPERATIONS_SPEC.md`).

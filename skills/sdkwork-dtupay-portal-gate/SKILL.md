---
name: sdkwork-dtupay-portal-gate
description: Use when a change to sdkwork-dtupay-portal must be proven standards-compliant before it lands, in order to run the narrowest correct gate set and report the evidence.
owner: sdkwork-dtupay
module: sdkwork-dtupay-portal
standards: QUALITY_GATE_SPEC.md, PNPM_SCRIPT_SPEC.md, SDKWORK_WORKSPACE_SPEC.md
---

# DTU Pay Portal Gate

## When to use

Use this skill when a change in this repository is ready to be verified, or when a gate failed and
the failure must be attributed to a surface.

Do not use this skill to design a feature, to author product copy, or to bypass a failing gate:
every gate is fail-closed.

## Inputs

- The changed surface: repository baseline, app root, package, `etc/` runtime configuration, or workflow.
- `package.json` scripts under the repository root.
- The gates listed in `scripts/check.mjs`.

## Workflow

1. Read the changed files and classify the surface.
2. Run the narrowest gate that covers the surface, for example `pnpm check:manifest` for a manifest
   change or `pnpm check:runtime-env` for a runtime carrier change.
3. Run `pnpm check` when more than one surface changed or before a release handoff.
4. Run `pnpm verify` to add typecheck and tests.
5. Report every failing gate with its exact command and the first actionable finding.

## Rules

- Follow `QUALITY_GATE_SPEC.md` for gate composition and `PNPM_SCRIPT_SPEC.md` for command names.
- Never edit a generated artifact (`public/runtime-env.json`, `dist/`) to make a gate pass.
- Never weaken a gate or delete a check to make the run green.
- A gate that cannot run is reported as blocked, never as passed.

## Verification

```bash
pnpm check
pnpm verify
```

## Output

Report the gates that ran, each verdict, and the commands used. Leave no artifacts outside ignored
directories.

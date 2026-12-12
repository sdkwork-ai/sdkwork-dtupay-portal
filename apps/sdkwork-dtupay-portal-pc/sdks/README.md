# App-root SDK workspaces

Generated SDK workspaces for `sdkwork-dtupay-portal-pc`.

Authority: `../sdkwork-specs/SDK_WORKSPACE_GENERATION_SPEC.md`,
`../sdkwork-specs/SDK_MANIFEST_SPEC.md`, `../sdkwork-specs/APP_SDK_INTEGRATION_SPEC.md`.

- `generated/` output is generator-owned and committed only where the generator owns it.
- Generated TypeScript SDKs keep `int64` as `string` (`API_SPEC.md` §13.6).
- The app root never hand-writes an HTTP client for `/app/v3/api`; wire the generated app SDK.

There is no SDK workspace yet: the renderer is a standards-aligned shell.

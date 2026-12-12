# sdkwork-dtupay-portal-pc architecture notes

Status: active
Owner: sdkwork-dtupay
Specs: APP_PC_ARCHITECTURE_SPEC.md, APP_CLIENT_ARCHITECTURE_ALIGNMENT_SPEC.md

## Shape

```text
src/bootstrap/runtime.ts      resolve the runtime document once, cache it
src/bootstrap/environment.ts  runtime-document port (globalThis.SDKWORK_RUNTIME_ENV)
src/bootstrap/routes.ts       route table owned by the app root
src/App.tsx                   shell composition
packages/*-core               runtime types, environment parsing, route resolution
packages/*-commons            domain-neutral UI primitives
packages/*-shell              layout, header, footer
```

## Boundaries

- `core` has no React dependency and owns parsing and route identity.
- `commons` owns domain-neutral components only.
- `shell` owns the application frame and imports `core` + `commons` by package name.
- `src` composes them and is the only place that reads the runtime document.

Package specifiers are never aliased in `vite.config.ts` / `vitest.config.ts`
(`APP_PC_ARCHITECTURE_SPEC.md` §2.0.1).

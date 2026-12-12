# Integrator guide

The portal consumes the DTU Pay application API through generated TypeScript SDK clients
(`APP_SDK_INTEGRATION_SPEC.md`). Until the SDK workspace is generated, the renderer only resolves
the runtime document and renders the shell.

## Contracts

- Application identity and artifacts: `apps/sdkwork-dtupay-portal-pc/agent.app.config.json`.
- Runtime topology: `specs/topology.spec.json`.
- Repository deployment index: `etc/sdkwork.deployment.config.json`.
- Browser runtime carriers: `apps/sdkwork-dtupay-portal-pc/etc/browser/`.

#!/usr/bin/env node

/**
 * Repository gate runner.
 *
 * Each gate is a canonical sdkwork-specs validator selected by the surface this
 * repository owns. The list is executed in order and the first failure stops the
 * run (QUALITY_GATE_SPEC.md: fail closed).
 */

import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const specsTools = path.join(repositoryRoot, '..', 'sdkwork-specs', 'tools');
const appRoot = 'apps/sdkwork-dtupay-portal-pc';

const GATES = [
  ['workspace layout', ['check-workspace-layout.mjs', '--root', '.']],
  ['repository docs', ['check-repository-docs-standard.mjs', '--root', '.']],
  ['agent entrypoints and workflows', ['check-agent-workflow-standard.mjs', '--root', '.']],
  ['pnpm scripts', ['check-pnpm-script-standard.mjs', '--root', '.']],
  ['gitignore', ['check-gitignore-standard.mjs', '--root', '.']],
  ['apps directory index', ['check-apps-directory-index.mjs', '--root', '.']],
  ['agent skills', ['check-agent-skills.mjs', '--root', '.']],
  ['frontend-only boundary', ['check-frontend-only-no-rust-backend.mjs', '--root', '.']],
  ['application layering', ['check-application-layering.mjs', '--root', '.']],
  ['frontend composition', ['check-frontend-composition.mjs', '--root', '.']],
  ['component port bindings', ['check-component-port-bindings.mjs', '--root', '.']],
  ['composition resolver', ['check-composition-resolver.mjs', '--root', '.']],
  ['app platform composition', ['check-app-platform-composition.mjs', '--root', '.']],
  ['workspace member protocol', ['check-workspace-member-protocol.mjs', '--root', '.']],
  ['workspace packages layout', ['check-workspace-packages-layout.mjs', '--root', '.']],
  ['workspace federation paths', ['check-workspace-federation-paths.mjs', '--root', '.']],
  ['script placement', ['check-script-placement.mjs', '--root', '.']],
  ['destructive operation patterns', ['check-destructive-operation-patterns.mjs', '--root', '.']],
  ['client host packages', ['check-client-host-packages.mjs', '--root', appRoot]],
  ['vite workspace aliases', ['check-vite-workspace-aliases.mjs', '--root', appRoot]],
  ['browser build scripts', ['check-browser-build-scripts.mjs', '--root', '.']],
  ['browser dist layout', ['check-browser-dist-layout.mjs', '--root', appRoot]],
  ['browser runtime env', ['check-browser-runtime-env-standard.mjs', '--root', '.']],
  ['source configuration', ['check-source-config-standard.mjs', '--root', appRoot, '--deployable']],
  ['app manifest', ['check-app-manifest-standard.mjs', '--root', '.', '--config', `${appRoot}/agent.app.config.json`]],
  ['app manifest deployment', ['check-app-manifest-deployment-standard.mjs', '--root', '.', '--config', `${appRoot}/agent.app.config.json`]],
  ['app assets', ['check-app-assets-standard.mjs', '--root', '.', '--config', `${appRoot}/agent.app.config.json`]],
  ['repository baseline', ['audit-repository-baseline.mjs', '--root', '.']],
];

const failures = [];
for (const [label, args] of GATES) {
  const tool = path.join(specsTools, args[0]);
  const result = spawnSync(process.execPath, [tool, ...args.slice(1)], {
    cwd: repositoryRoot,
    stdio: 'inherit',
  });
  if (result.status !== 0) {
    failures.push(label);
  }
}

if (failures.length > 0) {
  console.error(`\ncheck: ${failures.length} gate(s) failed:`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`\ncheck: ${GATES.length} gate(s) passed`);
}

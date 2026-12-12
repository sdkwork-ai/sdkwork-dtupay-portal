#!/usr/bin/env node

/**
 * Repository dev entrypoint for the browser renderer.
 *
 * Resolves the deployment profile and lifecycle environment from flags, then
 * serves the single PC app root through Vite. The dev command never rebuilds or
 * materializes the deploy-time runtime document: the Vite plugin serves the
 * same contract in dev (BROWSER_RUNTIME_ENV_SPEC.md section 2).
 */

import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEPLOYMENT_PROFILES = new Set(['standalone', 'cloud']);
const ENVIRONMENTS = new Set(['development', 'test', 'staging', 'demo', 'production']);

function fail(message) {
  console.error(`dev-browser: ${message}`);
  process.exit(1);
}

const { values } = parseArgs({
  options: {
    architecture: { type: 'string', default: 'pc' },
    'deployment-profile': { type: 'string', default: 'standalone' },
    environment: { type: 'string', default: 'development' },
  },
});

if (values.architecture !== 'pc') {
  fail(`unsupported architecture "${values.architecture}"; this repository ships the pc root only`);
}
if (!DEPLOYMENT_PROFILES.has(values['deployment-profile'])) {
  fail('--deployment-profile must be standalone or cloud');
}
if (!ENVIRONMENTS.has(values.environment)) {
  fail('--environment must be development, test, staging, demo, or production');
}

const appRoot = path.join(repositoryRoot, 'apps', 'sdkwork-dtupay-portal-pc');
if (!fs.existsSync(path.join(appRoot, 'vite.config.ts'))) {
  fail(`missing vite config under ${appRoot}`);
}

const sessionDirectory = path.join(repositoryRoot, '.sdkwork', 'tmp');
const sessionFile = path.join(sessionDirectory, 'dev-browser.pid.json');

const require = createRequire(path.join(appRoot, 'package.json'));
let viteManifest;
try {
  viteManifest = require.resolve('vite/package.json');
} catch {
  fail('vite is not installed; run pnpm install at the repository root first');
}

const viteBin = path.join(path.dirname(viteManifest), 'bin', 'vite.js');
const mode = `${values['deployment-profile']}.${values.environment}`;
const port = String(5212);

const child = spawn(
  process.execPath,
  [viteBin, '--host', '127.0.0.1', '--port', port, '--strictPort', '--mode', mode],
  { cwd: appRoot, stdio: 'inherit' },
);

if (child.pid !== undefined) {
  fs.mkdirSync(sessionDirectory, { recursive: true });
  fs.writeFileSync(
    sessionFile,
    `${JSON.stringify({
      pid: child.pid,
      mode,
      port,
      startedAt: new Date().toISOString(),
    }, null, 2)}\n`,
    'utf8',
  );
}

child.on('exit', (code) => {
  try {
    if (fs.existsSync(sessionFile)) fs.rmSync(sessionFile);
  } catch {
    // A stale session file is harmless: `stop` verifies the pid before signalling it.
  }
  process.exitCode = code ?? 0;
});

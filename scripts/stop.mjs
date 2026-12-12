#!/usr/bin/env node

/**
 * Scoped stop entrypoint.
 *
 * Stops only the dev server this repository started, identified by the pid
 * record written by `scripts/dev-browser.mjs`. It never operates on another
 * checkout's processes and never touches deployed cloud services
 * (PNPM_SCRIPT_SPEC.md section 3).
 */

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sessionFile = path.join(repositoryRoot, '.sdkwork', 'tmp', 'dev-browser.pid.json');

if (!fs.existsSync(sessionFile)) {
  console.log('stop: no dev server was started from this checkout');
  process.exit(0);
}

let record;
try {
  record = JSON.parse(fs.readFileSync(sessionFile, 'utf8'));
} catch (error) {
  console.error(`stop: unreadable session record (${error.message}); remove ${sessionFile} manually`);
  process.exit(1);
}

const pid = Number(record?.pid);
if (!Number.isInteger(pid) || pid <= 0) {
  console.error('stop: session record has no valid pid; remove it manually');
  process.exit(1);
}

function isAlive(candidate) {
  try {
    process.kill(candidate, 0);
    return true;
  } catch {
    return false;
  }
}

if (!isAlive(pid)) {
  fs.rmSync(sessionFile, { force: true });
  console.log(`stop: dev server ${pid} already exited`);
  process.exit(0);
}

if (process.platform === 'win32') {
  const result = spawnSync('taskkill', ['/PID', String(pid), '/T', '/F'], { stdio: 'inherit' });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
} else {
  process.kill(pid, 'SIGTERM');
}

fs.rmSync(sessionFile, { force: true });
console.log(`stop: stopped dev server ${pid} (${record.mode})`);

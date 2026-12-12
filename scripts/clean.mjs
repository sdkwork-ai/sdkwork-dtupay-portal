#!/usr/bin/env node

/**
 * Repository clean entrypoint.
 *
 * Deletes only explicitly enumerated repository-owned build output. Never
 * expands a glob, a directory walk, or a version-control revert
 * (DESTRUCTIVE_OPERATION_SPEC.md).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Explicit targets, relative to the repository root. */
const TARGETS = [
  'apps/sdkwork-dtupay-portal-pc/dist',
  'apps/sdkwork-dtupay-portal-pc/.vite',
  'apps/sdkwork-dtupay-portal-pc/tsconfig.tsbuildinfo',
];

let removed = 0;
for (const relative of TARGETS) {
  const target = path.resolve(repositoryRoot, relative);
  if (!target.startsWith(`${repositoryRoot}${path.sep}`)) {
    console.error(`clean: refusing to remove path outside the repository: ${target}`);
    process.exit(1);
  }
  if (!fs.existsSync(target)) continue;
  fs.rmSync(target, { recursive: true, force: true });
  console.log(`clean: removed ${relative}`);
  removed += 1;
}

console.log(removed === 0
  ? 'clean: nothing to remove'
  : `clean: removed ${removed} build output path(s)`);

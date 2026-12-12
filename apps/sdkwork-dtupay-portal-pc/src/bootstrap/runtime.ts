/**
 * Portal runtime bootstrap.
 *
 * Resolves and validates the runtime document exactly once per document load so
 * the renderer and any later SDK client construction share one environment.
 */

import { parseRuntimeEnvironment, type PortalRuntimeEnvironment } from '@sdkwork/dtupay-portal-pc-core';

import { readRuntimeEnvironmentDocument } from './environment';

export interface PortalRuntimeBundle {
  readonly environment: PortalRuntimeEnvironment;
  readonly resolvedAt: string;
}

let cachedBundle: PortalRuntimeBundle | null = null;

/**
 * Initialize the portal runtime.
 *
 * @returns The cached runtime bundle, resolved on first call.
 * @throws When the runtime document is missing or invalid.
 */
export function initializePortalRuntime(): PortalRuntimeBundle {
  if (cachedBundle !== null) return cachedBundle;
  const document = readRuntimeEnvironmentDocument();
  cachedBundle = Object.freeze({
    environment: parseRuntimeEnvironment(document),
    resolvedAt: new Date().toISOString(),
  });
  return cachedBundle;
}

/**
 * Clear the cached runtime bundle.
 *
 * Test-only: a real document load never re-resolves the runtime document.
 */
export function resetPortalRuntimeForTests(): void {
  cachedBundle = null;
}

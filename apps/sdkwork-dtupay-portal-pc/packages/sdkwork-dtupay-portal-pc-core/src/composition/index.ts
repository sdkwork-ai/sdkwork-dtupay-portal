/**
 * Portal runtime composition.
 *
 * One factory composes the ports the renderer needs from a validated runtime
 * environment. Keep SDK construction here, never in components
 * (`APPLICATION_LAYERED_ARCHITECTURE_SPEC.md`).
 */

import type { PortalRuntimeEnvironment } from '../environment';
import { browserHostAdapter, type PortalHostAdapter } from '../host';
import { createPortalModuleRegistry, type PortalModule } from '../modules';
import { createAppSdkPort, type AppSdkPort } from '../sdk';
import { createAnonymousSession, type PortalSession } from '../session';

export interface PortalRuntimeComposition {
  readonly environment: PortalRuntimeEnvironment;
  readonly sdk: AppSdkPort;
  readonly modules: readonly PortalModule[];
  readonly host: PortalHostAdapter;
  readonly session: PortalSession;
}

/**
 * Compose the portal runtime from a validated environment.
 *
 * @param environment - Runtime environment resolved from the runtime document.
 * @param modules - Optional module descriptors contributed by capability packages.
 * @returns The composed runtime.
 */
export function composePortalRuntime(
  environment: PortalRuntimeEnvironment,
  modules: readonly PortalModule[] = [],
): PortalRuntimeComposition {
  return Object.freeze({
    environment,
    sdk: createAppSdkPort({
      appApiBaseUrl: environment.appApiBaseUrl,
      openApiBaseUrl: environment.openApiBaseUrl,
    }),
    modules: createPortalModuleRegistry(modules),
    host: browserHostAdapter,
    session: createAnonymousSession(),
  });
}

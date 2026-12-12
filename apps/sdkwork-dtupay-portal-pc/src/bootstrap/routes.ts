/**
 * Route entrypoints owned by the app root.
 *
 * Route identity (`PORTAL_ROUTES`, `resolvePortalRoute`) lives in
 * `@sdkwork/dtupay-portal-pc-core`; this module only exposes the app-shell
 * resolution the renderer uses on mount.
 */

import { resolvePortalRoute, type PortalRoute } from '@sdkwork/dtupay-portal-pc-core';

/**
 * Resolve the route for the current document.
 *
 * @param pathname - Pathname to resolve; defaults to `window.location.pathname`.
 * @returns The matched route.
 */
export function resolveCurrentRoute(pathname?: string): PortalRoute {
  const target = pathname ?? (typeof window === 'undefined' ? '/' : window.location.pathname);
  return resolvePortalRoute(target);
}

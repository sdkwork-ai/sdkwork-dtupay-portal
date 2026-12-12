/**
 * Route identity for the portal.
 *
 * The app root owns the route table (`APP_PC_ARCHITECTURE_SPEC.md` section 3):
 * surfaces are declared here once, and both the shell navigation and the
 * document title resolve through this module.
 */

export type PortalSurface = 'app' | 'console' | 'admin';

export interface PortalRoute {
  readonly id: string;
  readonly path: string;
  readonly surface: PortalSurface;
  readonly title: string;
}

export const PORTAL_ROUTES: readonly PortalRoute[] = Object.freeze([
  Object.freeze({
    id: 'app.home',
    path: '/',
    surface: 'app' as const,
    title: 'DTU Pay Portal',
  }),
]);

const NOT_FOUND_ROUTE: PortalRoute = Object.freeze({
  id: 'app.not-found',
  path: '/404',
  surface: 'app' as const,
  title: 'Page not found — DTU Pay Portal',
});

/**
 * Normalize a pathname so `/`, `//`, and trailing slashes resolve alike.
 *
 * @param pathname - Raw `window.location.pathname` or a link target.
 * @returns A normalized path beginning with `/`.
 */
export function normalizePortalPath(pathname: string): string {
  const trimmed = pathname.trim();
  if (trimmed === '') return '/';
  const withoutQuery = trimmed.split('?')[0] ?? '/';
  const withoutHash = withoutQuery.split('#')[0] ?? '/';
  const collapsed = `/${withoutHash.split('/').filter(Boolean).join('/')}`;
  return collapsed === '/' ? '/' : collapsed;
}

/**
 * Resolve a pathname to its route, falling back to the not-found route.
 *
 * @param pathname - Raw pathname to resolve.
 * @returns The matched route, or the not-found route.
 */
export function resolvePortalRoute(pathname: string): PortalRoute {
  const normalized = normalizePortalPath(pathname);
  return PORTAL_ROUTES.find((route) => route.path === normalized) ?? NOT_FOUND_ROUTE;
}

/**
 * List the routes owned by one surface.
 *
 * @param surface - Surface to filter by.
 * @returns Routes owned by that surface.
 */
export function listRoutesForSurface(surface: PortalSurface): readonly PortalRoute[] {
  return PORTAL_ROUTES.filter((route) => route.surface === surface);
}

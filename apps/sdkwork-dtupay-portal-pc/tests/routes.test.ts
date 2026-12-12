import { describe, expect, it } from 'vitest';

import {
  listRoutesForSurface,
  normalizePortalPath,
  PORTAL_ROUTES,
  resolvePortalRoute,
} from '@sdkwork/dtupay-portal-pc-core';

describe('route identity', () => {
  it('owns exactly one app route in the initial scaffold', () => {
    expect(PORTAL_ROUTES.map((route) => route.id)).toEqual(['app.home']);
    expect(listRoutesForSurface('console')).toEqual([]);
    expect(listRoutesForSurface('admin')).toEqual([]);
  });

  it('normalizes repeated and trailing slashes', () => {
    expect(normalizePortalPath('///')).toBe('/');
    expect(normalizePortalPath('/billing/')).toBe('/billing');
    expect(normalizePortalPath('account?tab=cards')).toBe('/account');
    expect(normalizePortalPath('account#cards')).toBe('/account');
  });

  it('resolves the home route', () => {
    expect(resolvePortalRoute('/').id).toBe('app.home');
  });

  it('falls back to the not-found route', () => {
    expect(resolvePortalRoute('/missing').id).toBe('app.not-found');
  });
});

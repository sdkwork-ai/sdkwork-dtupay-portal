import { describe, expect, it } from 'vitest';

import {
  composePortalRuntime,
  createPortalModuleRegistry,
  parseRuntimeEnvironment,
} from '@sdkwork/dtupay-portal-pc-core';

const ENVIRONMENT = parseRuntimeEnvironment({
  environment: 'development',
  deploymentProfile: 'standalone',
  profileId: 'standalone.development',
  runtimeTarget: 'browser',
  browserOriginMode: 'same-origin',
  appVersion: '0.1.0',
  appApiBaseUrl: '/',
  openApiBaseUrl: '/',
});

describe('composePortalRuntime', () => {
  it('composes one port of each kind from the environment', () => {
    const composition = composePortalRuntime(ENVIRONMENT, [
      { id: 'account', title: 'Account', routeIds: [] },
    ]);

    expect(composition.environment.profileId).toBe('standalone.development');
    expect(composition.sdk.appApiBaseUrl).toBe('/');
    expect(composition.modules.map((module) => module.id)).toEqual(['account']);
    expect(composition.host.kind).toBe('browser');
    expect(composition.session.kind).toBe('anonymous');
  });

  it('rejects duplicate module ids', () => {
    expect(() => createPortalModuleRegistry([
      { id: 'account', title: 'Account', routeIds: [] },
      { id: 'account', title: 'Account again', routeIds: [] },
    ])).toThrow(/duplicate portal module id/u);
  });
});

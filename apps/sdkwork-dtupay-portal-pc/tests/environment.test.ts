import { describe, expect, it } from 'vitest';

import { parseRuntimeEnvironment } from '@sdkwork/dtupay-portal-pc-core';

const STANDALONE_DOCUMENT = {
  environment: 'development',
  deploymentProfile: 'standalone',
  profileId: 'standalone.development',
  runtimeTarget: 'browser',
  browserOriginMode: 'same-origin',
  appVersion: '0.1.0',
  appApiBaseUrl: '/',
  openApiBaseUrl: '/',
};

describe('parseRuntimeEnvironment', () => {
  it('parses a standalone runtime document', () => {
    const environment = parseRuntimeEnvironment(STANDALONE_DOCUMENT);

    expect(environment.deploymentProfile).toBe('standalone');
    expect(environment.environment).toBe('development');
    expect(environment.profileId).toBe('standalone.development');
    expect(environment.appApiBaseUrl).toBe('/');
  });

  it('parses a cloud runtime document', () => {
    const environment = parseRuntimeEnvironment({
      ...STANDALONE_DOCUMENT,
      environment: 'production',
      deploymentProfile: 'cloud',
      profileId: 'cloud.production',
      browserOriginMode: 'cross-origin',
      appApiBaseUrl: 'https://api.sdkwork.com',
      openApiBaseUrl: 'https://api.sdkwork.com',
    });

    expect(environment.deploymentProfile).toBe('cloud');
    expect(environment.environment).toBe('production');
    expect(environment.appApiBaseUrl).toBe('https://api.sdkwork.com');
  });

  it('rejects a missing document', () => {
    expect(() => parseRuntimeEnvironment(undefined)).toThrow(/must be an object/u);
  });

  it('rejects an unknown deployment profile', () => {
    expect(() => parseRuntimeEnvironment({ ...STANDALONE_DOCUMENT, deploymentProfile: 'desktop' }))
      .toThrow(/unknown deployment profile/u);
  });

  it('rejects an inconsistent profile id', () => {
    expect(() => parseRuntimeEnvironment({ ...STANDALONE_DOCUMENT, profileId: 'cloud.production' }))
      .toThrow(/inconsistent profileId/u);
  });

  it('rejects a missing base URL', () => {
    const { appApiBaseUrl: _omitted, ...withoutBaseUrl } = STANDALONE_DOCUMENT;

    expect(() => parseRuntimeEnvironment(withoutBaseUrl)).toThrow(/appApiBaseUrl/u);
  });
});

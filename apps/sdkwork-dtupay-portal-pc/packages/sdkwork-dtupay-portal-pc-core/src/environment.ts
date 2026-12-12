/**
 * Runtime environment contract.
 *
 * The browser runtime document is served as `/runtime-env.js`, which publishes
 * `globalThis.SDKWORK_RUNTIME_ENV` (`BROWSER_RUNTIME_ENV_SPEC.md` section 4).
 * This module validates that document instead of trusting it: a malformed
 * carrier must fail closed before any SDK client is constructed.
 */

export type DeploymentProfile = 'standalone' | 'cloud';

export type LifecycleEnvironment = 'development' | 'test' | 'staging' | 'demo' | 'production';

export interface PortalRuntimeEnvironment {
  readonly environment: LifecycleEnvironment;
  readonly deploymentProfile: DeploymentProfile;
  readonly profileId: string;
  readonly runtimeTarget: string;
  readonly browserOriginMode: string;
  readonly appVersion: string;
  readonly appApiBaseUrl: string;
  readonly openApiBaseUrl: string;
}

const DEPLOYMENT_PROFILES: readonly DeploymentProfile[] = ['standalone', 'cloud'];
const LIFECYCLE_ENVIRONMENTS: readonly LifecycleEnvironment[] = [
  'development',
  'test',
  'staging',
  'demo',
  'production',
];

const REQUIRED_STRING_FIELDS = [
  'profileId',
  'runtimeTarget',
  'browserOriginMode',
  'appVersion',
  'appApiBaseUrl',
  'openApiBaseUrl',
] as const;

function requireString(record: Record<string, unknown>, field: string): string {
  const value = record[field];
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`runtime environment document is missing "${field}"`);
  }
  return value.trim();
}

/**
 * Parse the runtime document into a typed environment.
 *
 * @param raw - The value published on `globalThis.SDKWORK_RUNTIME_ENV`.
 * @returns The validated environment.
 * @throws When the document is missing, malformed, or internally inconsistent.
 */
export function parseRuntimeEnvironment(raw: unknown): PortalRuntimeEnvironment {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('runtime environment document must be an object');
  }
  const record = raw as Record<string, unknown>;

  const environment = requireString(record, 'environment') as LifecycleEnvironment;
  if (!LIFECYCLE_ENVIRONMENTS.includes(environment)) {
    throw new Error(`runtime environment document has an unknown environment "${environment}"`);
  }

  const deploymentProfile = requireString(record, 'deploymentProfile') as DeploymentProfile;
  if (!DEPLOYMENT_PROFILES.includes(deploymentProfile)) {
    throw new Error(
      `runtime environment document has an unknown deployment profile "${deploymentProfile}"`,
    );
  }

  const values = Object.fromEntries(
    REQUIRED_STRING_FIELDS.map((field) => [field, requireString(record, field)]),
  ) as Record<(typeof REQUIRED_STRING_FIELDS)[number], string>;

  if (values.profileId !== `${deploymentProfile}.${environment}`) {
    throw new Error(
      `runtime environment document has inconsistent profileId "${values.profileId}"`,
    );
  }

  return {
    environment,
    deploymentProfile,
    profileId: values.profileId,
    runtimeTarget: values.runtimeTarget,
    browserOriginMode: values.browserOriginMode,
    appVersion: values.appVersion,
    appApiBaseUrl: values.appApiBaseUrl,
    openApiBaseUrl: values.openApiBaseUrl,
  };
}

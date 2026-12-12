/**
 * SDK port owned by the app core.
 *
 * Feature packages never import a generated SDK module; they receive this port
 * (`APP_SDK_INTEGRATION_SPEC.md`). The port is a thin, typed hand-off so the
 * generated client can be wired without changing feature signatures.
 */

export interface AppSdkPortOptions {
  readonly appApiBaseUrl: string;
  readonly openApiBaseUrl: string;
}

export interface AppSdkPort {
  readonly appApiBaseUrl: string;
  readonly openApiBaseUrl: string;
  /**
   * Names of the generated SDK clients this port will expose once generated.
   *
   * Empty until the SDK workspace exists.
   */
  readonly clientNames: readonly string[];
}

/**
 * Create the app SDK port from resolved base URLs.
 *
 * @param options - Resolved app-api and open-api base URLs.
 * @returns The SDK port.
 */
export function createAppSdkPort(options: AppSdkPortOptions): AppSdkPort {
  return Object.freeze({
    appApiBaseUrl: options.appApiBaseUrl,
    openApiBaseUrl: options.openApiBaseUrl,
    clientNames: Object.freeze([]),
  });
}

/**
 * Runtime document port.
 *
 * This is the only module in the app root that reads
 * `globalThis.SDKWORK_RUNTIME_ENV`; every other consumer receives the parsed
 * environment (`BROWSER_RUNTIME_ENV_SPEC.md` section 4).
 */

export interface RuntimeEnvironmentDocumentPort {
  read(): unknown;
}

/**
 * Read the runtime document the browser runtime script published.
 *
 * @returns The raw document, or `undefined` when the script did not run.
 */
export function readRuntimeEnvironmentDocument(): unknown {
  if (typeof globalThis === 'undefined') return undefined;
  return globalThis.SDKWORK_RUNTIME_ENV;
}

export const runtimeEnvironmentDocumentPort: RuntimeEnvironmentDocumentPort = {
  read: readRuntimeEnvironmentDocument,
};

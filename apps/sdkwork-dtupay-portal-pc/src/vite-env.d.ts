/// <reference types="vite/client" />

export {};

declare global {
  /**
   * Deploy-time runtime document published by `/runtime-env.js`
   * (`BROWSER_RUNTIME_ENV_SPEC.md` section 4). Treat the value as untrusted
   * input and validate it before use.
   */
  // eslint-disable-next-line no-var
  var SDKWORK_RUNTIME_ENV: unknown;
}

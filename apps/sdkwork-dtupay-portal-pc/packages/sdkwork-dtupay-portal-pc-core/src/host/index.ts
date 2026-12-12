/**
 * Host adapter contract.
 *
 * The browser root ships no native host; this adapter is the only place the app
 * may read host-level browser state, so a later desktop or tablet host can
 * replace it without touching feature packages (`DESKTOP_APP_ARCHITECTURE_SPEC.md`).
 */

export interface PortalHostAdapter {
  readonly kind: 'browser';
  readonly origin: string;
  readonly pathname: string;
}

export const browserHostAdapter: PortalHostAdapter = Object.freeze({
  kind: 'browser' as const,
  get origin(): string {
    return typeof window === 'undefined' ? '' : window.location.origin;
  },
  get pathname(): string {
    return typeof window === 'undefined' ? '/' : window.location.pathname;
  },
});

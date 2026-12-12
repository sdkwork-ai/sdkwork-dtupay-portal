/**
 * Portal session port.
 *
 * IAM session wiring (`IAM_LOGIN_INTEGRATION_SPEC.md`) replaces the anonymous
 * session once `@sdkwork/iam-*` bootstrap is composed. Until then the portal is
 * explicitly anonymous: it never fabricates a token.
 */

export interface PortalSession {
  readonly kind: 'anonymous' | 'authenticated';
  readonly tenantId: string | null;
  readonly hasAccessToken: boolean;
}

/**
 * Create the anonymous session the scaffold boots with.
 *
 * @returns The anonymous session.
 */
export function createAnonymousSession(): PortalSession {
  return Object.freeze({
    kind: 'anonymous' as const,
    tenantId: null,
    hasAccessToken: false,
  });
}

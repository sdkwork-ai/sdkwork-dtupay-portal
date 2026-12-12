import type { PortalRuntimeEnvironment } from '@sdkwork/dtupay-portal-pc-core';
import type { ReactElement } from 'react';

export interface PortalFooterProps {
  readonly environment: PortalRuntimeEnvironment;
}

/**
 * Portal footer showing the resolved profile and app version.
 *
 * @param props - Runtime environment.
 * @returns The rendered footer.
 */
export function PortalFooter({ environment }: PortalFooterProps): ReactElement {
  return (
    <footer className="portal-footer">
      <span>DTU Pay</span>
      <span>
        {environment.profileId} · v{environment.appVersion}
      </span>
    </footer>
  );
}

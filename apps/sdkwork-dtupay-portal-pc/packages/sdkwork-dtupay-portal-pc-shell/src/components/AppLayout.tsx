import type { PortalRuntimeEnvironment, PortalRoute } from '@sdkwork/dtupay-portal-pc-core';
import type { ReactElement, ReactNode } from 'react';

import { PortalFooter } from './PortalFooter';
import { PortalHeader } from './PortalHeader';

export interface AppLayoutProps {
  readonly environment: PortalRuntimeEnvironment;
  readonly route: PortalRoute;
  readonly children: ReactNode;
}

/**
 * Application frame: header, scrollable main region, and footer.
 *
 * @param props - Runtime environment, current route, and page content.
 * @returns The rendered layout.
 */
export function AppLayout({ environment, route, children }: AppLayoutProps): ReactElement {
  return (
    <div className="portal-shell">
      <PortalHeader environment={environment} route={route} />
      <main className="portal-main">{children}</main>
      <PortalFooter environment={environment} />
    </div>
  );
}

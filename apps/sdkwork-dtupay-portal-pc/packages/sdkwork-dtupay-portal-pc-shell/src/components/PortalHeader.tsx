import type { PortalRuntimeEnvironment, PortalRoute } from '@sdkwork/dtupay-portal-pc-core';
import { StatusPill } from '@sdkwork/dtupay-portal-pc-commons';
import type { ReactElement } from 'react';

export interface PortalHeaderProps {
  readonly environment: PortalRuntimeEnvironment;
  readonly route: PortalRoute;
}

/**
 * Portal header showing brand, current route, and deployment profile.
 *
 * @param props - Runtime environment and current route.
 * @returns The rendered header.
 */
export function PortalHeader({ environment, route }: PortalHeaderProps): ReactElement {
  return (
    <header className="portal-header">
      <a className="portal-brand" href="/">
        DTU Pay
      </a>
      <nav className="portal-nav" aria-label="Primary">
        <a className="portal-nav__link" href="/" aria-current={route.id === 'app.home' ? 'page' : undefined}>
          Overview
        </a>
      </nav>
      <StatusPill
        label={`${environment.deploymentProfile} · ${environment.environment}`}
        tone={environment.deploymentProfile === 'cloud' ? 'positive' : 'neutral'}
      />
    </header>
  );
}

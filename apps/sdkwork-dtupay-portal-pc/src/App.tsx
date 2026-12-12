import { resolvePortalRoute } from '@sdkwork/dtupay-portal-pc-core';
import { AppLayout } from '@sdkwork/dtupay-portal-pc-shell';
import { useMemo, type ReactElement } from 'react';

import { initializePortalRuntime } from './bootstrap/runtime';

/**
 * Portal application shell.
 *
 * @returns The rendered portal.
 */
export default function App(): ReactElement {
  const runtime = useMemo(() => initializePortalRuntime(), []);
  const environment = runtime.composition.environment;
  const route = useMemo(
    () => resolvePortalRoute(typeof window === 'undefined' ? '/' : window.location.pathname),
    [],
  );

  return (
    <AppLayout environment={environment} route={route}>
      <section className="portal-hero" data-sdkwork-app-ready="true">
        <p className="portal-eyebrow">DTU Pay</p>
        <h1 className="portal-title">{route.title}</h1>
        <p className="portal-lead">
          The DTU Pay portal is a standards-aligned scaffold. Account and payment surfaces are
          delivered as capability packages once the generated application SDK is wired.
        </p>
      </section>
      <section className="portal-panel" aria-labelledby="runtime-heading">
        <h2 id="runtime-heading" className="portal-panel__title">
          Runtime
        </h2>
        <dl className="portal-facts">
          <div className="portal-fact">
            <dt>Deployment profile</dt>
            <dd>{environment.deploymentProfile}</dd>
          </div>
          <div className="portal-fact">
            <dt>Lifecycle environment</dt>
            <dd>{environment.environment}</dd>
          </div>
          <div className="portal-fact">
            <dt>App API base URL</dt>
            <dd>{environment.appApiBaseUrl}</dd>
          </div>
          <div className="portal-fact">
            <dt>Runtime target</dt>
            <dd>{environment.runtimeTarget}</dd>
          </div>
        </dl>
      </section>
    </AppLayout>
  );
}

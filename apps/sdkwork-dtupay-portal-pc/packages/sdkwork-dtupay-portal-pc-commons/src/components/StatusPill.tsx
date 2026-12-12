import type { ReactElement } from 'react';

import { cx } from '../utils/cx';

export type StatusPillTone = 'neutral' | 'positive' | 'warning';

export interface StatusPillProps {
  readonly label: string;
  readonly tone?: StatusPillTone;
}

/**
 * A small status label used by the portal shell.
 *
 * @param props - Pill label and tone.
 * @returns The rendered pill.
 */
export function StatusPill({ label, tone = 'neutral' }: StatusPillProps): ReactElement {
  return <span className={cx('status-pill', `status-pill--${tone}`)}>{label}</span>;
}

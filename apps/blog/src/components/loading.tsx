/**
 * @fileoverview loading.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { PropsWithChildren } from 'react';
import { cn } from '@lumir/utils';
import styles from './loading.module.css';

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

/**
 * Displays the provided content below the loading image.
 */
export function Loading({
  children,
  className,
}: PropsWithChildren<{ readonly className?: string }>) {
  return (
    <div className={cn(styles.loading, className)} role="status">
      <div>
        <div>
          <img src="/images/loading.gif" width={48} height={48} alt="" />
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}

/**
 * @fileoverview Shared sidebar navigation with a localized label and icon.
 */

// --------------------------------------------------------------------------------
// Environment
// --------------------------------------------------------------------------------

import 'server-only';

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { JSX, PropsWithChildren } from 'react';
import { cn } from '@lumir/utils';
import styles from './sidebar.module.css';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

interface SidebarProps {
  readonly title: string;
  readonly icon: JSX.Element;
}

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function Sidebar({ title, icon, children }: PropsWithChildren<SidebarProps>) {
  return (
    <nav className={cn(styles.sidebar, 'custom-scrollbar-y')} aria-label={title}>
      <p>
        {title}
        <span aria-hidden="true">{icon}</span>
      </p>
      {children}
    </nav>
  );
}

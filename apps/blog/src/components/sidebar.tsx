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
import { SidebarToggle } from '@/components/sidebar-toggle';
import type { PropsWithLang } from '@/data/lang';
import styles from './sidebar.module.css';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

interface SidebarProps extends PropsWithLang {
  readonly side: 'left' | 'right';
  readonly title: string;
  readonly icon: JSX.Element;
}

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function Sidebar({
  side,
  title,
  icon,
  lang,
  children,
}: PropsWithChildren<SidebarProps>) {
  return (
    <aside className={styles.sidebar} data-side={side}>
      <nav className="custom-scrollbar" aria-label={title}>
        <p>
          {title}
          <SidebarToggle lang={lang} title={title}>
            {icon}
          </SidebarToggle>
        </p>
        <div className="custom-scrollbar">{children}</div>
      </nav>
    </aside>
  );
}

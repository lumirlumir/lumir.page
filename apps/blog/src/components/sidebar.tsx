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
import { AsideToggle } from '@/components/aside-toggle';
import type { PropsWithLang } from '@/data/lang';
import styles from './sidebar.module.css';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

interface SidebarProps extends PropsWithLang {
  readonly title: string;
  readonly icon: JSX.Element;
}

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function Sidebar({
  title,
  icon,
  lang,
  children,
}: PropsWithChildren<SidebarProps>) {
  return (
    <nav className={cn(styles.sidebar, 'custom-scrollbar')} aria-label={title}>
      <p>
        {title}
        <AsideToggle lang={lang} title={title}>
          {icon}
        </AsideToggle>
      </p>
      <div className="custom-scrollbar">{children}</div>
    </nav>
  );
}

/**
 * @fileoverview Link with an icon and a text label.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { Route } from 'next';
import Link from 'next/link';
import type { JSX } from 'react';
import { cn } from '@lumir/utils';
import styles from './icon-link.module.css';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

interface IconLinkProps<T extends string> {
  readonly href: Route<T>;
  readonly icon: JSX.Element;
  readonly label: string;
}

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function IconLink<T extends string>({ href, icon, label }: IconLinkProps<T>) {
  return (
    <Link className={cn(styles['icon-link'], 'custom-hover-effect')} href={href}>
      {icon}
      <span>{label}</span>
    </Link>
  );
}

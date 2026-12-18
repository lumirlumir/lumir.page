/**
 * @fileoverview Aside toggle.
 */

// --------------------------------------------------------------------------------
// Directive
// --------------------------------------------------------------------------------

'use client';

// --------------------------------------------------------------------------------
// Environment
// --------------------------------------------------------------------------------

import 'client-only';

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { useId, type PropsWithChildren } from 'react';
import { useSidebarContext } from '@/contexts/sidebar';
import type { LangRecord, PropsWithLang } from '@/data/lang';
import styles from './aside-toggle.module.css';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const dictionary = {
  ko: (title: string, visible: boolean) => `${title} ${visible ? '닫기' : '열기'}`,
  en: (title: string, visible: boolean) => `${visible ? 'Close' : 'Open'} ${title}`,
} as const satisfies LangRecord<(title: string, visible: boolean) => string>;

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function AsideToggle({
  title,
  lang,
  children,
}: PropsWithLang<PropsWithChildren<{ readonly title: string }>>) {
  const id = useId();
  const [activeId, setActiveId] = useSidebarContext();
  const visible = activeId === id;

  return (
    <span className={styles['aside-toggle']}>
      <span aria-hidden="true">{children}</span>
      <button
        type="button"
        aria-expanded={visible}
        aria-label={dictionary[lang](title, visible)}
        onClick={() => setActiveId(visible ? null : id)}
      />
    </span>
  );
}

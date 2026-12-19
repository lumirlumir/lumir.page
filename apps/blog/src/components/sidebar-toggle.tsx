/**
 * @fileoverview Sidebar toggle.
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

import { useEffect, useId, useRef, type PropsWithChildren } from 'react';
import { useSidebarContext } from '@/contexts/sidebar';
import type { LangRecord, PropsWithLang } from '@/data/lang';
import styles from './sidebar-toggle.module.css';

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

export function SidebarToggle({
  title,
  lang,
  children,
}: PropsWithLang<PropsWithChildren<{ readonly title: string }>>) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const id = useId();
  const [activeId, setActiveId] = useSidebarContext();
  const visible = activeId === id;

  useEffect(() => {
    const sidebar = buttonRef.current?.closest('nav');

    if (!visible || !sidebar) return undefined;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!event.composedPath().includes(sidebar)) {
        setActiveId(null);
      }
    };

    window.addEventListener('click', closeOnOutsideClick, true);

    return () => {
      window.removeEventListener('click', closeOnOutsideClick, true);
    };
  }, [visible, setActiveId]);

  return (
    <span className={styles['sidebar-toggle']}>
      <span aria-hidden="true">{children}</span>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={visible}
        aria-label={dictionary[lang](title, visible)}
        onClick={() => setActiveId(visible ? null : id)}
      />
    </span>
  );
}

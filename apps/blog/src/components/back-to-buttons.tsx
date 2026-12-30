/**
 * @fileoverview Floating page controls that hide for the footer and open sidebars.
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

import { useEffect, useRef, useState } from 'react';
import { useShortcut } from '@lumir/react-kit/hooks';
import { FaAngleDown, FaAngleUp } from '@lumir/react-kit/svgs';
import { BackTo } from '@/components/back-to';
import type { PropsWithLang } from '@/data/lang';
import styles from './back-to-buttons.module.css';

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function BackToButtons({ lang }: PropsWithLang) {
  const [hidden, setHidden] = useState(true);
  const topRef = useRef<HTMLButtonElement>(null);
  const bottomRef = useRef<HTMLButtonElement>(null);

  useShortcut('u', () => {
    topRef.current?.click();
  });
  useShortcut('d', () => {
    bottomRef.current?.click();
  });

  useEffect(() => {
    const footer = document.querySelector('body > footer');

    if (!footer) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      setHidden(entry.isIntersecting);
    });

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles['back-to-buttons']} inert={hidden}>
      <BackTo ref={topRef} lang={lang} to="top">
        <FaAngleUp aria-hidden="true" />
      </BackTo>
      <BackTo ref={bottomRef} lang={lang} to="bottom">
        <FaAngleDown aria-hidden="true" />
      </BackTo>
    </div>
  );
}

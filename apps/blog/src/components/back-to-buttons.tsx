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

import { useEffect, useState } from 'react';
import { FaAngleDown, FaAngleUp } from '@lumir/react-kit/svgs';
import { BackTo } from '@/components/back-to';
import type { PropsWithLang } from '@/data/lang';
import styles from './back-to-buttons.module.css';

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function BackToButtons({ lang }: PropsWithLang) {
  const [hidden, setHidden] = useState(true);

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
      <BackTo lang={lang} to="top">
        <FaAngleUp aria-hidden="true" />
      </BackTo>
      <BackTo lang={lang} to="bottom">
        <FaAngleDown aria-hidden="true" />
      </BackTo>
    </div>
  );
}

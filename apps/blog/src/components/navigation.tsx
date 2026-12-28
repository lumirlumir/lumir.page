/**
 * @fileoverview Primary editorial navigation.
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

import Link from 'next/link';
import { useRef } from 'react';
import { useShortcut } from '@lumir/react-kit/hooks';
import type { LangRecord, PropsWithLang } from '@/data/lang';
import { navKeys, navMeta } from '@/data/nav';
import styles from './navigation.module.css';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const dictionary = {
  ko: {
    ariaLabel: '주요 탐색',
  },
  en: {
    ariaLabel: 'primary navigation',
  },
} as const satisfies LangRecord<{ ariaLabel: string }>;

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function Navigation({ lang }: PropsWithLang) {
  const homeRef = useRef<HTMLAnchorElement>(null);

  useShortcut('h', () => {
    homeRef.current?.click();
  });

  return (
    <nav
      className={styles.navigation}
      aria-label={dictionary[lang].ariaLabel.toUpperCase()}
      ref={nav => {
        if (!nav) return;

        nav.onwheel = event => {
          if (event.ctrlKey || !event.deltaY) return;
          event.preventDefault();
          nav.firstElementChild?.scrollBy({ left: event.deltaY });
        };
      }}
    >
      <ul className="custom-scrollbar">
        {navKeys.map(key => {
          const { name, pathname } = navMeta[key];

          return (
            <li key={key}>
              <Link
                ref={key === 'home' ? homeRef : null}
                href={{ pathname: `/${lang}${pathname}` }}
                onPointerEnter={({ currentTarget, clientX }) => {
                  const { left, width } = currentTarget.getBoundingClientRect();
                  const origin = clientX < left + width / 2 ? '0%' : '100%';
                  currentTarget.style.setProperty('--underline-origin', origin);
                }}
              >
                {name[lang].toUpperCase()}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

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
  return (
    <nav
      className={styles.navigation}
      aria-label={dictionary[lang].ariaLabel.toUpperCase()}
    >
      <ul>
        {navKeys.map(key => {
          const { name, pathname } = navMeta[key];

          return (
            <li key={key}>
              <Link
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

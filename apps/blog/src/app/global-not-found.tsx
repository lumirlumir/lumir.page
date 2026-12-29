/**
 * @fileoverview Bilingual 404 document shared by both language routes in the static export.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { Metadata } from 'next';
import Link from 'next/link';
import { GoogleFont } from '@lumir/react-kit/components';
import { ThemeScript } from '@/components/theme-script';
import { ThemeToggle } from '@/components/theme-toggle';
import { Title } from '@/components/title';
import { ThemeProvider } from '@/contexts/theme';
import { author } from '@/data/author';
import { langDefault, langKeys } from '@/data/lang';
import { navMeta } from '@/data/nav';
import { themeDefault } from '@/data/theme';
import { joinWithMiddleDot } from '@/utils/join';

import '@lumir/styles/normalize.css';
import '@lumir/styles/animations.css';
import '@lumir/styles/variables.css';
import '@/styles/variables.css';
import styles from './global-not-found.module.css';

// --------------------------------------------------------------------------------
// Named Export
// --------------------------------------------------------------------------------

export const metadata: Metadata = {
  title: `404 Page Not Found | ${author.lumirlumir.name}`,
};

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default function GlobalNotFound() {
  const { city, country } = author.lumirlumir;

  return (
    <html
      className={styles.html}
      lang={langDefault}
      data-theme={themeDefault}
      suppressHydrationWarning
    >
      <body>
        <ThemeScript />
        <GoogleFont family="Noto Serif KR:wght@200..900" />
        <header>
          <Title lang={langDefault} />
          <ThemeProvider>
            <ThemeToggle lang={langDefault} />
          </ThemeProvider>
        </header>

        <main>
          <h1>
            <span className={styles.code}>
              4<span>0</span>4
              <svg aria-hidden="true" viewBox="0 0 540 240" fill="currentColor">
                <path
                  d="M-10 205C65 287 193 269 185 215C180 180 134 211 178 227C210 239 240 201 256 142"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="5 6"
                />
                <path d="M232 106L307 78L284 149L261 123L296 89L254 117Z" />
                <path d="M256 119L286 97L260 122L260 138ZM263 126L269 133L263 137Z" />
              </svg>
            </span>
            <span lang="en">PAGE NOT FOUND</span>
            페이지를 찾을 수 없습니다.
          </h1>
          <nav>
            {langKeys.map(lang => (
              <Link key={lang} lang={lang} href={`/${lang}${navMeta.home.pathname}`}>
                {navMeta.home.name[lang]} <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>
        </main>

        <footer lang="en">
          <span>LUMIR'S DEV JOURNAL</span>
          <span>{joinWithMiddleDot(city, country).toUpperCase()}</span>
        </footer>
      </body>
    </html>
  );
}

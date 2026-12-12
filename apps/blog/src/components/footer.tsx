/**
 * @fileoverview Shared editorial footer.
 */

// --------------------------------------------------------------------------------
// Environment
// --------------------------------------------------------------------------------

import 'server-only';

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import Link from 'next/link';
import { BackToTop } from '@/components/back-to-top';
import { Links } from '@/components/links';
import { Profile } from '@/components/profile';
import { Title } from '@/components/title';
import { author } from '@/data/author';
import type { LangRecord, PropsWithLang } from '@/data/lang';
import styles from './footer.module.css';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const dictionary = {
  ko: {
    backToTop: '맨 위로',
    copyright: '저작권',
  },
  en: {
    backToTop: 'Back to top',
    copyright: 'Copyright',
  },
} as const satisfies LangRecord<{
  backToTop: string;
  copyright: string;
}>;

const currentYear = new Date().getFullYear();

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function Footer({ lang }: PropsWithLang) {
  const copy = dictionary[lang];

  return (
    <footer className={styles.footer} id="about">
      <Title lang={lang} />
      <Profile lang={lang} size={96} />
      <nav aria-label="Footer">
        <Link href={`/${lang}`}>JOURNAL</Link>
        <Link href={author.lumirlumir.htmlUrl}>GITHUB</Link>
        <a href="mailto:contact@lumir.dev">CONTACT</a>
        <Links lang={lang} />
      </nav>
      <div className={styles.folio}>
        <span>
          {copy.copyright} © {currentYear} LUMIR DEV JOURNAL
        </span>
        <span>
          {[
            author.lumirlumir.city.toUpperCase(),
            author.lumirlumir.country.toUpperCase(),
          ].join(' · ')}
        </span>
        <BackToTop>
          {copy.backToTop} <span aria-hidden="true">↑</span>
        </BackToTop>
      </div>
    </footer>
  );
}

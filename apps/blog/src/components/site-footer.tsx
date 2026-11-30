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
import { Title } from '@/components/title';
import { author } from '@/data/author';
import type { LangRecord, PropsWithLang } from '@/data/lang';
import styles from './site-footer.module.css';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const dictionary = {
  ko: {
    backToTop: '맨 위로',
    copyright: '저작권',
    description: '코드와 시스템, 그리고 그 사이의 사람을 오래 읽히는 글로 기록합니다.',
  },
  en: {
    backToTop: 'Back to top',
    copyright: 'Copyright',
    description: 'Notes on code, systems, and the people working between them.',
  },
} as const satisfies LangRecord<{
  backToTop: string;
  copyright: string;
  description: string;
}>;

const currentYear = new Date().getFullYear();

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function SiteFooter({ lang }: PropsWithLang) {
  const copy = dictionary[lang];

  return (
    <footer className={styles.footer} id="about">
      <Title lang={lang} />
      <p>{copy.description}</p>
      <nav aria-label="Footer">
        <Link href={`/${lang}`}>JOURNAL</Link>
        <Link href={author.lumirlumir.htmlUrl}>GITHUB</Link>
        <a href="mailto:contact@lumir.dev">CONTACT</a>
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

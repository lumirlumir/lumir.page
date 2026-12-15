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
import { FaGithub, FaHouseChimney } from '@lumir/react-kit/svgs';
import { BackToTop } from '@/components/back-to-top';
import { IconLink } from '@/components/icon-link';
import { Profile } from '@/components/profile';
import { Title } from '@/components/title';
import { author } from '@/data/author';
import type { LangRecord, PropsWithLang } from '@/data/lang';
import { navMeta } from '@/data/nav';
import { joinWithMiddleDot } from '@/utils/join';
import styles from './footer.module.css';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const dictionary = {
  ko: {
    backToTop: '맨 위로',
    copyright: '저작권',
    github: '깃허브',
  },
  en: {
    backToTop: 'Back to top',
    copyright: 'Copyright',
    github: 'GitHub',
  },
} as const satisfies LangRecord<{
  backToTop: string;
  copyright: string;
  github: string;
}>;

const currentYear = new Date().getFullYear();

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function Footer({ lang }: PropsWithLang) {
  const copy = dictionary[lang];
  const links = [
    {
      href: `/${lang}${navMeta.home.pathname}`,
      icon: <FaHouseChimney />,
      label: navMeta.home.name[lang],
    },
    {
      href: author.lumirlumir.htmlUrl,
      icon: <FaGithub />,
      label: copy.github,
    },
  ] as const;

  return (
    <footer className={styles.footer} id="about">
      <Title lang={lang} />
      <Profile lang={lang} size={96} />
      <nav aria-label="Footer">
        <Link href={`/${lang}`}>JOURNAL</Link>
        <Link href={author.lumirlumir.htmlUrl}>GITHUB</Link>
        <a href="mailto:contact@lumir.dev">CONTACT</a>
        <ul>
          {links.map(link => (
            <li key={link.href}>
              <IconLink {...link} />
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <span>
          {copy.copyright} © {currentYear} LUMIR DEV JOURNAL
        </span>
        <span>
          {joinWithMiddleDot(
            author.lumirlumir.city.toUpperCase(),
            author.lumirlumir.country.toUpperCase(),
          )}
        </span>
        <BackToTop>
          {copy.backToTop} <span aria-hidden="true">↑</span>
        </BackToTop>
      </div>
    </footer>
  );
}

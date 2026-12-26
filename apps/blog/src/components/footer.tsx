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

import {
  FaGithub,
  FaHouseChimney,
  FaNpm,
  LmLinkedIn,
  LmMail,
  LmX,
} from '@lumir/react-kit/svgs';
import { BackTo } from '@/components/back-to';
import { Profile } from '@/components/profile';
import { author } from '@/data/author';
import type { LangRecord, PropsWithLang } from '@/data/lang';
import { navMeta } from '@/data/nav';
import { githubRepoOwner } from '@/data/site';
import { joinWithMiddleDot } from '@/utils/join';
import styles from './footer.module.css';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const dictionary = {
  ko: {
    backToTop: '맨 위로',
    copyright: '저작권',
    links: '프로필 링크',
  },
  en: {
    backToTop: 'Back to top',
    copyright: 'Copyright',
    links: 'Profile links',
  },
} as const satisfies LangRecord<{
  backToTop: string;
  copyright: string;
  links: string;
}>;

const currentYear = new Date().getFullYear();
const owner = author[githubRepoOwner];

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function Footer({ lang }: PropsWithLang) {
  const dict = dictionary[lang];
  const links = [
    {
      href: `/${lang}${navMeta.home.pathname}`,
      icon: <FaHouseChimney />,
      label: 'Home',
    },
    {
      href: owner.htmlUrl,
      icon: <FaGithub />,
      label: 'GitHub',
    },
    {
      href: 'https://www.npmjs.com/~lumir',
      icon: <FaNpm />,
      label: 'npm',
    },
    {
      href: `/${lang}${navMeta.home.pathname}`,
      icon: <LmLinkedIn />,
      label: 'LinkedIn',
    },
    {
      href: 'https://x.com/lumirlumir',
      icon: <LmX />,
      label: 'X',
    },
    {
      href: `mailto:${owner.email}`,
      icon: <LmMail />,
      label: 'Email',
    },
  ] as const;

  const linkItems = links.map(({ href, icon, label }) => (
    <li key={label}>
      <a href={href} target="_blank" rel="noopener" aria-label={label}>
        {icon}
      </a>
    </li>
  ));

  return (
    <footer className={styles.footer}>
      <nav aria-label={dict.links}>
        <ul>
          {linkItems.slice(0, 3)}
          <li>
            <Profile lang={lang} size={96} />
          </li>
          {linkItems.slice(3)}
        </ul>
      </nav>
      <span>{joinWithMiddleDot(owner.city, owner.country).toUpperCase()}</span>
      <div>
        <span>
          {dict.copyright} © {currentYear}{' '}
          <a href={owner.htmlUrl} target="_blank" rel="noopener">
            {owner.name}({githubRepoOwner})
          </a>
        </span>
        <BackTo lang={lang} to="top">
          {dict.backToTop} <span aria-hidden="true">↑</span>
        </BackTo>
      </div>
    </footer>
  );
}

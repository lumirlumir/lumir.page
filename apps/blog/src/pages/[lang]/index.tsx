/**
 * @fileoverview Editorial landing page for a localized route.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { Link } from 'waku';
import type { PageProps } from 'waku/router';
import type { PropsWithChildren } from 'react';
import { PageMetadata } from '@/components/page-metadata';
import { PostCard } from '@/components/post-card';
import { author } from '@/data/author';
import { langKeys, type LangKey, type LangRecord } from '@/data/lang';
import { navMeta } from '@/data/nav';
import { githubRepoOwner } from '@/data/site';
import { compareMarkdownDocument } from '@/utils/compare';
import { joinWithMiddleDot } from '@/utils/join';
import createMarkdownCollection from '@/utils/markdown-collection';
import styles from './page.module.css';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const markdownCollection = createMarkdownCollection();
const now = new Date();
const currentYear = now.getFullYear().toString();
const romanMonth = [
  'I',
  'II',
  'III',
  'IV',
  'V',
  'VI',
  'VII',
  'VIII',
  'IX',
  'X',
  'XI',
  'XII',
][now.getMonth()];
const owner = author[githubRepoOwner];
const miscKeys = ['projects', 'community', 'about'] as const;
const dictionary = {
  ko: {
    hero: {
      title: ['기술을 읽고,', '생각을 엮어', '글로 남깁니다.'],
      description:
        '소프트웨어를 만들고 오픈소스에 기여하며 배운 것들을 기록하고, 함께 쌓은 경험과 생각을 나눕니다.',
      tagline: '기술과 사유를 담은 에디토리얼',
    },
    posts: {
      created: {
        title: '최근에 쓴 글',
        description: '새롭게 알게 된 것들을 글로 담았습니다.',
      },
      updated: {
        title: '최근에 다듬은 글',
        description: '지난 글에 새로운 생각을 덧붙였습니다.',
      },
      snippets: {
        title: '짧은 글',
        description: '잊지 않으려 틈틈이 적어 둔 기록들을 모았습니다.',
      },
    },
    misc: {
      title: '그 밖의 작업들',
      description: '만들어 온 것들, 함께한 사람들, 그리고 나.',
      links: {
        projects: '작은 불편에서 시작해 직접 만들거나 함께 다듬어 온 흔적들입니다.',
        community: '발표와 개발자 커뮤니티를 통해 지식과 경험을 나눈 기록입니다.',
        about: '저에 대한 간단한 이야기입니다.',
      },
    },
  },
  en: {
    hero: {
      title: ['Reading code,', 'linking ideas,', 'telling stories.'],
      description:
        'I put into words what we learn building software and contributing to open source.',
      tagline: 'An Editorial on Tech and Thought',
    },
    posts: {
      created: {
        title: 'Latest Writing',
        description: "What I've learned of late, in my own words.",
      },
      updated: {
        title: 'Revisited Writing',
        description: 'New thoughts and experiences woven into earlier writing.',
      },
      snippets: {
        title: 'Short Reads',
        description: 'Notes gathered along the way, lest I forget.',
      },
    },
    misc: {
      title: 'Other Works',
      description: "What I've made, who I've met, and me.",
      links: {
        projects: 'Born of small frustrations, built by me or refined together.',
        community: 'Lessons and stories shared in talks and dev communities.',
        about: 'A few words about who I am.',
      },
    },
  },
} as const satisfies LangRecord<{
  readonly hero: {
    readonly title: readonly [string, string, string];
    readonly description: string;
    readonly tagline: string;
  };
  readonly posts: Record<
    'created' | 'updated' | 'snippets',
    { readonly title: string; readonly description: string }
  >;
  readonly misc: {
    readonly title: string;
    readonly description: string;
    readonly links: Record<(typeof miscKeys)[number], string>;
  };
}>;

function Section({
  id,
  className,
  position,
  eyebrow,
  title,
  description,
  children,
}: PropsWithChildren<{
  readonly id?: string;
  readonly className?: string;
  readonly position: number;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
}>) {
  return (
    <section id={id} className={styles.section}>
      <header>
        <span>{String(position).padStart(2, '0')}</span>
        <div>
          <p>{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <p>{description}</p>
      </header>
      <div className={className}>{children}</div>
    </section>
  );
}

// --------------------------------------------------------------------------------
// Named Export
// --------------------------------------------------------------------------------

export function getConfig() {
  return { render: 'static', staticPaths: langKeys } as const;
}

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default async function Page({ params }: PageProps<'/[lang]'>) {
  const lang = params.lang as LangKey;
  const dict = dictionary[lang];
  const posts = await Promise.all(
    markdownCollection.ids
      .filter(id => id.endsWith(`.${lang}`))
      .map(id => markdownCollection.loadVMarkdownFileMeta(id)),
  );
  const postsByCreated = posts
    .toSorted(compareMarkdownDocument('created', 'desc', lang))
    .slice(0, 3);
  const postsByUpdated = posts
    .toSorted(compareMarkdownDocument('updated', 'desc', lang))
    .slice(0, 3);

  return (
    <main>
      <PageMetadata />
      <section className={styles.hero}>
        <header>
          <span>LUMIR'S DEV JOURNAL</span>
          <span>{joinWithMiddleDot(owner.city, owner.country).toUpperCase()}</span>
        </header>

        <div>
          <p>CODE, OPEN SOURCE &amp; THE PEOPLE BEHIND IT</p>
          <h1>
            {dict.hero.title.map(line => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <div>
            <p>{dict.hero.description}</p>
            <span>{dict.hero.tagline}</span>
          </div>
        </div>

        <footer>
          <span>{joinWithMiddleDot('EDITION', currentYear)}</span>
          <span>VOL. {romanMonth}</span>
        </footer>
      </section>

      <Section
        id="created"
        className={styles.posts}
        position={1}
        eyebrow="FROM THE DESK"
        {...dict.posts.created}
      >
        {postsByCreated.map(post => (
          <PostCard key={post.id} vMarkdownFileMeta={post} />
        ))}
      </Section>

      <Section
        id="updated"
        className={styles.posts}
        position={2}
        eyebrow="FROM THE ARCHIVE"
        {...dict.posts.updated}
      >
        {postsByUpdated.map(post => (
          <PostCard key={post.id} vMarkdownFileMeta={post} />
        ))}
      </Section>

      <Section
        id="snippets"
        className={styles.posts}
        position={3}
        eyebrow="SNIPPETS"
        {...dict.posts.snippets}
      >
        {posts.slice(0, 3).map(post => (
          <PostCard key={post.id} vMarkdownFileMeta={post} />
        ))}
      </Section>

      <Section
        id="afterword"
        className={styles.misc}
        position={4}
        eyebrow="AFTERWORD"
        title={dict.misc.title}
        description={dict.misc.description}
      >
        {miscKeys.map(miscKey => (
          <Link key={miscKey} to={`/${lang}${navMeta[miscKey].pathname}`}>
            <h3>{navMeta[miscKey].name[lang].toUpperCase()}</h3>
            <p>{dict.misc.links[miscKey]}</p>
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </Section>
    </main>
  );
}

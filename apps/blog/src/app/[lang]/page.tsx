/**
 * @fileoverview Editorial landing page for a localized route.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import Link from 'next/link';
import type { PropsWithChildren } from 'react';
import { PostCard } from '@/components/post-card';
import { author } from '@/data/author';
import type { LangKey, LangRecord } from '@/data/lang';
import { navMeta } from '@/data/nav';
import { githubRepoOwner } from '@/data/site';
import { compareMarkdownDocument } from '@/utils/compare';
import { joinWithMiddleDot } from '@/utils/join';
import createMarkdownCollection from '@/utils/markdown-collection';
import styles from './page.module.css';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

interface LandingDictionary {
  readonly hero: {
    readonly title: readonly [string, string, string];
    readonly description: string;
    readonly tagline: string;
    readonly linkLabel: string;
  };
  readonly posts: Record<
    (typeof postSections)[number]['id'],
    { readonly title: string; readonly description: string }
  >;
  readonly misc: {
    readonly title: string;
    readonly description: string;
    readonly links: Record<(typeof miscKeys)[number], string>;
  };
}

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const markdownCollection = createMarkdownCollection();
const now = new Date();
const currentYear = now.getFullYear().toString();
const monthIndex = now.getMonth();
const romanMonths = [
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
] as const;
const owner = author[githubRepoOwner];
const postSections = [
  { id: 'series', eyebrow: 'CURATED SEQUENCES' },
  { id: 'popular', eyebrow: 'MOST READ' },
  { id: 'latest', eyebrow: 'RECENT NOTES' },
] as const;
const miscKeys = ['projects', 'community', 'about'] as const;
const dictionary = {
  ko: {
    hero: {
      title: ['기술을 읽고,', '구조를 그리며,', '경험을 기록합니다.'],
      description:
        '코드가 제품이 되는 과정에서 발견한 설계, 성능, 협업의 장면을 오래 읽히는 글로 엮습니다.',
      tagline: '사유와 실험을 위한 기술 에디토리얼',
      linkLabel: '오늘의 컬렉션 보기',
    },
    posts: {
      series: {
        title: '시리즈로 읽기',
        description: '하나의 질문을 여러 각도에서 탐색한 연작입니다.',
      },
      popular: {
        title: '많이 읽은 글',
        description: '독자들이 오래 머물고 다시 찾아온 기록입니다.',
      },
      latest: {
        title: '최근에 쓴 글',
        description: '지금 고민하고 실험하는 것들을 가장 먼저 전합니다.',
      },
    },
    misc: {
      title: '그 밖의 작업들',
      description: '만들어 온 것들, 함께한 사람들, 그리고 나.',
      links: {
        projects: '작은 불편에서 시작해 직접 만들거나 함께 다듬어 온 것들입니다.',
        community: '발표와 개발자 커뮤니티를 통해 지식과 경험을 나눈 기록입니다.',
        about: '저에 대한 간단한 이야기입니다.',
      },
    },
  },
  en: {
    hero: {
      title: ['Reading technology,', 'mapping systems,', 'recording experience.'],
      description:
        'We shape the design, performance, and collaboration found where code becomes a product into writing made to last.',
      tagline: 'A technical editorial for reflection and experiment',
      linkLabel: "View today's collection",
    },
    posts: {
      series: {
        title: 'Read by series',
        description: 'Sequences that explore one question from several angles.',
      },
      popular: {
        title: 'Most-read stories',
        description: 'Notes readers stayed with and returned to.',
      },
      latest: {
        title: 'Latest writing',
        description: 'The questions and experiments currently on the desk.',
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
} as const satisfies LangRecord<LandingDictionary>;

function formatPosition(position: number) {
  return String(position).padStart(2, '0');
}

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
        <span>{formatPosition(position)}</span>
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
// Default Export
// --------------------------------------------------------------------------------

export default async function Page({ params }: PageProps<'/[lang]'>) {
  const awaitedParams = await params;
  const lang = awaitedParams.lang as LangKey;
  const { hero, posts, misc } = dictionary[lang];
  const sortedPosts = (
    await Promise.all(
      markdownCollection.ids
        .filter(id => id.endsWith(`.${lang}`))
        .map(id => markdownCollection.loadVMarkdownFileMeta(id)),
    )
  ).toSorted(compareMarkdownDocument('updated', 'desc', lang));

  return (
    <main>
      <section className={styles.hero}>
        <header>
          <span>LUMIR'S DEV JOURNAL — ISSUE {formatPosition(monthIndex + 1)}</span>
          <span>{joinWithMiddleDot(owner.city, currentYear).toUpperCase()}</span>
        </header>

        <div>
          <p>CODE, SYSTEMS &amp; THE HUMAN BETWEEN</p>
          <h1>
            {hero.title.map(line => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <div>
            <p>{hero.description}</p>
            <span>{hero.tagline}</span>
          </div>
          <a href="#series">
            {hero.linkLabel}
            <span aria-hidden="true">↘</span>
          </a>
        </div>

        <footer>
          <span>VOL. {romanMonths[monthIndex]}</span>
          <span>EDITORIAL NOTES ON SOFTWARE</span>
          <span>PAGE 001</span>
        </footer>
      </section>

      {postSections.map(({ id, eyebrow }, index) => {
        const start = index * 3;

        return (
          <Section
            key={id}
            id={id}
            className={styles.posts}
            position={index + 1}
            eyebrow={eyebrow}
            title={posts[id].title}
            description={posts[id].description}
          >
            {sortedPosts.slice(start, start + 3).map(post => (
              <PostCard key={post.id} vMarkdownFileMeta={post} />
            ))}
          </Section>
        );
      })}

      <Section
        className={styles.misc}
        position={4}
        eyebrow="AFTERWORD"
        title={misc.title}
        description={misc.description}
      >
        {miscKeys.map(miscKey => (
          <Link key={miscKey} href={`/${lang}${navMeta[miscKey].pathname}`}>
            <h3>{navMeta[miscKey].name[lang].toUpperCase()}</h3>
            <p>{misc.links[miscKey]}</p>
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </Section>
    </main>
  );
}

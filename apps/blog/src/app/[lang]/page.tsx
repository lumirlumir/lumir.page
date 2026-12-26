/**
 * @fileoverview Editorial landing page for a localized route.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import Link from 'next/link';
import { PostCard } from '@/components/post-card';
import { author } from '@/data/author';
import type { LangKey, LangRecord } from '@/data/lang';
import { navKeys, navMeta } from '@/data/nav';
import { githubRepoOwner } from '@/data/site';
import { compareMarkdownDocument } from '@/utils/compare';
import { joinWithMiddleDot } from '@/utils/join';
import createMarkdownCollection from '@/utils/markdown-collection';
import styles from './page.module.css';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

type FieldNoteKey = 'contributions' | 'projects' | 'community';

interface LandingDictionary {
  readonly hero: {
    readonly title: readonly [string, string, string];
    readonly description: string;
    readonly note: string;
    readonly callToAction: string;
  };
  readonly sections: Record<(typeof postSections)[number]['id'], SectionDictionary>;
  readonly fieldNotes: SectionDictionary & {
    readonly descriptions: Record<FieldNoteKey, string>;
  };
}

interface SectionDictionary {
  readonly title: string;
  readonly description: string;
}

interface SectionHeaderProps {
  readonly position: number;
  readonly eyebrow: string;
  readonly section: SectionDictionary;
}

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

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
const markdownCollection = createMarkdownCollection();

const postSections = [
  { id: 'series', eyebrow: 'CURATED SEQUENCES' },
  { id: 'popular', eyebrow: 'MOST READ' },
  { id: 'latest', eyebrow: 'RECENT NOTES' },
] as const;

const dictionary = {
  ko: {
    hero: {
      title: ['기술을 읽고,', '구조를 그리며,', '경험을 기록합니다.'],
      description:
        '코드가 제품이 되는 과정에서 발견한 설계, 성능, 협업의 장면을 오래 읽히는 글로 엮습니다.',
      note: '사유와 실험을 위한 기술 에디토리얼',
      callToAction: '오늘의 컬렉션 보기',
    },
    sections: {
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
    fieldNotes: {
      title: '저널 밖의 작업',
      description: '글과 코드 사이에서 이어지는 공개 작업과 작은 모임들.',
      descriptions: {
        contributions: '오픈소스에 남긴 작은 개선과 배운 점을 정리합니다.',
        projects: '문제를 관찰하고 직접 만든 도구의 제작기를 기록합니다.',
        community: '함께 읽고 쓰며 성장하는 개발자 커뮤니티의 소식입니다.',
      },
    },
  },
  en: {
    hero: {
      title: ['Reading technology,', 'mapping systems,', 'recording experience.'],
      description:
        'We shape the design, performance, and collaboration found where code becomes a product into writing made to last.',
      note: 'A technical editorial for reflection and experiment',
      callToAction: "View today's collection",
    },
    sections: {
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
    fieldNotes: {
      title: 'Work beyond the journal',
      description: 'Open work and small gatherings continuing between prose and code.',
      descriptions: {
        contributions: 'Small open-source improvements and the lessons they left behind.',
        projects: 'Build logs for tools made by observing a problem first.',
        community:
          'News from a developer community growing by reading and writing together.',
      },
    },
  },
} as const satisfies LangRecord<LandingDictionary>;

function formatPosition(position: number) {
  return String(position).padStart(2, '0');
}

function SectionHeader({ position, eyebrow, section }: SectionHeaderProps) {
  return (
    <header>
      <span>{formatPosition(position)}</span>
      <div>
        <p>{eyebrow}</p>
        <h2>{section.title}</h2>
      </div>
      <p>{section.description}</p>
    </header>
  );
}

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default async function Page({ params }: PageProps<'/[lang]'>) {
  const awaitedParams = await params;
  const lang = awaitedParams.lang as LangKey;
  const dict = dictionary[lang];
  const vMarkdownFileMetas = await Promise.all(
    markdownCollection.ids
      .filter(id => id.endsWith(`.${lang}`))
      .map(id => markdownCollection.loadVMarkdownFileMeta(id)),
  );
  const posts = vMarkdownFileMetas.toSorted(
    compareMarkdownDocument('updated', 'desc', lang),
  );

  return (
    <main>
      <section className={styles.hero}>
        <header>
          <p>LUMIR'S DEV JOURNAL — ISSUE {formatPosition(monthIndex + 1)}</p>
          <span>{joinWithMiddleDot(owner.city, currentYear).toUpperCase()}</span>
        </header>

        <div>
          <p>CODE, SYSTEMS &amp; THE HUMAN BETWEEN</p>
          <h1>
            {dict.hero.title.map(line => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <div>
            <p>{dict.hero.description}</p>
            <span>{dict.hero.note}</span>
          </div>
          <a href="#series">
            {dict.hero.callToAction}
            <span aria-hidden="true">↘</span>
          </a>
        </div>

        <footer>
          <span>VOL. {romanMonths[monthIndex]}</span>
          <span>EDITORIAL NOTES ON SOFTWARE</span>
          <span>PAGE 001</span>
        </footer>
      </section>

      {postSections.map(({ id, eyebrow }, sectionIndex) => {
        const start = sectionIndex * 3;
        const sectionPosts = posts.slice(start, start + 3);

        return (
          <section key={id} className={styles.posts} id={id}>
            <SectionHeader
              position={sectionIndex + 1}
              eyebrow={eyebrow}
              section={dict.sections[id]}
            />
            <div>
              {sectionPosts.map(post => (
                <PostCard key={post.id} vMarkdownFileMeta={post} />
              ))}
            </div>
          </section>
        );
      })}

      <section className={styles.notes}>
        <SectionHeader
          position={postSections.length + 1}
          eyebrow={`FIELD NOTES / ${currentYear}`}
          section={dict.fieldNotes}
        />
        <div>
          {navKeys
            .filter((key): key is FieldNoteKey => key in dict.fieldNotes.descriptions)
            .map((key, index) => {
              const { name, pathname } = navMeta[key];

              return (
                <Link href={`/${lang}${pathname}`} key={key}>
                  <span>{formatPosition(index + 1)}</span>
                  <h3>{name.en.toUpperCase()}</h3>
                  <p>{dict.fieldNotes.descriptions[key]}</p>
                  <span aria-hidden="true">↗</span>
                </Link>
              );
            })}
        </div>
      </section>
    </main>
  );
}

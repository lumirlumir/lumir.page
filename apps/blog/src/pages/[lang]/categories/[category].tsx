/**
 * @fileoverview Localized category archive.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { PageProps } from 'waku/router';
import { PageHeader } from '@/components/page-header';
import { PageMetadata } from '@/components/page-metadata';
import { PostCard } from '@/components/post-card';
import { PostList } from '@/components/post-list';
import { Sidebar } from '@/components/sidebar';
import { Sort } from '@/components/sort';
import { WithSidebar } from '@/components/with-sidebar';
import { categoryMeta, type CategoryKey } from '@/data/category';
import { frontmatterMeta } from '@/data/frontmatter';
import { langKeys, type LangKey, type LangRecord } from '@/data/lang';
import { sortMenuMeta } from '@/data/sort';
import createMarkdownCollection from '@/utils/markdown-collection';
import { markdownToTextSync } from '@/utils/markdown-to-text';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const markdownCollection = createMarkdownCollection();

const dictionary = {
  ko: {
    archive: '주제별 글 모음',
    topic: '주제',
    title: '주제별 기록',
    description: '코드를 쓰며 무엇을 시도했고, 그 과정에서 무엇을 배웠는지 기록했습니다.',
    entries: '개의 글',
    readtime: '모두 읽는 시간',
    minutes: (minutes: number) => `${minutes}분`,
    first: '처음',
    last: '최근',
  },
  en: {
    archive: 'TOPIC ARCHIVE',
    topic: 'TOPIC',
    title: 'Notes by subject',
    description: 'What I tried in code and what I learned.',
    entries: 'ENTRIES',
    readtime: 'TOTAL READING TIME',
    minutes: (minutes: number) => `${minutes} min`,
    first: 'FIRST',
    last: 'LAST',
  },
} as const satisfies LangRecord<
  Record<
    | 'archive'
    | 'topic'
    | 'title'
    | 'description'
    | 'entries'
    | 'readtime'
    | 'first'
    | 'last',
    string
  > & {
    minutes: (minutes: number) => string;
  }
>;

// --------------------------------------------------------------------------------
// Named Export
// --------------------------------------------------------------------------------

export function getConfig() {
  const categories = markdownCollection.nonEmptyCategoryKeys;

  return {
    render: 'static',
    staticPaths: langKeys.flatMap(lang =>
      categories[lang].map(category => [lang, category] as const),
    ),
  } as const;
}

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default function Page({ params }: PageProps<'/[lang]/categories/[category]'>) {
  const category = params.category as CategoryKey;
  const lang = params.lang as LangKey;

  const vMarkdownFileMetas = markdownCollection.byLangCategory[lang][category];
  const categories = markdownCollection.nonEmptyCategoryKeys[lang];
  const categoryName = categoryMeta[category].name;

  // Only non-empty categories are generated. `YYYY-MM-DD` dates sort chronologically.
  let { created, updated } = vMarkdownFileMetas[0].data;
  let totalReadtime = 0;

  for (const { data, readtime } of vMarkdownFileMetas) {
    if (data.created < created) created = data.created;
    if (data.updated > updated) updated = data.updated;
    totalReadtime += readtime;
  }

  return (
    <WithSidebar
      lang={lang}
      activeCategories={[category]}
      nav={
        <Sidebar
          side="right"
          title={sortMenuMeta.name[lang]}
          icon={sortMenuMeta.icons}
          lang={lang}
        >
          <Sort lang={lang} />
        </Sidebar>
      }
    >
      <PageMetadata title={categoryName[lang]} />
      <article>
        <PageHeader
          rail={[
            dictionary[lang].archive,
            `${String(vMarkdownFileMetas.length).padStart(2, '0')} ${dictionary[lang].entries}`,
          ]}
          kicker={`${dictionary[lang].topic} ${String(categories.indexOf(category) + 1).padStart(2, '0')} / ${String(categories.length).padStart(2, '0')}`}
          titlePrefix={dictionary[lang].title}
          title={categoryName[lang]}
          description={dictionary[lang].description}
          metadata={[
            {
              label: dictionary[lang].readtime,
              value: dictionary[lang].minutes(totalReadtime),
            },
            {
              label:
                `${dictionary[lang].first} ${frontmatterMeta.created.name[lang]}`.toUpperCase(),
              value: created,
            },
            {
              label:
                `${dictionary[lang].last} ${frontmatterMeta.updated.name[lang]}`.toUpperCase(),
              value: updated,
            },
          ]}
        />

        <section aria-label={categoryName[lang]}>
          <PostList
            items={vMarkdownFileMetas.map(vMarkdownFileMeta => ({
              vMarkdownFileMeta: {
                ...vMarkdownFileMeta,
                data: {
                  ...vMarkdownFileMeta.data,
                  // Keep markdown parsing on the server. Convert the title to plain text here so
                  // sorting uses the rendered text without pulling markdown utilities into the client.
                  title: markdownToTextSync(vMarkdownFileMeta.data.title),
                },
              },
              postCard: <PostCard vMarkdownFileMeta={vMarkdownFileMeta} />,
            }))}
            lang={lang}
          />
        </section>
      </article>
    </WithSidebar>
  );
}

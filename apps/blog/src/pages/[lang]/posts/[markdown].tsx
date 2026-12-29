/**
 * @fileoverview Localized Markdown article.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { PageProps } from 'waku/router';
import { FaBookOpen } from '@lumir/react-kit/svgs';
import { Giscus } from '@/components/giscus';
import { PageHeader } from '@/components/page-header';
import { PageMetadata } from '@/components/page-metadata';
import { PostCategories } from '@/components/post-categories';
import { Sidebar } from '@/components/sidebar';
import { Toc } from '@/components/toc';
import { WithSidebar } from '@/components/with-sidebar';
import { author } from '@/data/author';
import { frontmatterMeta } from '@/data/frontmatter';
import type { LangKey, LangRecord } from '@/data/lang';
import { joinWithMiddleDot } from '@/utils/join';
import createMarkdownCollection from '@/utils/markdown-collection';
import { markdownToHtmlLite } from '@/utils/markdown-to-html-lite';
import { markdownToText } from '@/utils/markdown-to-text';
import styles from './page.module.css';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const markdownCollection = createMarkdownCollection();

const dictionary = {
  ko: {
    toc: '목차',
    entry: (year: string, position: number) =>
      joinWithMiddleDot(`${year}년`, `${position}번째 글`),
    readtime: '읽는 시간',
    minutes: (minutes: number) => `${minutes}분`,
    plate: '표지 회화',
  },
  en: {
    toc: 'Table of contents',
    entry: (year: string, position: number) =>
      joinWithMiddleDot(year, `ENTRY ${position}`),
    readtime: 'READING TIME',
    minutes: (minutes: number) => `${minutes} min`,
    plate: 'COVER ART',
  },
} as const satisfies LangRecord<{
  toc: string;
  entry: (year: string, position: number) => string;
  readtime: string;
  minutes: (minutes: number) => string;
  plate: string;
}>;

// --------------------------------------------------------------------------------
// Named Export
// --------------------------------------------------------------------------------

export async function getConfig() {
  const posts = await Promise.all(
    markdownCollection.ids.map(id => markdownCollection.loadVMarkdownFileMeta(id)),
  );

  return {
    render: 'static',
    staticPaths: posts.map(({ lang, slug }) => [lang, slug] as const),
  } as const;
}

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default async function Page({ params }: PageProps<'/[lang]/posts/[markdown]'>) {
  const lang = params.lang as LangKey;
  const id = `${params.markdown}.${lang}` as const;
  // Waku imports this route for getConfig() even when rendering the home page.
  const [{ content, data, readtime, slug }, { markdownToHtml }] = await Promise.all([
    markdownCollection.loadVMarkdownFile(id),
    import('@/utils/markdown-to-html'),
  ]);
  const [title, description, metaTitle, metaDescription, { headings }, posts] =
    await Promise.all([
      markdownToHtmlLite(data.title),
      markdownToHtmlLite(data.description),
      markdownToText(data.title),
      markdownToText(data.description),
      markdownCollection.loadVMarkdownFileMetaWithHeadings(id),
      Promise.all(
        markdownCollection.ids
          .filter(postId => postId.endsWith(`.${lang}`))
          .map(postId => markdownCollection.loadVMarkdownFileMeta(postId)),
      ),
    ]);
  const authors = data.authors.map(authorId => author[authorId].name);
  const year = data.created.slice(0, 4);
  const position =
    posts.filter(
      post =>
        post.data.created.startsWith(year) &&
        (post.data.created < data.created ||
          (post.data.created === data.created && post.slug < slug)),
    ).length + 1;

  return (
    <WithSidebar
      lang={lang}
      activeCategories={data.categories}
      nav={
        <Sidebar
          side="right"
          title={dictionary[lang].toc}
          icon={<FaBookOpen />}
          lang={lang}
        >
          <Toc label={dictionary[lang].toc} headings={headings} />
        </Sidebar>
      }
    >
      <PageMetadata title={metaTitle} description={metaDescription} />
      <article>
        <PageHeader
          rail={[
            dictionary[lang].entry(year, position),
            joinWithMiddleDot(
              frontmatterMeta.authors.name[lang].toUpperCase(),
              ...authors,
            ),
          ]}
          kicker={<PostCategories categories={data.categories} lang={lang} linked />}
          title={title}
          titleId={slug}
          description={description}
          metadata={[
            {
              label: dictionary[lang].readtime,
              value: dictionary[lang].minutes(readtime),
            },
            {
              label: frontmatterMeta.created.name[lang].toUpperCase(),
              value: data.created,
            },
            {
              label: frontmatterMeta.updated.name[lang].toUpperCase(),
              value: data.updated,
            },
          ]}
        />

        <figure className={styles.lead}>
          <img src="/images/placeholder.webp" width={1536} height={864} alt="" />
          <figcaption>
            <span>{dictionary[lang].plate}</span>
            <span>
              {joinWithMiddleDot(
                author.lumirlumir.name.toUpperCase(),
                author.lumirlumir.bio,
              )}
            </span>
          </figcaption>
        </figure>

        <div className={styles.prose}>
          <div
            className="markdown"
            // eslint-disable-next-line react-x/dom-no-dangerously-set-innerhtml -- Safe because the content comes from the local file and is controlled.
            dangerouslySetInnerHTML={{
              __html: await markdownToHtml(content, {
                lang,
                references: data.references,
              }),
            }}
          />
        </div>
        <section className={styles.section}>
          <Giscus lang={lang} />
        </section>
      </article>
    </WithSidebar>
  );
}

/**
 * @fileoverview Page.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/page-header';
import { author } from '@/data/author';
import { categoryMeta } from '@/data/category';
import { frontmatterMeta } from '@/data/frontmatter';
import type { LangKey, LangRecord } from '@/data/lang';
import { joinWithMiddleDot } from '@/utils/join';
import createMarkdownCollection from '@/utils/markdown-collection';
import { markdownToHtml, markdownToHtmlLite } from '@/utils/markdown-to-html';
import { markdownToText } from '@/utils/markdown-to-text';
import styles from './page.module.css';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const markdownCollection = createMarkdownCollection();

const dictionary = {
  ko: {
    entry: (year: string, position: number) =>
      joinWithMiddleDot(`${year}년`, `${position}번째 글`),
    readtime: '읽는 시간',
    minutes: (minutes: number) => `${minutes}분`,
    plate: '표지 회화',
  },
  en: {
    entry: (year: string, position: number) =>
      joinWithMiddleDot(year, `ENTRY ${position}`),
    readtime: 'READING TIME',
    minutes: (minutes: number) => `${minutes} min`,
    plate: 'COVER ART',
  },
} as const satisfies LangRecord<{
  entry: (year: string, position: number) => string;
  readtime: string;
  minutes: (minutes: number) => string;
  plate: string;
}>;

// --------------------------------------------------------------------------------
// Named Export
// --------------------------------------------------------------------------------

/**
 * Control what happens when a dynamic segment is visited that was not generated with `generateStaticParams`.
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams
 */
export const dynamicParams = false;

/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-static-params
 */
export async function generateStaticParams(): Promise<
  Awaited<PageProps<'/[lang]/posts/[markdown]'>['params']>[]
> {
  const vMarkdownFileMetas = await Promise.all(
    markdownCollection.ids.map(id => markdownCollection.loadVMarkdownFileMeta(id)),
  );

  return vMarkdownFileMetas.map(({ slug, lang }) => ({
    lang,
    markdown: slug,
  }));
}

/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 */
export async function generateMetadata({
  params,
}: PageProps<'/[lang]/posts/[markdown]'>): Promise<Metadata> {
  const awaitedParams = await params;
  const lang = awaitedParams.lang as LangKey;
  const markdown = awaitedParams.markdown satisfies string;
  const id = `${markdown}.${lang}` as const;
  const {
    data: { title, description },
  } = await markdownCollection.loadVMarkdownFileMeta(id);

  return {
    title: await markdownToText(title),
    description: await markdownToText(description),
  };
}

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default async function Page({ params }: PageProps<'/[lang]/posts/[markdown]'>) {
  const awaitedParams = await params;
  const lang = awaitedParams.lang as LangKey;
  const markdown = awaitedParams.markdown satisfies string;
  const id = `${markdown}.${lang}` as const;
  const { content, data, readtime, slug } =
    await markdownCollection.loadVMarkdownFile(id);
  const [title, description, posts] = await Promise.all([
    markdownToHtmlLite(data.title),
    markdownToHtmlLite(data.description),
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
    <>
      <PageHeader
        rail={[
          dictionary[lang].entry(year, position),
          joinWithMiddleDot(frontmatterMeta.authors.name[lang].toUpperCase(), ...authors),
        ]}
        kicker={data.categories.map((category, index) => (
          <span key={category} className={styles.category}>
            <span aria-hidden="true">
              {index === 0 ? frontmatterMeta.categories.icons : joinWithMiddleDot('', '')}
            </span>
            <Link href={`/${lang}/categories/${category}`}>
              {categoryMeta[category].name[lang]}
            </Link>
          </span>
        ))}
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
            __html: await markdownToHtml(content, { lang, references: data.references }),
          }}
        />
      </div>
    </>
  );
}

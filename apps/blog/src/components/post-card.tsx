/**
 * @fileoverview post-card.
 */

// --------------------------------------------------------------------------------
// Environment
// --------------------------------------------------------------------------------

import 'server-only';

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { Link } from 'waku';
import { cn } from '@lumir/utils';
import { PostCategories } from '@/components/post-categories';
import { author } from '@/data/author';
import { frontmatterDateKeys, frontmatterMeta } from '@/data/frontmatter';
import type { LangRecord } from '@/data/lang';
import type { VMarkdownFileMeta } from '@/data/v-markdown';
import { joinWithMiddleDot } from '@/utils/join';
import { markdownToHtmlLite } from '@/utils/markdown-to-html-lite';
import styles from './post-card.module.css';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const dictionary = {
  ko: {
    readtime: (minutes: number) => `읽는 시간 ${minutes}분`,
  },
  en: {
    readtime: (minutes: number) => `${minutes} min read`,
  },
} as const satisfies LangRecord<{ readtime: (minutes: number) => string }>;

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export async function PostCard({
  vMarkdownFileMeta: { lang, url, readtime, data },
}: {
  readonly vMarkdownFileMeta: VMarkdownFileMeta;
}) {
  const [title, description] = await Promise.all([
    markdownToHtmlLite(data.title),
    markdownToHtmlLite(data.description),
  ]);
  const authors = data.authors.map(authorId => author[authorId].name);

  return (
    <Link className={cn(styles['post-card'], 'custom-hover-effect')} to={url}>
      <span>
        <img src="/images/placeholder.webp" width={1536} height={864} alt="" />
        <span>{dictionary[lang].readtime(readtime)}</span>
      </span>

      <div>
        <PostCategories categories={data.categories} lang={lang} />
        <div
          className="markdown"
          role="heading"
          aria-level={3}
          // eslint-disable-next-line react-x/dom-no-dangerously-set-innerhtml -- The title comes from trusted local post frontmatter.
          dangerouslySetInnerHTML={{ __html: title }}
        />
        <div
          className="markdown"
          // eslint-disable-next-line react-x/dom-no-dangerously-set-innerhtml -- The description comes from trusted local post frontmatter.
          dangerouslySetInnerHTML={{ __html: description }}
        />
        <footer>
          {joinWithMiddleDot(...authors)}
          <dl>
            {frontmatterDateKeys.map(dateKey => {
              const { name, icons } = frontmatterMeta[dateKey];

              return (
                <div key={dateKey}>
                  <dt aria-label={name[lang]}>
                    <span aria-hidden="true">{icons}</span>
                  </dt>
                  <dd>
                    <time dateTime={data[dateKey]}>{data[dateKey]}</time>
                  </dd>
                </div>
              );
            })}
          </dl>
        </footer>
      </div>
    </Link>
  );
}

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

import Link from 'next/link';
import { author } from '@/data/author';
import { categoryMeta } from '@/data/category';
import type { VMarkdownFileMeta } from '@/data/v-markdown';
import { markdownToTextSync } from '@/utils/markdown-to-text';
import styles from './post-card.module.css';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

interface PostCardProps {
  readonly marker?: string;
  readonly horizontal?: boolean;
  readonly vMarkdownFileMeta: VMarkdownFileMeta;
}

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function PostCard({ marker, horizontal, vMarkdownFileMeta }: PostCardProps) {
  const { lang, url, data } = vMarkdownFileMeta;
  const [category] = data.categories;

  return (
    <Link className={styles.card} href={url} data-horizontal={horizontal}>
      <img src="/images/placeholder.webp" width={1536} height={1024} alt="" />
      {marker && <span aria-hidden="true">{marker}</span>}

      <div>
        <span>{category ? categoryMeta[category].name[lang] : 'Journal'}</span>
        <h3>{markdownToTextSync(data.title)}</h3>
        <p>{markdownToTextSync(data.description)}</p>
        <footer>
          {author.lumirlumir.name}
          <time dateTime={data.updated}>{data.updated}</time>
        </footer>
      </div>
    </Link>
  );
}

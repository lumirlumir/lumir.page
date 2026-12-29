/**
 * @fileoverview post-list.
 */

// --------------------------------------------------------------------------------
// Directive
// --------------------------------------------------------------------------------

'use client';

// --------------------------------------------------------------------------------
// Environment
// --------------------------------------------------------------------------------

import 'client-only';

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { Fragment, type ReactNode } from 'react';
import { useSort } from '@/components/sort';
import type { PropsWithLang } from '@/data/lang';
import type { VMarkdownFileMeta } from '@/data/v-markdown';
import { compareMarkdownDocument } from '@/utils/compare';
import styles from './post-list.module.css';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

/**
 * Props for the `PostList` component.
 */
type PostListProps = PropsWithLang<{
  /**
   * The list of items to be displayed in the post list.
   */
  readonly items: readonly {
    /**
     * `VMarkdownFileMeta` object.
     */
    readonly vMarkdownFileMeta: VMarkdownFileMeta;

    /**
     * The `PostCard` component to be rendered for each item in the list.
     */
    readonly postCard: ReactNode;
  }[];
}>;

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function PostList({ items, lang }: PostListProps) {
  const { selectedField, selectedSort } = useSort();
  const compare = compareMarkdownDocument(selectedField, selectedSort, lang);

  return (
    <div className={styles['post-list']}>
      {items
        .toSorted((a, b) => compare(a.vMarkdownFileMeta, b.vMarkdownFileMeta))
        .map(({ vMarkdownFileMeta, postCard }) => (
          <Fragment key={vMarkdownFileMeta.id}>{postCard}</Fragment>
        ))}
    </div>
  );
}

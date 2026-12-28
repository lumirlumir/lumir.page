/**
 * @fileoverview post-categories.
 */

// --------------------------------------------------------------------------------
// Environment
// --------------------------------------------------------------------------------

import 'server-only';

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import Link from 'next/link';
import { Fragment } from 'react';
import { categoryMeta, type CategoryKey } from '@/data/category';
import { frontmatterMeta } from '@/data/frontmatter';
import type { LangKey } from '@/data/lang';
import { joinWithMiddleDot } from '@/utils/join';
import styles from './post-categories.module.css';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

interface PostCategoriesProps {
  readonly categories: readonly CategoryKey[];
  readonly lang: LangKey;
  readonly linked?: boolean;
}

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function PostCategories({
  categories,
  lang,
  linked = false,
}: PostCategoriesProps) {
  return (
    <span className={styles['post-categories']}>
      <span aria-hidden="true">{frontmatterMeta.categories.icons}</span>
      {categories.map((category, index) => {
        const name = categoryMeta[category].name[lang];

        return (
          <Fragment key={category}>
            {index > 0 && joinWithMiddleDot('', '')}
            {linked ? <Link href={`/${lang}/categories/${category}`}>{name}</Link> : name}
          </Fragment>
        );
      })}
    </span>
  );
}

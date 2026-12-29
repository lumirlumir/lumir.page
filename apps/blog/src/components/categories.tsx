/**
 * @fileoverview Category links and post counts for the sidebar.
 */

// --------------------------------------------------------------------------------
// Environment
// --------------------------------------------------------------------------------

import 'server-only';

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { CategoryLink } from '@/components/category-link';
import { categoryMeta, type CategoryKey } from '@/data/category';
import type { PropsWithLang } from '@/data/lang';
import createMarkdownCollection from '@/utils/markdown-collection';
import styles from './categories.module.css';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const markdownCollection = createMarkdownCollection();

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function Categories({
  activeCategories,
  lang,
}: PropsWithLang<{
  readonly activeCategories?: readonly CategoryKey[];
}>) {
  return (
    <ul className={styles.categories}>
      {markdownCollection.nonEmptyCategoryKeys[lang].map(categoryKey => {
        const { name, icons } = categoryMeta[categoryKey];
        const count = markdownCollection.byLangCategory[lang][categoryKey].length;

        return (
          <li key={categoryKey} data-active={activeCategories?.includes(categoryKey)}>
            <CategoryLink
              className="custom-hover-effect"
              href={`/${lang}/categories/${categoryKey}`}
            >
              {icons}
              {name[lang]}
              <span>{String(count).padStart(2, '0')}</span>
            </CategoryLink>
          </li>
        );
      })}
    </ul>
  );
}

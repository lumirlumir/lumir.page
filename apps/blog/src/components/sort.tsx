/**
 * @fileoverview sort.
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

import { useDeferredValue } from 'react';
import { useRouter } from 'waku';
import {
  sortableFrontmatterKeyDefault,
  sortableFrontmatterKeys,
  frontmatterMeta,
  type SortableFrontmatterKey,
} from '@/data/frontmatter';
import type { LangRecord, PropsWithLang } from '@/data/lang';
import { sortKeyDefault, sortKeys, sortMeta, type SortKey } from '@/data/sort';
import styles from './sort.module.css';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const dictionary = {
  ko: {
    sortBy: '정렬 기준',
    sortDirection: '정렬 방향',
  },
  en: {
    sortBy: 'Sort by',
    sortDirection: 'Sort direction',
  },
} as const satisfies LangRecord<{ sortBy: string; sortDirection: string }>;

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function useSort() {
  const router = useRouter();
  // Static HTML has no query. Hydrate its default order before applying the URL.
  const searchParams = new URLSearchParams(useDeferredValue(router.query, ''));
  const fieldParam = searchParams.get('field');
  const sortParam = searchParams.get('sort');
  const selectedField =
    sortableFrontmatterKeys.find(key => key === fieldParam) ??
    sortableFrontmatterKeyDefault;
  const selectedSort = sortKeys.find(key => key === sortParam) ?? sortKeyDefault;

  function updateSort(field: SortableFrontmatterKey, sort: SortKey) {
    const params = new URLSearchParams(searchParams);

    params.set('field', field);
    params.set('sort', sort);

    return router.replace(`?${params}`);
  }

  return { selectedField, selectedSort, updateSort };
}

export function Sort({ lang }: PropsWithLang) {
  const { selectedField, selectedSort, updateSort } = useSort();

  return (
    <div className={styles.sort}>
      <ul aria-label={dictionary[lang].sortBy}>
        {sortableFrontmatterKeys.map(field => (
          <li key={field} data-active={field === selectedField}>
            <button
              className="custom-hover-effect"
              type="button"
              aria-pressed={field === selectedField}
              onClick={() => updateSort(field, selectedSort)}
            >
              <span aria-hidden="true">{frontmatterMeta[field].icons}</span>
              {frontmatterMeta[field].name[lang].toUpperCase()}
            </button>
          </li>
        ))}
      </ul>
      <hr />
      <ul aria-label={dictionary[lang].sortDirection}>
        {sortKeys.map(sort => (
          <li key={sort} data-active={sort === selectedSort}>
            <button
              className="custom-hover-effect"
              type="button"
              aria-pressed={sort === selectedSort}
              onClick={() => updateSort(selectedField, sort)}
            >
              <span aria-hidden="true">{sortMeta[sort].icons}</span>
              {sortMeta[sort].name[lang].toUpperCase()}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

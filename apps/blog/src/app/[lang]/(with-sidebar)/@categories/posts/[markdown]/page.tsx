/**
 * @fileoverview Highlight all categories of the current post.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { Categories } from '@/components/categories';
import type { LangKey } from '@/data/lang';
import createMarkdownCollection from '@/utils/markdown-collection';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const markdownCollection = createMarkdownCollection();

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default async function Page({ params }: PageProps<'/[lang]/posts/[markdown]'>) {
  const awaitedParams = await params;
  const lang = awaitedParams.lang as LangKey;
  const { data } = await markdownCollection.loadVMarkdownFileMeta(
    `${awaitedParams.markdown}.${lang}`,
  );

  return <Categories lang={lang} activeCategories={data.categories} />;
}

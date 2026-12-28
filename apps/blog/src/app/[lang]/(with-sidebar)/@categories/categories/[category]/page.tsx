/**
 * @fileoverview Highlight the current category.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { Categories } from '@/components/categories';
import type { CategoryKey } from '@/data/category';
import type { LangKey } from '@/data/lang';

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default async function Page({
  params,
}: PageProps<'/[lang]/categories/[category]'>) {
  const awaitedParams = await params;
  const category = awaitedParams.category as CategoryKey;
  const lang = awaitedParams.lang as LangKey;

  return <Categories lang={lang} activeCategories={[category]} />;
}

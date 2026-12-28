/**
 * @fileoverview Show all categories without a selection on the posts index.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { Categories } from '@/components/categories';
import type { LangKey } from '@/data/lang';

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default async function Page({ params }: PageProps<'/[lang]/posts'>) {
  const awaitedParams = await params;
  const lang = awaitedParams.lang as LangKey;

  return <Categories lang={lang} />;
}

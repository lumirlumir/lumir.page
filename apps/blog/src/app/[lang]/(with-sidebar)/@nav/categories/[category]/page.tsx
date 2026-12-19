/**
 * @fileoverview Navigation content for category routes.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { Sidebar } from '@/components/sidebar';
import { Sort } from '@/components/sort';
import type { LangKey } from '@/data/lang';
import { sortMenuMeta } from '@/data/sort';

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default async function Page({
  params,
}: PageProps<'/[lang]/categories/[category]'>) {
  const awaitedParams = await params;
  const lang = awaitedParams.lang as LangKey;

  return (
    <Sidebar
      side="right"
      title={sortMenuMeta.name[lang]}
      icon={sortMenuMeta.icons}
      lang={lang}
    >
      <Sort lang={lang} />
    </Sidebar>
  );
}

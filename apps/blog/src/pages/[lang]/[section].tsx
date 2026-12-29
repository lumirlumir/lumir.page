/**
 * @fileoverview Navigation pages awaiting content.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { PageProps } from 'waku/router';
import { ComingSoon } from '@/components/coming-soon';
import { PageMetadata } from '@/components/page-metadata';
import { WithSidebar } from '@/components/with-sidebar';
import { langKeys, type LangKey } from '@/data/lang';
import { navKeys } from '@/data/nav';

// --------------------------------------------------------------------------------
// Named Export
// --------------------------------------------------------------------------------

export function getConfig() {
  const sections = navKeys.filter(key => key !== 'home');

  return {
    render: 'static',
    staticPaths: langKeys.flatMap(lang =>
      sections.map(section => [lang, section] as const),
    ),
  } as const;
}

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default function Page({ params }: PageProps<'/[lang]/[section]'>) {
  const lang = params.lang as LangKey;
  const content = (
    <>
      <PageMetadata />
      <ComingSoon lang={lang} />
    </>
  );

  return params.section === 'posts' ? (
    <WithSidebar lang={lang}>{content}</WithSidebar>
  ) : (
    <main>{content}</main>
  );
}

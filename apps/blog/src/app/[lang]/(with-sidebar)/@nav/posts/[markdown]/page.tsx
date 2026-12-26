/**
 * @fileoverview Table of contents for the current post.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { FaBookOpen } from '@lumir/react-kit/svgs';
import { Sidebar } from '@/components/sidebar';
import { Toc } from '@/components/toc';
import type { LangKey, LangRecord } from '@/data/lang';
import createMarkdownCollection from '@/utils/markdown-collection';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const markdownCollection = createMarkdownCollection();
const dictionary = {
  ko: {
    title: '목차',
  },
  en: {
    title: 'Table of contents',
  },
} as const satisfies LangRecord<{ title: string }>;

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default async function Page({ params }: PageProps<'/[lang]/posts/[markdown]'>) {
  const awaitedParams = await params;
  const lang = awaitedParams.lang as LangKey;
  const { title } = dictionary[lang];
  const { headings } = await markdownCollection.loadVMarkdownFileMetaWithHeadings(
    `${awaitedParams.markdown}.${lang}`,
  );

  return (
    <Sidebar side="right" title={title} icon={<FaBookOpen />} lang={lang}>
      <Toc label={title} headings={headings} />
    </Sidebar>
  );
}

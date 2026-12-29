/**
 * @fileoverview Static search documents for each language.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { ApiContext } from 'waku/router';
import { langKeys } from '@/data/lang';
import createMarkdownCollection from '@/utils/markdown-collection';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const markdownCollection = createMarkdownCollection();

// --------------------------------------------------------------------------------
// Config Export
// --------------------------------------------------------------------------------

export function getConfig() {
  return {
    render: 'static',
    staticPaths: langKeys,
  } as const;
}

// --------------------------------------------------------------------------------
// Named Export
// --------------------------------------------------------------------------------

export async function GET(
  _request: Request,
  { params }: ApiContext<'/[lang]/search.json'>,
) {
  return Response.json(
    await Promise.all(
      markdownCollection.ids
        .filter(id => id.endsWith(`.${params.lang}`))
        .map(id => markdownCollection.loadVMarkdownFileMetaWithHeadings(id)),
    ),
  );
}

/**
 * @fileoverview Redirect the static root page to the default language.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { langDefault } from '@/data/lang';
import { navMeta } from '@/data/nav';

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default function Page() {
  const href = `/${langDefault}${navMeta.home.pathname}`;

  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${href}`} />
      <a href={href}>{navMeta.home.name[langDefault]}</a>
    </>
  );
}

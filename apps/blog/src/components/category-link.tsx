/**
 * @fileoverview Sidebar category link that preserves the current post sort.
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

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, type PropsWithChildren } from 'react';
import type { CategoryKey } from '@/data/category';
import type { LangKey } from '@/data/lang';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

interface CategoryLinkProps extends PropsWithChildren {
  readonly className: string;
  readonly href: `/${LangKey}/categories/${CategoryKey}`;
}

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

function CategoryLinkSearchParams({ href, ...props }: CategoryLinkProps) {
  const searchParams = useSearchParams();
  const field = searchParams.get('field');
  const sort = searchParams.get('sort');
  const query = { ...(field && { field }), ...(sort && { sort }) };

  return <Link {...props} href={{ pathname: href, query }} />;
}

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function CategoryLink(props: CategoryLinkProps) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <CategoryLinkSearchParams {...props} />
    </Suspense>
  );
}

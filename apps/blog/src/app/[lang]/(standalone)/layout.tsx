/**
 * @fileoverview Single-column layout for standalone pages.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import type { PropsWithChildren } from 'react';

// --------------------------------------------------------------------------------
// Default Export
// --------------------------------------------------------------------------------

export default function Layout({ children }: PropsWithChildren) {
  return (
    <main>
      <article>{children}</article>
    </main>
  );
}

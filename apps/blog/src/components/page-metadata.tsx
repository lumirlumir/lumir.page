/**
 * @fileoverview Document metadata shared by localized pages.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { author } from '@/data/author';

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function PageMetadata({
  title,
  description = author.lumirlumir.bio,
}: {
  readonly title?: string;
  readonly description?: string;
}) {
  const { name } = author.lumirlumir;

  return (
    <>
      <title>{title ? `${title} | ${name}` : name}</title>
      <meta name="description" content={description} />
    </>
  );
}

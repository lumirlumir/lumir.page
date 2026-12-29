/**
 * @fileoverview Converts Markdown post titles and descriptions to HTML.
 */

// --------------------------------------------------------------------------------
// Environment
// --------------------------------------------------------------------------------

import 'server-only';

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import { unified } from 'unified';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const processor = unified()
  .use(remarkParse)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeStringify, { allowDangerousHtml: true });

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

/**
 * Renders trusted Markdown for post cards and headers.
 * @param markdown The title or description to convert.
 * @example
 * ```ts
 * import { markdownToHtmlLite } from '@/utils/markdown-to-html-lite';
 *
 * const html = await markdownToHtmlLite('Foo **Bar**');
 * // <p>Foo <strong>Bar</strong></p>
 * ```
 */
export async function markdownToHtmlLite(markdown: string): Promise<string> {
  return String(await processor.process(markdown));
}

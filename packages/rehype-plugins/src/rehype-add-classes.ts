/**
 * @fileoverview rehype-add-classes.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { visit } from 'unist-util-visit';
import type { Root } from 'hast';

// --------------------------------------------------------------------------------
// Typedef
// --------------------------------------------------------------------------------

/**
 * Options for the `rehypeAddClasses` plugin.
 */
export interface RehypeAddClassesOptions {
  /**
   * The tag name of the elements to which the classes should be added.
   */
  readonly tagName: string;

  /**
   * The CSS classes to add to the matching elements.
   */
  readonly classNames: readonly string[];
}

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

/**
 * Adds CSS classes to matching elements without duplicates.
 * @example
 *
 * ```ts
 * import { unified } from 'unified';
 * import rehypeParse from 'rehype-parse';
 * import rehypeStringify from 'rehype-stringify';
 * import { rehypeAddClasses } from '@lumir/rehype-plugins';
 *
 * const file = await unified()
 *   .use(rehypeParse, { fragment: true })
 *   .use(rehypeAddClasses, {
 *     tagName: 'pre',
 *     classNames: ['custom-scrollbar', 'highlight'],
 *   })
 *   .use(rehypeStringify)
 *   .process('<pre class="example"><code>npm install</code></pre>');
 *
 * console.log(file.value); // Output: '<pre class="example custom-scrollbar highlight"><code>npm install</code></pre>'
 * ```
 */
export function rehypeAddClasses({ tagName, classNames }: RehypeAddClassesOptions) {
  return (tree: Root) => {
    visit(tree, 'element', node => {
      if (node.tagName !== tagName || classNames.length === 0) {
        return;
      }

      node.properties.className = [
        ...new Set([...(node.properties.className ?? []), ...classNames]),
      ];
    });
  };
}

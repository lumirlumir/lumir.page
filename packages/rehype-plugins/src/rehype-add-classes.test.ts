/**
 * @fileoverview Test for `rehype-add-classes.ts`
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { assert, describe, it } from 'vitest';
import { unified } from 'unified';
import rehypeParse from 'rehype-parse';
import rehypeStringify from 'rehype-stringify';
import { rehypeAddClasses } from './rehype-add-classes.js';

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

describe('rehype-add-classes', () => {
  it('should add classes only to matching elements and preserve existing classes', async () => {
    const file = await unified()
      .use(rehypeParse, { fragment: true })
      .use(rehypeAddClasses, { tagName: 'pre', classNames: ['scroll', 'highlight'] })
      .use(rehypeStringify)
      .process('<pre><code>x</code></pre><pre class="example">y</pre>');

    assert.strictEqual(
      file.value,
      '<pre class="scroll highlight"><code>x</code></pre><pre class="example scroll highlight">y</pre>',
    );
  });

  it('should skip existing and repeated class names', async () => {
    const file = await unified()
      .use(rehypeParse, { fragment: true })
      .use(rehypeAddClasses, { tagName: 'p', classNames: ['note', 'new', 'new'] })
      .use(rehypeStringify)
      .process('<p class="note important">Text</p>');

    assert.strictEqual(file.value, '<p class="note important new">Text</p>');
  });
});

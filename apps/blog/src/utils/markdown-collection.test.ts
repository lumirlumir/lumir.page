/**
 * @fileoverview Test for `markdown-collection.ts`
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { assert, beforeEach, describe, it, vi } from 'vitest';

// --------------------------------------------------------------------------------
// Mock
// --------------------------------------------------------------------------------

let createMarkdownCollection: typeof import('./markdown-collection.js').default;

// Reset the singleton before each test. Vite transforms `import.meta.glob` before
// runtime, so intercept `Object.entries` before reimporting the collection module.
// Replace Markdown paths with mock data, then immediately restore the function.
beforeEach(async () => {
  vi.resetModules();

  const markdownModules = {
    'simple-post.ko': `---
title: Korean Mock Post
description: Korean mock post description.
authors:
  - 'lumirlumir'
created: '2024-01-01'
updated: '2024-01-02'
categories:
  - javascript
  - markdown
references:
  - https://example.com/ko
---
## Korean Mock Post {#korean-section}

Korean body.`,
    'simple-post.en': `---
title: English Mock Post
description: English mock post description.
authors:
  - 'lumirlumir'
created: '2024-02-01'
updated: '2024-02-02'
categories:
  - nextjs
references: []
---
## English Mock Post {#english-section}

English body.`,
  };
  const { entries } = Object;

  const entriesMock = vi.spyOn(Object, 'entries').mockImplementation(value => {
    const result = entries(value);

    if (
      result.length > 0 &&
      result.every(([path]) => path.startsWith('./') && path.endsWith('.md'))
    ) {
      entriesMock.mockRestore();

      return entries(markdownModules).map(([id, markdown]) => [
        `./${id}.md`,
        { default: markdown },
      ]);
    }

    return result;
  });

  ({ default: createMarkdownCollection } = await import('./markdown-collection.js'));
});

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

describe('markdown-collection', () => {
  it('should reuse the same instance', () => {
    const markdownCollection1 = createMarkdownCollection();
    const markdownCollection2 = createMarkdownCollection();

    assert.strictEqual(markdownCollection1, markdownCollection2);
  });

  describe('loadVMarkdownFileMeta', () => {
    it('should load Markdown metadata from the module registry - ko', async () => {
      const markdownCollection = createMarkdownCollection();

      assert.deepStrictEqual(
        await markdownCollection.loadVMarkdownFileMeta('simple-post.ko'),
        {
          id: 'simple-post.ko',
          slug: 'simple-post',
          lang: 'ko',
          url: '/ko/posts/simple-post',
          readtime: 1,
          data: {
            title: 'Korean Mock Post',
            description: 'Korean mock post description.',
            authors: ['lumirlumir'],
            created: '2024-01-01',
            updated: '2024-01-02',
            categories: ['javascript', 'markdown'],
            references: ['https://example.com/ko'],
          },
        },
      );
    });

    it('should load Markdown metadata from the module registry - en', async () => {
      const markdownCollection = createMarkdownCollection();

      assert.deepStrictEqual(
        await markdownCollection.loadVMarkdownFileMeta('simple-post.en'),
        {
          id: 'simple-post.en',
          slug: 'simple-post',
          lang: 'en',
          url: '/en/posts/simple-post',
          readtime: 1,
          data: {
            title: 'English Mock Post',
            description: 'English mock post description.',
            authors: ['lumirlumir'],
            created: '2024-02-01',
            updated: '2024-02-02',
            categories: ['nextjs'],
            references: [],
          },
        },
      );
    });

    it('should throw when a requested Markdown file is missing from the module registry', async () => {
      const markdownCollection = createMarkdownCollection();
      let caughtError: unknown;

      try {
        await markdownCollection.loadVMarkdownFileMeta('missing-post.ko');
      } catch (error) {
        caughtError = error;
      }

      assert.ok(caughtError instanceof Error);
      assert.strictEqual(
        caughtError.message,
        'Markdown file not found: `missing-post.ko`',
      );
    });

    it('should reuse cached metadata when loading the enumerated ids repeatedly', async () => {
      const markdownCollection = createMarkdownCollection();
      const metadata = await Promise.all(
        markdownCollection.ids.map(id => markdownCollection.loadVMarkdownFileMeta(id)),
      );
      const cachedMetadata = await Promise.all(
        markdownCollection.ids.map(id => markdownCollection.loadVMarkdownFileMeta(id)),
      );

      assert.strictEqual(metadata[0].id, 'simple-post.ko');
      assert.strictEqual(metadata[1].id, 'simple-post.en');
      assert.strictEqual(cachedMetadata[0], metadata[0]);
      assert.strictEqual(cachedMetadata[1], metadata[1]);
    });
  });

  describe('loadVMarkdownFile', () => {
    it('should load Markdown content from the module registry - ko', async () => {
      const markdownCollection = createMarkdownCollection();

      assert.deepStrictEqual(
        await markdownCollection.loadVMarkdownFile('simple-post.ko'),
        {
          id: 'simple-post.ko',
          slug: 'simple-post',
          lang: 'ko',
          url: '/ko/posts/simple-post',
          readtime: 1,
          data: {
            title: 'Korean Mock Post',
            description: 'Korean mock post description.',
            authors: ['lumirlumir'],
            created: '2024-01-01',
            updated: '2024-01-02',
            categories: ['javascript', 'markdown'],
            references: ['https://example.com/ko'],
          },
          content: '## Korean Mock Post {#korean-section}\n\nKorean body.',
        },
      );
    });

    it('should load Markdown content from the module registry - en', async () => {
      const markdownCollection = createMarkdownCollection();

      assert.deepStrictEqual(
        await markdownCollection.loadVMarkdownFile('simple-post.en'),
        {
          id: 'simple-post.en',
          slug: 'simple-post',
          lang: 'en',
          url: '/en/posts/simple-post',
          readtime: 1,
          data: {
            title: 'English Mock Post',
            description: 'English mock post description.',
            authors: ['lumirlumir'],
            created: '2024-02-01',
            updated: '2024-02-02',
            categories: ['nextjs'],
            references: [],
          },
          content: '## English Mock Post {#english-section}\n\nEnglish body.',
        },
      );
    });

    it('should throw when a requested Markdown file is missing from the module registry', async () => {
      const markdownCollection = createMarkdownCollection();
      let caughtError: unknown;

      try {
        await markdownCollection.loadVMarkdownFile('missing-post.ko');
      } catch (error) {
        caughtError = error;
      }

      assert.ok(caughtError instanceof Error);
      assert.strictEqual(
        caughtError.message,
        'Markdown file not found: `missing-post.ko`',
      );
    });
  });

  describe('loadVMarkdownFileMetaWithHeadings', () => {
    it('should load Korean metadata and headings without the raw Markdown body', async () => {
      const markdownCollection = createMarkdownCollection();

      assert.deepStrictEqual(
        await markdownCollection.loadVMarkdownFileMetaWithHeadings('simple-post.ko'),
        {
          id: 'simple-post.ko',
          slug: 'simple-post',
          lang: 'ko',
          url: '/ko/posts/simple-post',
          readtime: 1,
          data: {
            title: 'Korean Mock Post',
            description: 'Korean mock post description.',
            authors: ['lumirlumir'],
            created: '2024-01-01',
            updated: '2024-01-02',
            categories: ['javascript', 'markdown'],
            references: ['https://example.com/ko'],
          },
          headings: [
            {
              id: 'simple-post',
              text: 'Korean Mock Post',
              depth: 1,
              content: 'Korean mock post description.',
            },
            {
              id: 'korean-section',
              text: 'Korean Mock Post',
              depth: 2,
              content: 'Korean body.',
            },
            {
              id: 'references',
              text: '참고 링크',
              depth: 2,
              content: 'https://example.com/ko',
            },
          ],
        },
      );
    });

    it('should load English metadata and headings without the raw Markdown body', async () => {
      const markdownCollection = createMarkdownCollection();

      assert.deepStrictEqual(
        await markdownCollection.loadVMarkdownFileMetaWithHeadings('simple-post.en'),
        {
          id: 'simple-post.en',
          slug: 'simple-post',
          lang: 'en',
          url: '/en/posts/simple-post',
          readtime: 1,
          data: {
            title: 'English Mock Post',
            description: 'English mock post description.',
            authors: ['lumirlumir'],
            created: '2024-02-01',
            updated: '2024-02-02',
            categories: ['nextjs'],
            references: [],
          },
          headings: [
            {
              id: 'simple-post',
              text: 'English Mock Post',
              depth: 1,
              content: 'English mock post description.',
            },
            {
              id: 'english-section',
              text: 'English Mock Post',
              depth: 2,
              content: 'English body.',
            },
          ],
        },
      );
    });

    it('should reject when the requested Markdown file does not exist', async () => {
      const markdownCollection = createMarkdownCollection();
      let caughtError: unknown;

      try {
        await markdownCollection.loadVMarkdownFileMetaWithHeadings('missing-post.ko');
      } catch (error) {
        caughtError = error;
      }

      assert.ok(caughtError instanceof Error);
      assert.strictEqual(
        caughtError.message,
        'Markdown file not found: `missing-post.ko`',
      );
    });
  });

  describe('ids', () => {
    it('should list every Markdown id before any documents are loaded', () => {
      const markdownCollection = createMarkdownCollection();

      assert.deepStrictEqual(markdownCollection.ids, [
        'simple-post.ko',
        'simple-post.en',
      ]);
    });

    it('should include uncached ids after loading only one document', async () => {
      const markdownCollection = createMarkdownCollection();
      const document = await markdownCollection.loadVMarkdownFile('simple-post.ko');
      const metadata = await markdownCollection.loadVMarkdownFileMeta('simple-post.ko');

      assert.deepStrictEqual(markdownCollection.ids, [
        'simple-post.ko',
        'simple-post.en',
      ]);
      assert.strictEqual(document.data, metadata.data);
      assert.notProperty(metadata, 'content');
    });
  });

  describe('byLangCategory', () => {
    it('should index Markdown metadata by language and category', () => {
      const markdownCollection = createMarkdownCollection();

      assert.deepStrictEqual(markdownCollection.byLangCategory.ko.javascript, [
        {
          id: 'simple-post.ko',
          slug: 'simple-post',
          lang: 'ko',
          url: '/ko/posts/simple-post',
          readtime: 1,
          data: {
            title: 'Korean Mock Post',
            description: 'Korean mock post description.',
            authors: ['lumirlumir'],
            created: '2024-01-01',
            updated: '2024-01-02',
            categories: ['javascript', 'markdown'],
            references: ['https://example.com/ko'],
          },
        },
      ]);
      assert.deepStrictEqual(markdownCollection.byLangCategory.ko.markdown, [
        {
          id: 'simple-post.ko',
          slug: 'simple-post',
          lang: 'ko',
          url: '/ko/posts/simple-post',
          readtime: 1,
          data: {
            title: 'Korean Mock Post',
            description: 'Korean mock post description.',
            authors: ['lumirlumir'],
            created: '2024-01-01',
            updated: '2024-01-02',
            categories: ['javascript', 'markdown'],
            references: ['https://example.com/ko'],
          },
        },
      ]);
      assert.deepStrictEqual(markdownCollection.byLangCategory.en.nextjs, [
        {
          id: 'simple-post.en',
          slug: 'simple-post',
          lang: 'en',
          url: '/en/posts/simple-post',
          readtime: 1,
          data: {
            title: 'English Mock Post',
            description: 'English mock post description.',
            authors: ['lumirlumir'],
            created: '2024-02-01',
            updated: '2024-02-02',
            categories: ['nextjs'],
            references: [],
          },
        },
      ]);
      assert.deepStrictEqual(markdownCollection.byLangCategory.en.javascript, []);
    });
  });

  describe('nonEmptyCategoryKeys', () => {
    it('should return non-empty category keys from the module registry', () => {
      const markdownCollection = createMarkdownCollection();

      assert.deepStrictEqual(markdownCollection.nonEmptyCategoryKeys, {
        ko: ['markdown', 'javascript'],
        en: ['nextjs'],
      });
    });
  });
});

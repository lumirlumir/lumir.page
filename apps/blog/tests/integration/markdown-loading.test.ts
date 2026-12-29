/**
 * @fileoverview Keep syntax highlighting out of route discovery and post cards.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { assert, it, vi } from 'vitest';
import { PostCard } from '../../src/components/post-card';
import { getConfig } from '../../src/pages/[lang]/posts/[markdown]';
import createMarkdownCollection from '../../src/utils/markdown-collection.js';

// --------------------------------------------------------------------------------
// Mock
// --------------------------------------------------------------------------------

const loadHighlighter = vi.hoisted(() => vi.fn(() => ({ default: vi.fn() })));
vi.mock('rehype-starry-night', loadHighlighter);

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

it('should discover post routes and render a card without loading the highlighter', async () => {
  const { staticPaths } = await getConfig();
  const vMarkdownFileMeta = await createMarkdownCollection().loadVMarkdownFileMeta(
    'everything-about-markdown.ko',
  );
  const card = await PostCard({ vMarkdownFileMeta });

  assert.deepInclude(staticPaths, ['ko', 'everything-about-markdown']);
  assert.strictEqual(card.props.to, '/ko/posts/everything-about-markdown');
  assert.strictEqual(loadHighlighter.mock.calls.length, 0);
});

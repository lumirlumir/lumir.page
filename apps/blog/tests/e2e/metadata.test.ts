/**
 * @fileoverview End-to-end tests for page metadata.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { expect, test } from '@playwright/test';

// --------------------------------------------------------------------------------
// Setup
// --------------------------------------------------------------------------------

test.use({ javaScriptEnabled: false });

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

test.describe('metadata', () => {
  test('crawlers should find localized posts and categories through robots.txt', async ({
    request,
  }) => {
    const robots = await request.get('/robots.txt');
    expect(await robots.text()).toContain('Sitemap: https://lumir.page/sitemap.xml');

    const sitemap = await request.get('/sitemap.xml');
    const xml = await sitemap.text();
    expect(xml).toContain(
      '<loc>https://lumir.page/ko/posts/everything-about-markdown</loc>',
    );
    expect(xml).toContain('<loc>https://lumir.page/en/categories/markdown</loc>');
  });

  test('the search index should only contain posts for its own language', async ({
    request,
  }) => {
    const response = await request.get('/en/search.json');
    const posts = await response.json();

    expect(posts).toContainEqual(
      expect.objectContaining({
        url: '/en/posts/everything-about-markdown',
        headings: expect.arrayContaining([
          expect.objectContaining({ id: '1-1-what-is-markdown' }),
        ]),
      }),
    );
    expect(posts).not.toContainEqual(expect.objectContaining({ lang: 'ko' }));
  });

  test('category titles should use the localized category name', async ({ page }) => {
    await page.goto('/ko/categories/npm');
    await expect(page).toHaveTitle('npm | lumir');

    await page.goto('/en/categories/git');
    await expect(page).toHaveTitle('Git/GitHub | lumir');
  });
});

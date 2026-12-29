/**
 * @fileoverview End-to-end tests for localized blog navigation.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { expect, test } from '@playwright/test';

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

test.describe('navigation', () => {
  test('the root response should direct visitors to the default language', async ({
    request,
  }) => {
    const response = await request.get('/?tag=a%20b&tag=c', { maxRedirects: 0 });

    // CI serves the static build with `waku start`, without the Vite dev server.
    if (process.env.CI === 'true') {
      expect(response.status()).toBe(200);
      expect(await response.text()).toContain('http-equiv="refresh" content="0;url=/ko"');
      return;
    }

    expect(response.status()).toBe(307);
    expect(response.headers().location).toBe('/ko?tag=a%20b&tag=c');
  });

  test('sorting should update the URL and cards and survive a reload', async ({
    page,
  }) => {
    const errors: Error[] = [];
    page.on('pageerror', error => errors.push(error));

    await page.goto('/en/categories/npm?field=title&sort=desc', {
      waitUntil: 'networkidle',
    });

    const firstPost = page.locator('article').getByRole('link').first();
    await expect(firstPost).toHaveAttribute('href', '/en/posts/npm-package-react');
    await page.getByRole('button', { name: 'ASC', exact: true }).click();
    await expect(page).toHaveURL(/\/en\/categories\/npm\?field=title&sort=asc$/);
    await expect(firstPost).toHaveAttribute('href', '/en/posts/npm-package-babel');

    await page.reload();
    await expect(firstPost).toHaveAttribute('href', '/en/posts/npm-package-babel');
    expect(errors).toEqual([]);
  });

  test('opening a post should replace the sort menu with its table of contents', async ({
    page,
  }) => {
    await page.goto('/en/categories/markdown', { waitUntil: 'networkidle' });
    await page
      .locator('article')
      .getByRole('link', { name: /Everything about Markdown/ })
      .click();

    await expect(page).toHaveURL(/\/en\/posts\/everything-about-markdown$/);
    await expect(page).toHaveTitle(/Everything about Markdown.* \| lumir/);
    await expect(page.locator('head title')).toHaveCount(1);
    await expect(page.locator('head meta[name="description"]')).toHaveCount(1);
    await expect(page.getByRole('list', { name: 'Table of contents' })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Sort by' })).toHaveCount(0);
    await expect(
      page.getByRole('link', { name: 'Switch language to Korean' }),
    ).toHaveAttribute('href', '/ko/posts/everything-about-markdown');
  });
});

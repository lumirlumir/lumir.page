/**
 * @fileoverview End-to-end tests for category navigation.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { expect, test } from '@playwright/test';

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

test.describe('categories', () => {
  test('Switching categories in the sidebar should preserve the selected sort', async ({
    page,
  }) => {
    await page.goto('/ko/categories/markdown');

    const title = page.getByRole('button', { name: '제목' });
    const ascending = page.getByRole('button', { name: '오름차순' });

    await title.click();
    await ascending.click();
    await page
      .getByRole('navigation', { name: '주제별 글 보기' })
      .getByRole('link', { name: /npm/ })
      .click();

    await expect(page).toHaveURL(/\/ko\/categories\/npm\?field=title&sort=asc$/);
    await expect(title).toHaveAttribute('aria-pressed', 'true');
    await expect(ascending).toHaveAttribute('aria-pressed', 'true');
  });
});

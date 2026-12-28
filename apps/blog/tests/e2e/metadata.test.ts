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
  test('category titles should use the localized category name', async ({ page }) => {
    await page.goto('/ko/categories/npm');
    await expect(page).toHaveTitle('npm | lumir');

    await page.goto('/en/categories/git');
    await expect(page).toHaveTitle('Git/GitHub | lumir');
  });
});

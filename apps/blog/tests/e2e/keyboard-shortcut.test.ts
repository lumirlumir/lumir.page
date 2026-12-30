/**
 * @fileoverview End-to-end tests for keyboard shortcuts.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { expect, test } from '@playwright/test';

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

test.describe('keyboard-shortcut', () => {
  test('Pressing `H` should navigate to the home page', async ({ page }) => {
    await page.goto('/ko/posts/everything-about-markdown', {
      waitUntil: 'networkidle',
    });

    await page.keyboard.press('h');

    await expect(page).toHaveURL(/\/ko$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ko');
  });

  test('Pressing `D` then `U` should scroll to the bottom and back to the top', async ({
    page,
  }) => {
    await page.goto('/ko', { waitUntil: 'networkidle' });

    await page.keyboard.press('d');
    await expect(page.getByRole('contentinfo')).toBeInViewport();

    await page.keyboard.press('u');
    await expect(page.locator('html')).toHaveJSProperty('scrollTop', 0);
  });

  test('Pressing `L` should switch the current page to the other language', async ({
    page,
  }) => {
    await page.goto('/ko/posts/everything-about-markdown', {
      waitUntil: 'networkidle',
    });

    await page.keyboard.press('l');

    await expect(page).toHaveURL(/\/en\/posts\/everything-about-markdown$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('Pressing `T` should toggle the current theme', async ({ page }) => {
    await page.goto('/ko/posts/everything-about-markdown', {
      waitUntil: 'networkidle',
    });

    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('data-theme', 'dark');
    });

    await page.keyboard.press('t');

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    expect(await page.evaluate(() => localStorage.getItem('data-theme'))).toBe('light');
  });

  test('Pressing `/` should open the search dialog', async ({ page }) => {
    await page.goto('/ko/posts/everything-about-markdown', {
      waitUntil: 'networkidle',
    });

    await page.keyboard.press('/');

    await expect(page.getByRole('dialog', { name: '검색' })).toBeVisible();
  });

  test('Pressing `Ctrl+K` should open, close, and reopen the search dialog', async ({
    page,
  }) => {
    await page.goto('/ko/posts/everything-about-markdown', {
      waitUntil: 'networkidle',
    });

    await page.keyboard.press('Control+k');

    await expect(page.getByRole('dialog', { name: '검색' })).toBeVisible();
    await expect(page.getByRole('searchbox', { name: '검색' })).toBeFocused();

    await page.keyboard.press('Control+k');

    await expect(page.getByRole('dialog', { name: '검색' })).toBeHidden();

    await page.keyboard.press('Control+k');

    await expect(page.getByRole('dialog', { name: '검색' })).toBeVisible();
    await expect(page.getByRole('searchbox', { name: '검색' })).toBeFocused();
  });

  test('Pressing `Cmd+K` should open, close, and reopen the search dialog', async ({
    page,
  }) => {
    await page.goto('/ko/posts/everything-about-markdown', {
      waitUntil: 'networkidle',
    });

    await page.keyboard.press('Meta+k');

    await expect(page.getByRole('dialog', { name: '검색' })).toBeVisible();
    await expect(page.getByRole('searchbox', { name: '검색' })).toBeFocused();

    await page.keyboard.press('Meta+k');

    await expect(page.getByRole('dialog', { name: '검색' })).toBeHidden();

    await page.keyboard.press('Meta+k');

    await expect(page.getByRole('dialog', { name: '검색' })).toBeVisible();
    await expect(page.getByRole('searchbox', { name: '검색' })).toBeFocused();
  });
});

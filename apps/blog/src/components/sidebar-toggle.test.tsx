/**
 * @fileoverview Test for `sidebar-toggle.tsx`.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { assert, describe, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { SidebarProvider } from '@/contexts/sidebar';
import { SidebarToggle } from './sidebar-toggle';

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

describe('sidebar-toggle', () => {
  it('should switch between sidebars and close the active one on a second toggle', async () => {
    const screen = await render(
      <SidebarProvider>
        <SidebarToggle lang="en" title="Categories">
          Menu
        </SidebarToggle>
        <SidebarToggle lang="en" title="Sort">
          Sort
        </SidebarToggle>
      </SidebarProvider>,
    );
    const categories = screen.getByRole('button', { name: /Categories/ });
    const sort = screen.getByRole('button', { name: /Sort/ });

    assert.strictEqual(categories.element().getAttribute('aria-expanded'), 'false');
    assert.strictEqual(sort.element().getAttribute('aria-expanded'), 'false');

    await categories.click();
    assert.strictEqual(categories.element().getAttribute('aria-expanded'), 'true');
    assert.strictEqual(sort.element().getAttribute('aria-expanded'), 'false');

    await sort.click();
    assert.strictEqual(categories.element().getAttribute('aria-expanded'), 'false');
    assert.strictEqual(sort.element().getAttribute('aria-expanded'), 'true');

    await sort.click();
    assert.strictEqual(categories.element().getAttribute('aria-expanded'), 'false');
    assert.strictEqual(sort.element().getAttribute('aria-expanded'), 'false');
  });

  it('should keep the sidebar open for clicks inside and close it on an outside click', async () => {
    const screen = await render(
      <SidebarProvider>
        <nav>
          <SidebarToggle lang="en" title="Sort">
            Sort
          </SidebarToggle>
          <button type="button">Newest first</button>
        </nav>
        <main>Article</main>
      </SidebarProvider>,
    );
    const sort = screen.getByRole('button', { name: /Sort/ });

    await sort.click();
    await screen.getByRole('button', { name: 'Newest first' }).click();
    assert.strictEqual(sort.element().getAttribute('aria-expanded'), 'true');

    await screen.getByRole('main').click();
    assert.strictEqual(sort.element().getAttribute('aria-expanded'), 'false');
  });
});

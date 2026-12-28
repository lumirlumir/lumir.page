/**
 * @fileoverview Test for `sidebar-toggle.tsx`.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { assert, describe, it, vi } from 'vitest';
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

  it('should open from the left edge and close on a reverse swipe inside the sidebar', async () => {
    const screen = await render(
      <SidebarProvider>
        <aside data-side="left">
          <SidebarToggle lang="en" title="Categories">
            Menu
          </SidebarToggle>
        </aside>
      </SidebarProvider>,
    );
    const target = screen.getByRole('button').element();
    const edge = new Touch({ identifier: 0, target, clientX: 24 });
    const inside = new Touch({ identifier: 0, target, clientX: 120 });

    target.dispatchEvent(
      new TouchEvent('touchstart', { bubbles: true, touches: [edge] }),
    );
    target.dispatchEvent(
      new TouchEvent('touchend', { bubbles: true, changedTouches: [inside] }),
    );
    await vi.waitFor(() =>
      assert.strictEqual(target.getAttribute('aria-expanded'), 'true'),
    );

    target.dispatchEvent(
      new TouchEvent('touchstart', { bubbles: true, touches: [inside] }),
    );
    target.dispatchEvent(
      new TouchEvent('touchend', { bubbles: true, changedTouches: [edge] }),
    );
    await vi.waitFor(() =>
      assert.strictEqual(target.getAttribute('aria-expanded'), 'false'),
    );
  });

  it('should hide both toggles on scroll down and restore them after scrolling up one pixel on a long page', async () => {
    const screen = await render(
      <div style={{ height: '40000px' }}>
        <SidebarToggle lang="en" title="Categories" />
        <SidebarToggle lang="en" title="Sort" />
      </div>,
      { wrapper: SidebarProvider },
    );

    window.scrollTo(0, 200);
    await vi.waitFor(() =>
      assert.lengthOf(screen.container.querySelectorAll('[inert]'), 2),
    );

    window.scrollTo(0, 199);
    await vi.waitFor(() => assert.isNull(screen.container.querySelector('[inert]')));
  });
});

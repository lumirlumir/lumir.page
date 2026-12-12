/**
 * @fileoverview Test for `google-font.tsx`.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { assert, describe, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { GoogleFont } from './google-font.js';

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

describe('google-font', () => {
  it('loads multiple families in one head link and encodes the requested text', async () => {
    // Use a detached document so the browser does not fetch the stylesheet.
    const page = document.implementation.createHTMLDocument();

    await render(
      <GoogleFont
        family={['Nanum Gothic Coding', ' ', 'Roboto:ital,wght@0,400;1,700']}
        display="optional"
        text="한글 & C++"
      />,
      { container: page.body },
    );

    const links = page.head.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]');

    assert.lengthOf(links, 1);

    const url = new URL(links[0].href);

    assert.strictEqual(url.origin, 'https://fonts.googleapis.com');
    assert.strictEqual(url.pathname, '/css2');
    assert.deepStrictEqual(url.searchParams.getAll('family'), [
      'Nanum Gothic Coding',
      'Roboto:ital,wght@0,400;1,700',
    ]);
    assert.strictEqual(url.searchParams.get('display'), 'optional');
    assert.strictEqual(url.searchParams.get('text'), '한글 & C++');
  });

  it('shares a single stylesheet between components requesting the same font', async () => {
    const page = document.implementation.createHTMLDocument();

    await render(
      <>
        <GoogleFont family="Inter" />
        <GoogleFont family="Inter" />
      </>,
      { container: page.body },
    );

    assert.lengthOf(page.head.querySelectorAll('link[rel="stylesheet"]'), 1);
  });
});

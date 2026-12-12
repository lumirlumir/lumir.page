/**
 * @fileoverview SSR test for `google-font.tsx`.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { assert, describe, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { GoogleFont } from './google-font.js';

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

describe('google-font', () => {
  it('places both connection hints and the variable font stylesheet in the head once', () => {
    const html = renderToString(
      <html lang="ko">
        <body>
          <GoogleFont family="Noto Serif KR:wght@200..900" />
          <GoogleFont family="Noto+Serif+KR:wght@200..900" />
        </body>
      </html>,
    );

    assert.strictEqual(
      html,
      '<html lang="ko"><head>' +
        '<link rel="preconnect" href="https://fonts.googleapis.com"/>' +
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin=""/>' +
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?' +
        'family=Noto+Serif+KR%3Awght%40200..900&amp;display=swap" data-precedence="default"/>' +
        '</head><body></body></html>',
    );
  });

  it('skips connection hints and stylesheet requests when no family is provided', () => {
    assert.strictEqual(renderToString(<GoogleFont family={[]} />), '');
    assert.strictEqual(renderToString(<GoogleFont family="   " />), '');
  });
});

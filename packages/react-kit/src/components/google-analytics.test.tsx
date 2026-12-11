/**
 * @fileoverview Test for `google-analytics.tsx`.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { assert, describe, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { GoogleAnalytics } from './google-analytics.js';

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

describe('google-analytics', () => {
  it('renders the complete Google tag and initialization scripts', () => {
    const loader =
      '<script async="" src="https://www.googletagmanager.com/gtag/js?id=G-EXAMPLE"></script>';
    const init = `<script>window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-EXAMPLE');</script>`;

    assert.strictEqual(
      renderToStaticMarkup(<GoogleAnalytics gaId="G-EXAMPLE" />),
      loader + init,
    );
  });
});

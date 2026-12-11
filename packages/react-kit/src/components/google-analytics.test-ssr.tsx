/**
 * @fileoverview SSR test for `google-analytics.tsx`.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { assert, describe, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { GoogleAnalytics } from './google-analytics.js';

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

describe('google-analytics', () => {
  it('renders the inline initialization and the asynchronous Google tag', () => {
    const html = renderToString(<GoogleAnalytics gaId="G-EXAMPLE" />);

    assert.include(html, 'src="https://www.googletagmanager.com/gtag/js?id=G-EXAMPLE"');
    assert.include(html, '<script>window.dataLayer = window.dataLayer || [];');
    assert.include(html, "gtag('js', new Date());");
    assert.include(html, `gtag('config', "G-EXAMPLE");`);
    assert.include(html, 'async=""');
  });
});

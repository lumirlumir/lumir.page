/**
 * @fileoverview Static robots.txt policy.
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { websiteUrl } from '@/data/site';

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function getConfig() {
  return { render: 'static' } as const;
}

export function GET() {
  return new Response(`User-agent: *
Allow: /

Sitemap: ${websiteUrl}/sitemap.xml
`);
}

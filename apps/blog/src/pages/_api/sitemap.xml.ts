/**
 * @fileoverview `sitemap.xml` generator for localized routes (e.g. `/[lang]`, `/[lang]/posts/*`, and `/[lang]/categories/*`).
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { langKeys } from '@/data/lang';
import { websiteUrl } from '@/data/site';
import createMarkdownCollection from '@/utils/markdown-collection';

// --------------------------------------------------------------------------------
// Helper
// --------------------------------------------------------------------------------

const markdownCollection = createMarkdownCollection();

// --------------------------------------------------------------------------------
// Export
// --------------------------------------------------------------------------------

export function getConfig() {
  return { render: 'static' } as const;
}

export async function GET() {
  const generatedAt = new Date().toISOString();
  const vMarkdownFileMetas = await Promise.all(
    markdownCollection.ids.map(id => markdownCollection.loadVMarkdownFileMeta(id)),
  );

  const entries = [
    // `/` path
    ...langKeys.map(lang => ({
      url: `${websiteUrl}/${lang}`,
      lastModified: generatedAt,
      changeFrequency: 'monthly',
      priority: 0.5,
    })),

    // `/posts` path
    ...vMarkdownFileMetas.map(({ url, data: { updated } }) => ({
      url: `${websiteUrl}${url}`,
      lastModified: updated,
      changeFrequency: 'monthly',
      priority: 1.0,
    })),

    // `/categories` path
    ...langKeys.flatMap(lang =>
      markdownCollection.nonEmptyCategoryKeys[lang].map(categoryKey => ({
        url: `${websiteUrl}/${lang}/categories/${categoryKey}`,
        lastModified: generatedAt,
        changeFrequency: 'weekly',
        priority: 0.8,
      })),
    ),
  ];

  const urls = entries.map(
    ({ url, lastModified, changeFrequency, priority }) =>
      `<url><loc>${url}</loc><lastmod>${lastModified}</lastmod><changefreq>${changeFrequency}</changefreq><priority>${priority}</priority></url>`,
  );

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}

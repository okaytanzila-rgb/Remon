import { getCollection } from 'astro:content';

const priorityWeights: Record<string, number> = {
  '/': 1.0,
  '/clothing-manufacturers': 0.9,
  '/private-label-clothing-manufacturers': 0.9,
  '/oem-clothing-manufacturers': 0.9,
  '/low-moq-clothing-manufacturers': 0.9,
  '/about': 0.8,
  '/contact': 0.8,
  '/products-we-manufacture': 0.9,
  '/fabric-capabilities': 0.9,
  '/decoration-techniques': 0.9,
  '/manufacturing-process': 0.8,
  '/quality-control': 0.8,
  '/certifications': 0.8,
  '/export-markets': 0.8,
  '/payment-terms': 0.7,
  '/shipping-logistics': 0.7,
  '/tech-pack-support': 0.7,
  '/journal': 0.7,
  '/news': 0.6,
  '/case-studies': 0.6,
  '/tools': 0.6,
  '/privacy-policy': 0.3,
  '/terms-and-conditions': 0.3,
  '/cookie-policy': 0.3
};

function getPriority(url: string): number {
  for (const [path, priority] of Object.entries(priorityWeights)) {
    if (url === path || url.startsWith(path + '/')) {
      return priority;
    }
  }
  return 0.5;
}

function getLastModified(entry: any): string {
  if (entry.data.publishDate) {
    return new Date(entry.data.publishDate).toISOString();
  }
  return new Date().toISOString();
}

export async function GET() {
  const allEntries = await getCollection('pages');

  const entries = allEntries.map(entry => {
    const url = `https://sdfltd.com/${entry.slug}`;
    const priority = getPriority(`/${entry.slug}`);
    const lastmod = getLastModified(entry);
    return `  <url>
    <loc>${url}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`;
  }).join('\n');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://sdfltd.com/</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
${entries}
  <url>
    <loc>https://sdfltd.com/privacy-policy</loc>
    <lastmod>2026-04-19T00:00:00Z</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  <url>
    <loc>https://sdfltd.com/terms-and-conditions</loc>
    <lastmod>2026-04-19T00:00:00Z</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  <url>
    <loc>https://sdfltd.com/cookie-policy</loc>
    <lastmod>2026-04-19T00:00:00Z</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml'
    }
  });
}

import { getCollection } from 'astro:content';

export async function GET() {
  const allEntries = await getCollection('pages');
  const journalEntries = allEntries
    .filter(entry => entry.id.startsWith('journal/'))
    .sort((a, b) => {
      const dateA = a.data.publishDate ? new Date(a.data.publishDate).getTime() : 0;
      const dateB = b.data.publishDate ? new Date(b.data.publishDate).getTime() : 0;
      return dateB - dateA;
    })
    .slice(0, 11);

  const items = journalEntries.map(entry => {
    const pubDate = entry.data.publishDate ? new Date(entry.data.publishDate).toUTCString() : new Date().toUTCString();
    const description = entry.data.metaDescription || entry.data.excerpt || '';
    return `    <item>
      <title>${entry.data.title}</title>
      <description>${description}</description>
      <link>https://sdfltd.com/journal/${entry.slug.replace('journal/', '')}</link>
      <guid isPermaLink="true">https://sdfltd.com/journal/${entry.slug.replace('journal/', '')}</guid>
      <pubDate>${pubDate}</pubDate>
    </item>`;
  }).join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>SDF Clothing Briefing</title>
    <description>Guides on MOQ, lead times, quality control, sustainable materials, and clothing manufacturing best practices for fashion brands.</description>
    <link>https://sdfltd.com/journal</link>
    <atom:link href="https://sdfltd.com/rss.xml" rel="self" type="application/rss+xml" />
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml'
    }
  });
}

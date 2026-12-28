import { getCollection } from 'astro:content';
import { SITE_URL } from '../lib/brand';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const day = (d: Date) => d.toISOString().slice(0, 10);

export async function GET() {
  const ideas = await getCollection('ideas');
  const newest = ideas.reduce(
    (m, i) => (i.data.publishedAt.getTime() > m.getTime() ? i.data.publishedAt : m),
    new Date(0)
  );

  const tagMeta = new Map<string, { newest: Date; count: number }>();
  for (const idea of ideas) {
    for (const tag of idea.data.tags) {
      const prev = tagMeta.get(tag);
      if (!prev) {
        tagMeta.set(tag, { newest: idea.data.publishedAt, count: 1 });
      } else {
        prev.count += 1;
        if (idea.data.publishedAt.getTime() > prev.newest.getTime()) {
          prev.newest = idea.data.publishedAt;
        }
      }
    }
  }

  const urls: { loc: string; lastmod: string; priority: string }[] = [
    { loc: `${SITE_URL}/`, lastmod: day(newest), priority: '1.0' },
    { loc: `${SITE_URL}/about/`, lastmod: day(newest), priority: '0.8' },
    { loc: `${SITE_URL}/tags/`, lastmod: day(newest), priority: '0.8' },
  ];

  for (const [tag, meta] of [...tagMeta.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    if (meta.count < 3) continue;
    urls.push({ loc: `${SITE_URL}/tags/${tag}/`, lastmod: day(meta.newest), priority: '0.7' });
  }
  for (const idea of ideas) {
    urls.push({
      loc: `${SITE_URL}/idea/${idea.id.replace(/\.md$/, '')}/`,
      lastmod: day(idea.data.publishedAt),
      priority: '0.9',
    });
  }

  const body = urls
    .map(
      (u) =>
        `  <url>\n    <loc>${esc(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

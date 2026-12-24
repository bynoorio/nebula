import { getCollection } from 'astro:content';
import { PERSON, SITE_URL, noDash } from '../lib/brand';

const esc = (s: string) =>
  s
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export async function GET() {
  const ideas = (await getCollection('ideas'))
    .sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime())
    .slice(0, 50);

  const items = ideas
    .map((i) => {
      const d = i.data;
      const slug = i.id.replace(/\.md$/, '');
      const link = `${SITE_URL}/idea/${slug}/`;
      const parts = [d.summary];
      if (d.summaryAr) parts.push(d.summaryAr);
      if (d.whyItWorked) parts.push(`The move: ${d.whyItWorked}`);
      parts.push(`Curated by ${PERSON.name}. Talks and workshops: ${PERSON.speakingUrl}`);
      const cats = d.tags.map((t) => `      <category>${esc(t)}</category>`).join('\n');
      return `    <item>
      <title>${esc(d.title)}</title>
      <link>${esc(link)}</link>
      <guid isPermaLink="true">${esc(link)}</guid>
      <pubDate>${d.publishedAt.toUTCString()}</pubDate>
${cats}
      <description>${esc(parts.join('\n\n'))}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Nebula: Startup Sparks &amp; Playbooks by Mohammad Noor</title>
    <link>${SITE_URL}/</link>
    <description>Bilingual (English and Arabic) startup teardowns, numbers and failure playbooks.</description>
    <language>en</language>
    <managingEditor>${PERSON.email} (${PERSON.name})</managingEditor>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(noDash(xml), { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}

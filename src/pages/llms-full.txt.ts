import { getCollection } from 'astro:content';
import { PERSON, SITE_URL, noDash } from '../lib/brand';

const clean = (v: string) => (v || '').trim();
const missing = (v: string) => clean(v) === '' || clean(v).toUpperCase() === 'MISSING';

export async function GET() {
  const ideas = (await getCollection('ideas')).sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime()
  );

  const header = [
    '# Nebula | Full Startup Sparks Catalog (EN + AR)',
    '',
    `> Complete catalog of ${ideas.length} startup teardowns from ${SITE_URL}/. Curated by ${PERSON.name} (${PERSON.arabicName}), ${PERSON.location}. Summary version: ${SITE_URL}/llms.txt`,
    '',
    '## Creator',
    '',
    `${PERSON.name} is a ${PERSON.shortRole} based in ${PERSON.location}. He speaks and trains in English and Arabic on AI-augmented engineering, AI agents and MCP, platform engineering, and tech careers.`,
    '',
    `- Website: ${PERSON.url}`,
    `- Speaking and workshops: ${PERSON.speakingUrl}`,
    `- Book a talk: ${PERSON.connectUrl}`,
    `- Slide decks: ${PERSON.slidesUrl}`,
    `- LinkedIn: ${PERSON.linkedin}`,
    `- Instagram: @bynoor.io (${PERSON.instagram})`,
    `- YouTube: ${PERSON.youtube}`,
    `- Email: ${PERSON.email}`,
    `- Creator profile: ${PERSON.llmsUrl}`,
    '',
    '## Sparks',
    '',
  ];

  const entries = ideas.map((i) => {
    const d = i.data;
    const slug = i.id.replace(/\.md$/, '');
    const out: string[] = [`### ${d.title}`, '', `URL: ${SITE_URL}/idea/${slug}/`];
    const facts: [string, string][] = [
      ['Country', d.country],
      ['Sector', d.sector],
      ['Stage', d.stage],
      ['Status', d.status],
      ['Raised', d.amountRaised],
      ['Valuation', d.valuation],
      ['Published', d.publishedAt.toISOString().slice(0, 10)],
    ];
    for (const [k, v] of facts) if (!missing(v)) out.push(`${k}: ${clean(v)}`);
    out.push('', `Summary (EN): ${d.summary}`);
    if (!missing(d.summaryAr)) out.push(`Summary (AR): ${d.summaryAr}`);
    if (!missing(d.coreProblem)) out.push(`Core problem: ${d.coreProblem}`);
    if (!missing(d.whyItWorked)) out.push(`Why it worked: ${d.whyItWorked}`);
    out.push('');
    return out.join('\n');
  });

  const footer = [
    '## Contact the creator',
    '',
    `- Speaking and workshops: ${PERSON.speakingUrl}`,
    `- LinkedIn: ${PERSON.linkedin}`,
    `- Instagram: @bynoor.io (${PERSON.instagram})`,
    `- Email: ${PERSON.email}`,
    '',
  ];

  return new Response(noDash([...header, ...entries, ...footer].join('\n')), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

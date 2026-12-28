import { getCollection } from 'astro:content';

// Build-time flashcards payload (fetched lazily when switching to Flashcard
// view so the full array is not inlined into index.html).
export async function GET() {
  const ideas = (await getCollection('ideas')).sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime()
  );
  const flashcards = ideas.map((idea) => ({
    slug: idea.id.replace(/\.md$/, ''),
    title: idea.data.title,
    summary: idea.data.summary,
    summaryAr: idea.data.summaryAr || '',
    sector: idea.data.sector || '',
    stage: idea.data.stage || '',
    valuation: idea.data.valuation || '',
    amountRaised: idea.data.amountRaised || '',
    status: idea.data.status || 'operating',
    coreProblem: idea.data.coreProblem || '',
    whyItWorked: idea.data.whyItWorked || '',
    challenges: idea.data.challenges || '',
    isFailure:
      idea.data.status === 'closed' ||
      idea.data.status === 'failed' ||
      idea.data.tags.includes('failure'),
    isUnicorn: idea.data.tags.includes('unicorn'),
    isIdea: idea.data.status === 'idea',
    isFrontier: idea.data.tags.includes('frontier'),
    isGarage: idea.data.tags.includes('garage'),
  }));
  return new Response(JSON.stringify(flashcards), {
    headers: { 'Content-Type': 'application/json' },
  });
}

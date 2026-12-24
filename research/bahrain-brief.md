# Bahrain Brief — Nebula (16 slots)

Locked 2026-12-24. See `AGENTS.md` for the reusable flow.
User locked: country=Bahrain, slots=16, news window=RELAXED, quotas=KSA-style 16.

**WAIT for user's `go` before any research or idea-file writes.**

## 1. Scope

- Country: Bahrain (`country: "Bahrain"`, tag `bahrain` — NEW tag, see §6)
- News window: RELAXED 2026-12-24 — any date is fine, ideas first. Prefer the freshest citable item per startup and record its date in `## Latest — <Mon YYYY>`; never invent dates.
- Slots: 16 ideas total.
- Worktree: `/Users/noor/Projects/nebula-bahrain` on branch `bahrain-ideas`, based on `origin/main` (`766bf12`).

## 2. Diversity quotas (must all hold)

- Group A (sector mix, max 2 per sector): fintech/payments, e-commerce/marketplace/retail-tech, logistics/supply-chain, healthtech, edtech, energy/climate, mobility, AI/SaaS, proptech, gaming/media, tourism/travel-tech, insurtech.
- Group B (stage mix, >= 3 distinct stages): seed / Series A / Series B+ / late-stage-public / acquired / closed. Idea-stage slots also count toward stage diversity.
- Group C (outcome mix): 13 operating/acquired + exactly 1 `closed`/`failed` with `challenges` filled + 2 paper-stage (`status: idea`, funding expected `MISSING`).
- Bahrain lens: at least 4 ideas with explicit Bahrain strategy fit in `vision2030Fit` (reused as the batch country's strategy fit). Confirmed official programs (open the body; do not invent extra program names):
  - **Bahrain Economic Vision 2030** — launched 2008; three principles: sustainability, competitiveness, and justice. Official page: [Ministry of Finance and National Economy — Bahrain Economic Vision 2030](https://www.mofne.gov.bh/en/project-initiatives/bahrain-economic-vision-2030/).
  - **Central Bank of Bahrain FinTech & Innovation** — dedicated Fintech & Innovation Unit, Regulatory Sandbox for startups/FinTech firms/licensees, crowdfunding regulations (conventional and Sharia-compliant), and **FinHub 973**, a CBB digital innovation platform connecting financial institutions and fintechs. Official page: [CBB — FinTech & Innovation](https://www.cbb.gov.bh/fintech/).
  - **Tamkeen** — Labour Fund supporting private-sector growth; 7 October 2026 press release backed six Bahraini startups at Fintech Forward 2026 and stated financial services contribute over 17% of Bahrain’s GDP. Official page: [Tamkeen — Fintech Forward 2026](https://www.tamkeen.bh/en/fintech-2026/).
  Writers may also cite other Bahrain programs only after opening an official source. Note HQ-abroad-but-Bahraini-founded cases explicitly without mislabelling `hqCity`. Bahrain’s startup set is smaller than KSA/UAE; if a candidate will not verify, swap rather than stall.

## 3. Evidence rules

- NEVER invent numbers/names/dates. `amountRaised` / `valuation` / `founded` only from citable sources; otherwise OMIT the frontmatter key (only `amountSource`/`valuationSource` may carry the literal `MISSING`).
- Each idea: >= 1 INSPECTED EN source `{title, url}` — open the body via fetch, snippets are not evidence (AR source optional). Prefer primary (company blog, filings, accelerator page, reputable press). Idea-stage: founder/accelerator pages count; funding expected `MISSING`.
- Per idea capture: problem solved, how they do it, pain points, how they make money, >= 1 inspected EN source, self-written `summaryAr`.
- `summaryAr`: one-sentence MSA Arabic summary per idea, self-translated when sources are EN-only.
- Replacement policy: if a candidate won't verify (no openable source, unprovable closure), swap it for a citable alternative in the same slot and record the swap — never stall the batch.

## 4. Schema plan (expanded set, KSA default)

Base: `title, summary, tags, featured, publishedAt, company, country, sector, stage, founded, amountRaised, amountSource, valuation, valuationSource, status, coreProblem, whyItWorked, challenges, sources[{title,url}], summaryAr`.
Expanded: `howItWorks, painPoints, businessModel, founders, hqCity, usersMetrics, competitors, license, vision2030Fit` (Bahrain strategy fit), `investors`.
All fields optional except `title, summary, tags, featured, publishedAt` — check `src/content.config.ts` + `src/pages/idea/[...slug].astro` first; only use supported fields.
`status` in `operating|acquired|closed|failed|idea`. Slug = kebab company name. `tags` must include `bahrain`. `country: "Bahrain"`.

Conventions: reuse existing tags from `src/lib/tagAr.ts`; keep tag spelling identical across files sharing a sector (`ecommerce`, never `e-commerce`). Canonical country tag: `bahrain`.

Writer body sections: `## The problem / ## How it works / ## Pain points / ## Business model / ## Challenges / ## Funding / ## Latest — <Mon YYYY>` (dated items only, no invented dates).

Lede rule (never break): `title` + `summary` state THE IDEA in English (what the company does/is), never the fundraise or latest news — funding lives in `## Funding` / `## Latest` only. `summaryAr` is the same idea in MSA Arabic.

## 5. Output format

Files directly (table-first research FAILED 3× — do not use it). Agents research AND write `src/content/ideas/<slug>.md` with disjoint slug sets (2–3 each). Complete = files delivered with omissions, never held back for missing fields.

## 6. Tag discipline (same change as idea files — do not edit `tagAr.ts` before `go`)

- NEW tag `bahrain` must add its Arabic title (`البحرين`), flag (`🇧🇭`), and country-map entries in `src/lib/tagAr.ts` (`tagArMap`, `countryTags`, `countryFlagMap`, `countryEnMap`) in the same change as the idea files, or the tag renders English-only. Re-read `tagAr.ts` immediately before editing (a parallel batch may have rewritten it).
- Do not add per-country colors; country cards on `/tags` use one uniform accent.
- Keep tag spelling identical across files sharing a sector (one tag page per sector — never `sportstech` next to `sports-tech`). Canonical: `ecommerce` (NOT `e-commerce`).

## 7. Execution plan (after `go`)

1. Workflow: 5–6 writer-agents × 2–3 startups each (disjoint slugs). Each writer-agent READS `AGENTS.md` + this brief + `src/content.config.ts` + one good example file (e.g. `src/content/ideas/wealthsimple.md` for operating, `zilingo.md` for closed, `geo-therm.md` for idea-stage), then researches (search + OPEN every cited source body) AND writes its own files. Est. ~5-6 agents, ~10-20 min for 16 ideas.
2. Parent verify: file-count check, tag discipline, lede spot-checks (2–3), `npm run build` green (repo has NO test harness — build is the gate). Never commit/push unless explicitly asked.
3. Quotas enforced by the parent at the end, not by a synthesizer agent.
4. Until the user says `go`: no startup research, no idea files, no `tagAr.ts` edits, no build, no commit/push.

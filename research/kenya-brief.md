# Kenya Brief — Nebula (16 slots)

Locked 2026-12-24. See `AGENTS.md` for the reusable flow.
User locked: country=Kenya, slots=16, news window=RELAXED, quotas=KSA-style 16.

**WAIT for user's `go` before any research or idea-file writes.**

## 1. Scope

- Country: Kenya (`country: "Kenya"`, tag `kenya` — NEW tag, see §6)
- News window: RELAXED 2026-12-24 — any date is fine, ideas first. Prefer the freshest citable item per startup and record its date in `## Latest — <Mon YYYY>`; never invent dates.
- Slots: 16 ideas total.
- Worktree: `/Users/noor/Projects/nebula-kenya` on branch `kenya-ideas`, based on `origin/main` (`90322cc`).

## 2. Diversity quotas (must all hold)

- Group A (sector mix, max 2 per sector): fintech/payments, e-commerce/marketplace/retail-tech, logistics/supply-chain, agritech/agrifood, healthtech, edtech, energy/climate, mobility, AI/SaaS, proptech, gaming/media, tourism/travel-tech.
- Group B (stage mix, >= 3 distinct stages): seed / Series A / Series B+ / late-stage-public / acquired / closed. Idea-stage slots also count toward stage diversity.
- Group C (outcome mix): 13 operating/acquired + exactly 1 `closed`/`failed` with `challenges` filled + 2 paper-stage (`status: idea`, funding expected `MISSING`).
- Kenya lens: at least 4 ideas with explicit Kenya strategy fit in `vision2030Fit` (reused as the batch country's strategy fit). Confirmed official programs (open the body; do not invent extra program names):
  - **Kenya Vision 2030** — official long-term development blueprint. Homepage states the aim of a globally competitive, prosperous nation. Pillars shown on the official site: Economic, Social, Political, plus Foundations & Enablers (infrastructure, energy, ICT, reforms). MTP IV (2023–2027, in progress) is described as the Bottom-Up Economic Transformation Agenda (BETA) for inclusive growth. Official site: [Kenya Vision 2030](https://vision2030.go.ke/).
  - **Digital Superhighway** — Ministry of Information, Communications and the Digital Economy flagship; described as a pillar of BETA. Official pages: [Digital Superhighway: Powering Kenya’s Blue Economy](https://ict.go.ke/digital-superhighway-powering-kenyas-blue-economy) (1 June 2025) and [Government Accelerates Digital Superhighway Implementation](https://ict.go.ke/government-accelerates-digital-superhighway-implementation) (4 September 2026). The September 2026 page states the programme is aimed at expanding digital connectivity and digital-transformation infrastructure, and that it is central to growing Kenya’s technology industry from $7 billion to $100 billion.
  - **Konza Technopolis** — official homepage: a flagship project of Kenya Vision 2030; purpose-built smart city and special economic zone for technology, innovation, and investment, spanning over 5,000 acres in Machakos County, with a national data centre among planned facilities. Official site: [Konza Technopolis Development Authority](https://konza.go.ke/).
  Writers may also cite other Kenya programs only after opening an official source. Prefer Kenyan-founded or Kenya-HQ companies. A foreign company that only expanded into Kenya does not count as a Kenya idea. Note HQ-abroad-but-Kenyan-founded cases explicitly without mislabelling `hqCity`. Nigeria already covers West African fintech; keep Kenya ideas Kenya-rooted rather than pan-African HQs with a Nairobi office.

## 3. Evidence rules

- NEVER invent numbers/names/dates. `amountRaised` / `valuation` / `founded` only from citable sources; otherwise OMIT the frontmatter key (only `amountSource`/`valuationSource` may carry the literal `MISSING`).
- Each idea: >= 1 INSPECTED EN source `{title, url}` — open the body via fetch, snippets are not evidence (AR source optional). Prefer primary (company blog, filings, accelerator page, reputable press). Idea-stage: founder/accelerator pages count; funding expected `MISSING`.
- Per idea capture: problem solved, how they do it, pain points, how they make money, >= 1 inspected EN source, self-written `summaryAr`.
- `summaryAr`: one-sentence MSA Arabic summary per idea, self-translated when sources are EN-only.
- Replacement policy: if a candidate won't verify (no openable source, unprovable closure), swap it for a citable alternative in the same slot and record the swap — never stall the batch.

## 4. Schema plan (expanded set, KSA default)

Base: `title, summary, tags, featured, publishedAt, company, country, sector, stage, founded, amountRaised, amountSource, valuation, valuationSource, status, coreProblem, whyItWorked, challenges, sources[{title,url}], summaryAr`.
Expanded: `howItWorks, painPoints, businessModel, founders, hqCity, usersMetrics, competitors, license, vision2030Fit` (Kenya strategy fit), `investors`.
All fields optional except `title, summary, tags, featured, publishedAt` — check `src/content.config.ts` + `src/pages/idea/[...slug].astro` first; only use supported fields.
`status` in `operating|acquired|closed|failed|idea`. Slug = kebab company name. `tags` must include `kenya`. `country: "Kenya"`.

Conventions: reuse existing tags from `src/lib/tagAr.ts`; keep tag spelling identical across files sharing a sector (`ecommerce`, never `e-commerce`). Canonical country tag: `kenya`.

Writer body sections: `## The problem / ## How it works / ## Pain points / ## Business model / ## Challenges / ## Funding / ## Latest — <Mon YYYY>` (dated items only, no invented dates).

Lede rule (never break): `title` + `summary` state THE IDEA in English (what the company does/is), never the fundraise or latest news — funding lives in `## Funding` / `## Latest` only. `summaryAr` is the same idea in MSA Arabic.

## 5. Output format

Files directly (table-first research FAILED 3× — do not use it). Agents research AND write `src/content/ideas/<slug>.md` with disjoint slug sets (2–3 each). Complete = files delivered with omissions, never held back for missing fields.

## 6. Tag discipline (same change as idea files — do not edit `tagAr.ts` before `go`)

- NEW tag `kenya` must add its Arabic title (`كينيا`), flag (`🇰🇪`), and country-map entries in `src/lib/tagAr.ts` (`tagArMap`, `countryTags`, `countryFlagMap`, `countryEnMap`) in the same change as the idea files, or the tag renders English-only. Re-read `tagAr.ts` immediately before editing (a parallel batch may have rewritten it).
- Do not add per-country colors; country cards on `/tags` use one uniform accent.
- Keep tag spelling identical across files sharing a sector (one tag page per sector — never `sportstech` next to `sports-tech`). Canonical: `ecommerce` (NOT `e-commerce`).

## 7. Execution plan (after `go`)

1. Workflow: 5–6 writer-agents × 2–3 startups each (disjoint slugs). Each writer-agent READS `AGENTS.md` + this brief + `src/content.config.ts` + one good example file (e.g. `src/content/ideas/wealthsimple.md` for operating, `zilingo.md` for closed, `geo-therm.md` for idea-stage), then researches (search + OPEN every cited source body) AND writes its own files. Est. ~5-6 agents, ~10-20 min for 16 ideas.
2. Parent verify: file-count check, tag discipline, lede spot-checks (2–3), `npm run build` green (repo has NO test harness — build is the gate). Never commit/push unless explicitly asked.
3. Quotas enforced by the parent at the end, not by a synthesizer agent.
4. Until the user says `go`: no startup research, no idea files, no `tagAr.ts` edits, no build, no commit/push.

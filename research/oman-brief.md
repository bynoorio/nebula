# Oman Brief — Nebula (16 slots)

Locked 2026-12-24. See `AGENTS.md` for the reusable flow.
User locked: country=Oman, slots=16, news window=RELAXED, quotas=KSA-style 16.

**WAIT for user's `go` before any research or idea-file writes.**

## 1. Scope

- Country: Oman (`country: "Oman"`, tag `oman` — NEW tag, see §6)
- News window: RELAXED 2026-12-24 — any date is fine, ideas first. Prefer the freshest citable item per startup and record its date in `## Latest — <Mon YYYY>`; never invent dates.
- Slots: 16 ideas total.

## 2. Diversity quotas (must all hold)

- Group A (sector mix, max 2 per sector): fintech/payments, e-commerce/marketplace/retail-tech, logistics/supply-chain, agritech/agrifood/food-security, healthtech, edtech, energy/climate, mobility, AI/SaaS, tourism/travel-tech, proptech, gaming/media.
- Group B (stage mix, >= 4 distinct stages): idea, seed, Series A, Series B+, late-stage-public/acquired, closed.
- Group C (outcome mix): 13 operating/acquired + exactly 1 `closed`/`failed` with `challenges` filled + 2 paper-stage (`status: idea`, funding expected `MISSING`).
- Oman lens: at least 4 ideas with explicit Oman strategy fit in `vision2030Fit` (reused as the batch country's strategy fit). Confirmed official programs (open the body; do not invent extra program names):
  - **Oman Vision 2040** — national development guide for 2021–2040. Four pillars on the official English homepage: People and Society; Economy and Development (competitive, productive, diversified economy driven by the private sector); Sustainable Environment; Governance and Institutional Performance. Official site: [Oman Vision 2040](https://www.oman2040.om/en/). Health is an official Vision 2040 priority ([Health priority in Oman Vision 2040](https://www.oman2040.om/en/news/health-priority-in-oman-vision-2040-qualitative-transformations-towards-a-sustainable-health-system/), 19 April 2026). Key projects named on the official homepage include Sultan Haitham City, Manah 1 and Manah 2 solar power plants, and Duqm Refinery.
  - **National Program for Digital Economy** — MTCIT program aligned to Oman Vision 2040. Three pillars: accelerating the transition to digital smart government; enhancing the digital society; enabling business digitalization. Focus areas: data centres and cloud; cybersecurity industry; 4th Industrial Revolution technologies; digital content; attracting foreign digital investments. Official pages: [overview](https://prod.mtcit.gov.om/ITAPortal/Pages/Page.aspx?NID=292618&PID=200398), [pillars](https://prod.mtcit.gov.om/ITAPortal/Pages/Page.aspx?NID=292618&PID=200474), [focus areas](https://prod.mtcit.gov.om/ITAPortal/Pages/Page.aspx?NID=292618&PID=200455).
  Writers may also cite other Oman programs only after opening an official source. Note HQ-abroad-but-Omani-founded cases explicitly without mislabelling `hqCity`.

## 3. Evidence rules

- NEVER invent numbers/names/dates. `amountRaised` / `valuation` / `founded` only from citable sources; otherwise OMIT the frontmatter key (only `amountSource`/`valuationSource` may carry the literal `MISSING`).
- Each idea: >= 1 INSPECTED EN source `{title, url}` — open the body via fetch, snippets are not evidence (AR source optional). Prefer primary (company blog, filings, accelerator page, reputable press). Idea-stage: founder/accelerator pages count; funding expected `MISSING`.
- Per idea capture: problem solved, how they do it, pain points, how they make money, >= 1 inspected EN source, self-written `summaryAr`.
- `summaryAr`: one-sentence MSA Arabic summary per idea, self-translated when sources are EN-only.
- Replacement policy: if a candidate won't verify (no openable source, unprovable closure), swap it for a citable alternative in the same slot and record the swap — never stall the batch.

## 4. Schema plan (expanded set, KSA default)

Base: `title, summary, tags, featured, publishedAt, company, country, sector, stage, founded, amountRaised, amountSource, valuation, valuationSource, status, coreProblem, whyItWorked, challenges, sources[{title,url}], summaryAr`.
Expanded: `howItWorks, painPoints, businessModel, founders, hqCity, usersMetrics, competitors, license, vision2030Fit` (Oman strategy fit), `investors`.
All fields optional except `title, summary, tags, featured, publishedAt` — check `src/content.config.ts` + `src/pages/idea/[...slug].astro` first; only use supported fields.
`status` in `operating|acquired|closed|failed|idea`. Slug = kebab company name. `tags` must include `oman`. `country: "Oman"`.

Conventions: reuse existing tags from `src/lib/tagAr.ts`; keep tag spelling identical across files sharing a sector (`ecommerce`, never `e-commerce`). Canonical country tag: `oman`.

Writer body sections: `## The problem / ## How it works / ## Pain points / ## Business model / ## Challenges / ## Funding / ## Latest — <Mon YYYY>` (dated items only, no invented dates).

Lede rule (never break): `title` + `summary` state THE IDEA in English (what the company does/is), never the fundraise or latest news — funding lives in `## Funding` / `## Latest` only. `summaryAr` is the same idea in MSA Arabic.

## 5. Output format

Files directly (table-first research FAILED 3× — do not use it). Agents research AND write `src/content/ideas/<slug>.md` with disjoint slug sets (2–3 each). Complete = files delivered with omissions, never held back for missing fields.

## 6. Tag discipline (same change as idea files — do not edit `tagAr.ts` before `go`)

- NEW tag `oman` must add its Arabic title (`عُمان`), flag (`🇴🇲`), and country-map entries in `src/lib/tagAr.ts` (`tagArMap`, `countryTags`, `countryFlagMap`, `countryEnMap`) in the same change as the idea files, or the tag renders English-only. Re-read `tagAr.ts` immediately before editing (a parallel batch may have rewritten it).
- Do not add per-country colors; country cards on `/tags` use one uniform accent.
- Keep tag spelling identical across files sharing a sector (one tag page per sector — never `sportstech` next to `sports-tech`). Canonical: `ecommerce` (NOT `e-commerce`).

## 7. Execution plan (after `go`)

1. Workflow: 5–6 writer-agents × 2–3 startups each (disjoint slugs). Each writer-agent READS `AGENTS.md` + this brief + `src/content.config.ts` + one good example file (e.g. `src/content/ideas/wealthsimple.md` for operating, `zilingo.md` for closed, `geo-therm.md` for idea-stage), then researches (search + OPEN every cited source body) AND writes its own files. Est. ~5-6 agents, ~10-20 min for 16 ideas.
2. Parent verify: file-count check, tag discipline, lede spot-checks (2–3), `npm run build` green (repo has NO test harness — build is the gate). Never commit/push unless explicitly asked.
3. Quotas enforced by the parent at the end, not by a synthesizer agent.
4. Until the user says `go`: no startup research, no idea files, no `tagAr.ts` edits, no build, no commit/push.

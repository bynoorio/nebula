# South Africa Brief — Nebula (16 slots)

Locked 2026-12-24. See `AGENTS.md` for the reusable flow.
User locked: country=South Africa, slots=16, news window=RELAXED, quotas=KSA-style 16.

**WAIT for user's `go` before any research or idea-file writes.**

## 1. Scope

- Country: South Africa (`country: "South Africa"`, tag `south-africa` — NEW tag, see §6)
- News window: RELAXED 2026-12-24 — any date is fine, ideas first. Prefer the freshest citable item per startup and record its date in `## Latest — <Mon YYYY>`; never invent dates.
- Slots: 16 ideas total.
- Worktree: `/Users/noor/Projects/nebula-south-africa` on branch `south-africa-ideas`, based on `origin/main` (`37174be`, Kenya batch #11).

## 2. Diversity quotas (must all hold)

- Group A (sector mix, max 2 per sector): fintech/payments/insurtech, e-commerce/marketplace/retail-tech, logistics/supply-chain, agritech/agrifood, healthtech, edtech, energy/climate, mobility, AI/SaaS, proptech, gaming/media, manufacturing/mining-tech.
- Group B (stage mix, >= 3 distinct stages): seed / Series A / Series B+ / late-stage-public / acquired / closed. Idea-stage slots also count toward stage diversity.
- Group C (outcome mix): 13 operating/acquired + exactly 1 `closed`/`failed` with `challenges` filled + 2 paper-stage (`status: idea`, funding expected `MISSING`).
- South Africa lens: at least 4 ideas with explicit South Africa strategy fit in `vision2030Fit` (reused as the batch country's strategy fit). Confirmed official programs (open the body; do not invent extra program names):
  - **National Development Plan 2030 (NDP)** — official long-term plan. DPME page: a plan to unite South Africans, unleash the energies of its citizens, grow an inclusive economy, build capabilities, and enhance the capability of the state. Official PDF states the aim to eliminate poverty and reduce inequality by 2030, and calls for a larger innovation system, affordable broadband, and reliable energy. Official pages: [DPME — National Development Plan](https://www.dpme.gov.za/publications/ndp/Pages/default.aspx), [gov.za — NDP 2030](https://www.gov.za/documents/other/national-development-plan-2030-our-future-make-it-work-15-aug-2012), [NDP PDF](https://www.gov.za/sites/default/files/gcis_document/201409/ndp-2030-our-future-make-it-workr.pdf).
  - **South Africa Connect (SA Connect)** — national broadband policy published 6 December 2013. Gives expression to the NDP vision of a seamless information infrastructure by 2030 that underpins a connected information society and a more inclusive knowledge economy. Official gazette PDF: [South Africa Connect: Creating Opportunities, Ensuring Inclusion](https://www.gov.za/sites/default/files/gcis_document/201409/37119gon953.pdf).
  - **Technology Innovation Agency (TIA)** — entity of the Department of Science, Technology and Innovation. Mandate (Act 26 of 2008): promote the development and exploitation, in the public interest, of discoveries, inventions, innovations and improvements, and support the State in stimulating technological innovation to improve economic growth and quality of life. Homepage: help innovators move from concept to impact. Funding instruments inspected include Seed Fund, Technology Development Fund, Commercialisation Support Fund, Grassroots Innovation Programme, Technology Acquisition and Deployment Fund, and Industry Matching Fund. Official pages: [TIA homepage](https://www.tia.org.za/), [Our mandate](https://www.tia.org.za/who-we-are/our-mandate/), [Funding solutions](https://www.tia.org.za/funding-instruments/).
  - **DSTI Innovation Fund** — piloted in 2021 by the Department of Science, Technology and Innovation. Catalyses high-tech SME growth, de-risks early-stage SME creation, and drives public–private co-investment. Official statement (21 Feb 2025): DSTI had invested R917.2 million via TIA, PIC, and the SASME Fund, supporting 12 VC firms and around 96 technology enterprises. Official page: [Science, Technology and Innovation on Innovation Fund](https://www.gov.za/news/media-statements/science-technology-and-innovation-innovation-fund-21-feb-2025).
  Writers may also cite other South Africa programs only after opening an official source. Do **not** treat a South African Startup Act as enacted law — as of the sources opened for this brief, it remains a proposed/advocacy track. Prefer South African-founded or South Africa-HQ companies. A foreign company that only expanded into South Africa does not count as a South Africa idea. Nigeria already covers West African fintech and Kenya covers East Africa; keep South Africa ideas South Africa-rooted rather than pan-African HQs with a Johannesburg or Cape Town office. Note HQ-abroad-but-South-African-founded cases explicitly without mislabelling `hqCity`.

## 3. Evidence rules

- NEVER invent numbers/names/dates. `amountRaised` / `valuation` / `founded` only from citable sources; otherwise OMIT the frontmatter key (only `amountSource`/`valuationSource` may carry the literal `MISSING`).
- Each idea: >= 1 INSPECTED EN source `{title, url}` — open the body via fetch, snippets are not evidence (AR source optional). Prefer primary (company blog, filings, accelerator page, reputable press). Idea-stage: founder/accelerator pages count; funding expected `MISSING`.
- Per idea capture: problem solved, how they do it, pain points, how they make money, >= 1 inspected EN source, self-written `summaryAr`.
- `summaryAr`: one-sentence MSA Arabic summary per idea, self-translated when sources are EN-only.
- Replacement policy: if a candidate won't verify (no openable source, unprovable closure), swap it for a citable alternative in the same slot and record the swap — never stall the batch.

## 4. Schema plan (expanded set, KSA default)

Base: `title, summary, tags, featured, publishedAt, company, country, sector, stage, founded, amountRaised, amountSource, valuation, valuationSource, status, coreProblem, whyItWorked, challenges, sources[{title,url}], summaryAr`.
Expanded: `howItWorks, painPoints, businessModel, founders, hqCity, usersMetrics, competitors, license, vision2030Fit` (South Africa strategy fit), `investors`.
All fields optional except `title, summary, tags, featured, publishedAt` — check `src/content.config.ts` + `src/pages/idea/[...slug].astro` first; only use supported fields.
`status` in `operating|acquired|closed|failed|idea`. Slug = kebab company name. `tags` must include `south-africa`. `country: "South Africa"`.

Conventions: reuse existing tags from `src/lib/tagAr.ts`; keep tag spelling identical across files sharing a sector (`ecommerce`, never `e-commerce`). Canonical country tag: `south-africa`.

Writer body sections: `## The problem / ## How it works / ## Pain points / ## Business model / ## Challenges / ## Funding / ## Latest — <Mon YYYY>` (dated items only, no invented dates).

Lede rule (never break): `title` + `summary` state THE IDEA in English (what the company does/is), never the fundraise or latest news — funding lives in `## Funding` / `## Latest` only. `summaryAr` is the same idea in MSA Arabic.

## 5. Output format

Files directly (table-first research FAILED 3× — do not use it). Agents research AND write `src/content/ideas/<slug>.md` with disjoint slug sets (2–3 each). Complete = files delivered with omissions, never held back for missing fields.

## 6. Tag discipline (same change as idea files — do not edit `tagAr.ts` before `go`)

- NEW tag `south-africa` must add its Arabic title (`جنوب أفريقيا`), flag (`🇿🇦`), and country-map entries in `src/lib/tagAr.ts` (`tagArMap`, `countryTags`, `countryFlagMap`, `countryEnMap`) in the same change as the idea files, or the tag renders English-only. Re-read `tagAr.ts` immediately before editing (a parallel batch may have rewritten it).
- Do not add per-country colors; country cards on `/tags` use one uniform accent.
- Keep tag spelling identical across files sharing a sector (one tag page per sector — never `sportstech` next to `sports-tech`). Canonical: `ecommerce` (NOT `e-commerce`).

## 7. Execution plan (after `go`)

1. Workflow: 5–6 writer-agents × 2–3 startups each (disjoint slugs). Each writer-agent READS `AGENTS.md` + this brief + `src/content.config.ts` + one good example file (e.g. `src/content/ideas/wealthsimple.md` for operating, `zilingo.md` for closed, `geo-therm.md` for idea-stage), then researches (search + OPEN every cited source body) AND writes its own files. Est. ~5-6 agents, ~10-20 min for 16 ideas.
2. Parent verify: file-count check, tag discipline, lede spot-checks (2–3), `npm run build` green (repo has NO test harness — build is the gate). Never commit/push unless explicitly asked.
3. Quotas enforced by the parent at the end, not by a synthesizer agent.
4. Until the user says `go`: no startup research, no idea files, no `tagAr.ts` edits, no build, no commit/push.

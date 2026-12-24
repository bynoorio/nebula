# Algeria Brief — Nebula (16 slots)

Locked 2026-12-24. See `AGENTS.md` for the reusable flow.
User locked: country=Algeria, slots=16, news window=RELAXED, quotas=KSA-style 16.

**WAIT for user's `go` before any research or idea-file writes.**

## 1. Scope

- Country: Algeria (`country: "Algeria"`, tag `algeria` — NEW tag, see §6)
- News window: RELAXED 2026-12-24 — any date is fine, ideas first. Prefer the freshest citable item per startup and record its date in `## Latest — <Mon YYYY>`; never invent dates.
- Slots: 16 ideas total.
- Worktree: `/Users/noor/Projects/nebula-algeria` on branch `algeria-ideas`, based on `origin/main` (`37174be`).

## 2. Diversity quotas (must all hold)

- Group A (sector mix, max 2 per sector): fintech/payments, e-commerce/marketplace/retail-tech, logistics/supply-chain, agritech/agrifood, healthtech, edtech, energy/climate, mobility, AI/SaaS, proptech, gaming/media, tourism/travel-tech.
- Group B (stage mix, >= 3 distinct stages): seed / Series A / Series B+ / late-stage-public / acquired / closed. Idea-stage slots also count toward stage diversity.
- Group C (outcome mix): 13 operating/acquired + exactly 1 `closed`/`failed` with `challenges` filled + 2 paper-stage (`status: idea`, funding expected `MISSING`).
- Algeria lens: at least 4 ideas with explicit Algeria strategy fit in `vision2030Fit` (reused as the batch country's strategy fit). Confirmed official programs (open the body; do not invent extra program names):
  - **Digital Algeria 2030** — National Strategy for Digital Transformation 2025–2030, issued by the High Commission for Digitalization under the Presidency. Vision: a continental leader in digital transformation through high-quality connectivity for all, fully digitized public services, and a national digital economy that creates wealth, while preserving the social dimension. Five axes: Basic ICT Infrastructure; Human Capital, Training and R&D; Digital Governance; Digital Economy; Digital Society. Digital Economy goals inspected in the official English PDF include cutting cash for transactions above 500,000 DZD, digital technology reaching 20% of GDP, 80% of SMEs/SMIs using digital systems, 100,000 companies/startups in the digital field, 50 digital leaders, USD 500 million in ICT exports, and USD 1 billion in digital FDI. Official PDF: [SNTN-En.pdf](https://www.hcn.dz/SNTN-En.pdf). Official site: [High Commission for Digitalization](https://www.hcn.dz/).
  - **startup.dz / Algeria Disrupt** — national startup portal of the Ministry of Knowledge Economy, Startups and Micro-Enterprises. Algeria Disrupt is described as the legal and regulatory frame to promote startups, introducing a public startup fund and the A-Venture accelerator. Labels: `startup`, `projet innovant` (pre-company), `incubateur`, and `Scale up`. Startup-label criteria on the portal: company age ≤ 8 years; innovative products/services; growth potential; turnover cap set by the national committee; ≥ 50% of capital held by natural persons, approved investment funds, or other labelled startups; ≤ 250 employees. The startup label is a passport to state facilities including tax exemptions. Official pages: [startup.dz](https://startup.dz/), [Pour les startups](https://startup.dz/pour-les-startups/), [label startup](https://startup.dz/pour-obtenir-et-renouveler-label-startup/).
  - **Algerian Startup Fund (ASF)** — public venture-capital company that finances labelled startups with equity and quasi-equity; created by the startups ministry and six public banks. Official page: [ASF — Startup.dz](https://startup.dz/asf/).
  - **Algeria Venture (A-Venture)** — public accelerator network offering coaching, training, calls for projects, and a path to ASF and other public or private funds. Official page: [Algeria Venture — Startup.dz](https://startup.dz/algeria-venture/).
  Writers may also cite other Algeria programs only after opening an official source. Prefer Algerian-founded or Algeria-HQ companies. A foreign company that only expanded into Algeria does not count as an Algeria idea. Note HQ-abroad-but-Algerian-founded cases explicitly without mislabelling `hqCity`. Morocco and Tunisia already cover neighbouring Maghreb batches; keep Algeria ideas Algeria-rooted. Algeria’s visible startup set is thinner than Morocco or Tunisia; if a candidate will not verify, swap rather than stall. French or Arabic pages are useful extras; each idea still needs ≥ 1 inspected EN source.

## 3. Evidence rules

- NEVER invent numbers/names/dates. `amountRaised` / `valuation` / `founded` only from citable sources; otherwise OMIT the frontmatter key (only `amountSource`/`valuationSource` may carry the literal `MISSING`).
- Each idea: >= 1 INSPECTED EN source `{title, url}` — open the body via fetch, snippets are not evidence (AR or FR source optional). Prefer primary (company blog, filings, accelerator page, reputable press). Idea-stage: founder/accelerator/label pages count; funding expected `MISSING`.
- Per idea capture: problem solved, how they do it, pain points, how they make money, >= 1 inspected EN source, self-written `summaryAr`.
- `summaryAr`: one-sentence MSA Arabic summary per idea, self-translated when sources are EN-only (or FR-only).
- Replacement policy: if a candidate won't verify (no openable source, unprovable closure), swap it for a citable alternative in the same slot and record the swap — never stall the batch.

## 4. Schema plan (expanded set, KSA default)

Base: `title, summary, tags, featured, publishedAt, company, country, sector, stage, founded, amountRaised, amountSource, valuation, valuationSource, status, coreProblem, whyItWorked, challenges, sources[{title,url}], summaryAr`.
Expanded: `howItWorks, painPoints, businessModel, founders, hqCity, usersMetrics, competitors, license, vision2030Fit` (Algeria strategy fit), `investors`.
All fields optional except `title, summary, tags, featured, publishedAt` — check `src/content.config.ts` + `src/pages/idea/[...slug].astro` first; only use supported fields.
`status` in `operating|acquired|closed|failed|idea`. Slug = kebab company name. `tags` must include `algeria`. `country: "Algeria"`.

Conventions: reuse existing tags from `src/lib/tagAr.ts`; keep tag spelling identical across files sharing a sector (`ecommerce`, never `e-commerce`). Canonical country tag: `algeria`.

Writer body sections: `## The problem / ## How it works / ## Pain points / ## Business model / ## Challenges / ## Funding / ## Latest — <Mon YYYY>` (dated items only, no invented dates).

Lede rule (never break): `title` + `summary` state THE IDEA in English (what the company does/is), never the fundraise or latest news — funding lives in `## Funding` / `## Latest` only. `summaryAr` is the same idea in MSA Arabic.

## 5. Output format

Files directly (table-first research FAILED 3× — do not use it). Agents research AND write `src/content/ideas/<slug>.md` with disjoint slug sets (2–3 each). Complete = files delivered with omissions, never held back for missing fields.

## 6. Tag discipline (same change as idea files — do not edit `tagAr.ts` before `go`)

- NEW tag `algeria` must add its Arabic title (`الجزائر`), flag (`🇩🇿`), and country-map entries in `src/lib/tagAr.ts` (`tagArMap`, `countryTags`, `countryFlagMap`, `countryEnMap`) in the same change as the idea files, or the tag renders English-only. Re-read `tagAr.ts` immediately before editing (a parallel batch may have rewritten it).
- Do not add per-country colors; country cards on `/tags` use one uniform accent.
- Keep tag spelling identical across files sharing a sector (one tag page per sector — never `sportstech` next to `sports-tech`). Canonical: `ecommerce` (NOT `e-commerce`).

## 7. Execution plan (after `go`)

1. Workflow: 5–6 writer-agents × 2–3 startups each (disjoint slugs). Each writer-agent READS `AGENTS.md` + this brief + `src/content.config.ts` + one good example file (e.g. `src/content/ideas/wealthsimple.md` for operating, `zilingo.md` for closed, `geo-therm.md` for idea-stage), then researches (search + OPEN every cited source body) AND writes its own files. Est. ~5-6 agents, ~10-20 min for 16 ideas.
2. Parent verify: file-count check, tag discipline, lede spot-checks (2–3), `npm run build` green (repo has NO test harness — build is the gate). Never commit/push unless explicitly asked.
3. Quotas enforced by the parent at the end, not by a synthesizer agent.
4. Until the user says `go`: no startup research, no idea files, no `tagAr.ts` edits, no build, no commit/push.

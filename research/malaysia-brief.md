# Malaysia Brief — Nebula (16 slots)

Locked 2026-12-24. See `AGENTS.md` for the reusable flow.
User locked: country=Malaysia, slots=16, news window=RELAXED, quotas=KSA-style 16.

**WAIT for user's `go` before any research or idea-file writes.**

## 1. Scope

- Country: Malaysia (`country: "Malaysia"`, tag `malaysia` — NEW tag, see §6)
- News window: RELAXED 2026-12-24 — any date is fine, ideas first. Prefer the freshest citable item per startup and record its date in `## Latest — <Mon YYYY>`; never invent dates.
- Slots: 16 ideas total.
- Worktree: `/Users/noor/Projects/nebula-malaysia` on branch `malaysia-ideas`, based on `origin/main` (`5ce2288`, Mexico batch #9).

## 2. Diversity quotas (must all hold)

- Group A (sector mix, max 2 per sector): fintech/payments (incl. Islamic digital finance), e-commerce/marketplace/retail-tech, logistics/supply-chain, agritech/agrifood/food-security, healthtech, edtech, energy/climate, mobility, AI/SaaS, proptech, gaming/media/digital content, manufacturing/E&E/semiconductors.
- Group B (stage mix, >= 3 distinct stages): seed / Series A / Series B+ / late-stage-public / acquired / closed. Idea-stage slots also count toward stage diversity.
- Group C (outcome mix): 13 operating/acquired + exactly 1 `closed`/`failed` with `challenges` filled + 2 paper-stage (`status: idea`, funding expected `MISSING`).
- Malaysia lens: at least 4 ideas with explicit Malaysia strategy fit in `vision2030Fit` (reused as the batch country's strategy fit). Confirmed official programs (open the body; do not invent extra program names):
  - **Ekonomi MADANI: Memperkasa Rakyat** — launched 27 July 2023. Two focuses: restructure the economy so Malaysia leads in Asia, and raise quality of life for all Malaysians. Three teras: Menaikkan Siling (incl. digital-and-innovation industry, regional MSME champions, Islamic-economy leadership); Tatakelola Baik; Menaikkan Lantai. Official booklet: [Ekonomi MADANI Memperkasa Rakyat](https://malaysiamadani.gov.my/wp-content/uploads/2024/08/Booklet-Program-Madani-Rakyat_vFinalv4.pdf). The 27 July 2023 speech names NETR and NIMP 2030 as follow-on policies under this kerangka: [ucapan PDF](https://malaysiamadani.gov.my/storage/2023/07/Ucapan-Ekonomi-MADANI-230727-FINAL-2.0-2.pdf).
  - **Malaysia Digital 2030 (MD2030)** — MyDIGITAL Corporation action plan to accelerate AI adoption across government, industry, and society toward an inclusive, sustainable AI nation by 2030. Official homepage targets include digital economy at 30% of GDP by 2030. Official site: [mydigital.gov.my](https://www.mydigital.gov.my/). Predecessor blueprint (inspected): [Malaysia Digital Economy Blueprint](https://www.mydigital.gov.my/wp-content/uploads/2023/08/Malaysia-Digital-Economy-Blueprint_ENG.pdf) — MyDIGITAL aspires to a digitally driven, high-income nation and regional digital-economy lead; six thrusts include public-sector digital transformation, economic competitiveness through digitalisation, digital infrastructure, talent, inclusive digital society, and a trusted/secure/ethical digital environment.
  - **Malaysia Digital (MD)** — MDEC national strategic initiative. Aims: drive digital adoption; grow local tech companies into Malaysian champions; attract high-value digital investments. Nine promoted sectors: Digital Agriculture, Digital Services, Digital Cities, Digital Health, Digital Finance, Digital Trade, Digital Content, Digital Tourism, Islamic Digital Economy. Official page: [MDEC — Malaysia Digital](https://www.mdec.my/en/malaysiadigital).
  - **New Industrial Master Plan 2030 (NIMP 2030)** — MITI industrial policy for manufacturing and manufacturing-related services through 2030. Four missions on the official FAQ: Advance economic complexity; Tech up for a digitally vibrant nation; Push for Net Zero; Safeguard economic security and inclusivity. Official site: [nimp2030.gov.my](https://nimp2030.gov.my/); FAQ: [NIMP 2030 FAQ](https://nimp2030.gov.my/index.php/pages/view/60?mid=456).
  - **Malaysia Startup Ecosystem Roadmap (SUPER) 2021–2030** — MOSTI roadmap to a Top 20 global startup ecosystem by 2030, with 16 interventions across funding, talent, innovation, policies & regulations, and market environment. Cradle implements SUPER. Official pages: [MOSTI SUPER PDF](https://www.mosti.gov.my/wp-content/uploads/repository/penerbitan/2021/%28SUPER%29%20Malaysia%20Startup%20Ecosystem%20Roadmap%202021-2030.pdf), [Cradle SUPER](https://www.cradle.com.my/super/).
  - **National Energy Transition Roadmap (NETR)** — Ministry of Economy roadmap from a fossil-fuel economy toward a high-value green economy. Six levers: energy efficiency, renewable energy, hydrogen, bioenergy, green mobility, and CCUS. Official PDF: [NETR](https://ekonomi.gov.my/sites/default/files/2023-08/National%20Energy%20Transition%20Roadmap.pdf).
  Writers may also cite other Malaysia programs only after opening an official source. Prefer Malaysian-founded or Malaysia-HQ companies. A foreign company that only expanded into Malaysia does not count as a Malaysia idea. Grab is Singapore-HQ on this site's Singapore batch — do not file Grab as a Malaysia idea. Note HQ-abroad-but-Malaysian-founded cases explicitly without mislabelling `hqCity`.

## 3. Evidence rules

- NEVER invent numbers/names/dates. `amountRaised` / `valuation` / `founded` only from citable sources; otherwise OMIT the frontmatter key (only `amountSource`/`valuationSource` may carry the literal `MISSING`).
- Each idea: >= 1 INSPECTED EN source `{title, url}` — open the body via fetch, snippets are not evidence (MS/AR source optional). Prefer primary (company blog, filings, accelerator page, reputable press). Idea-stage: founder/accelerator pages count; funding expected `MISSING`.
- Per idea capture: problem solved, how they do it, pain points, how they make money, >= 1 inspected EN source, self-written `summaryAr`.
- `summaryAr`: one-sentence MSA Arabic summary per idea, self-translated when sources are EN-only or MS-only.
- Replacement policy: if a candidate won't verify (no openable source, unprovable closure), swap it for a citable alternative in the same slot and record the swap — never stall the batch.

## 4. Schema plan (expanded set, KSA default)

Base: `title, summary, tags, featured, publishedAt, company, country, sector, stage, founded, amountRaised, amountSource, valuation, valuationSource, status, coreProblem, whyItWorked, challenges, sources[{title,url}], summaryAr`.
Expanded: `howItWorks, painPoints, businessModel, founders, hqCity, usersMetrics, competitors, license, vision2030Fit` (Malaysia strategy fit), `investors`.
All fields optional except `title, summary, tags, featured, publishedAt` — check `src/content.config.ts` + `src/pages/idea/[...slug].astro` first; only use supported fields.
`status` in `operating|acquired|closed|failed|idea`. Slug = kebab company name. `tags` must include `malaysia`. `country: "Malaysia"`.

Conventions: reuse existing tags from `src/lib/tagAr.ts`; keep tag spelling identical across files sharing a sector (`ecommerce`, never `e-commerce`). Canonical country tag: `malaysia`. Existing sector tags already in `tagAr.ts` include `semiconductors`, `manufacturing`, `islamic` is NOT present — do not invent `islamic` unless adding its Arabic title in the same `tagAr.ts` change; prefer `fintech` for Islamic digital finance unless a new tag is truly needed.

Writer body sections: `## The problem / ## How it works / ## Pain points / ## Business model / ## Challenges / ## Funding / ## Latest — <Mon YYYY>` (dated items only, no invented dates).

Lede rule (never break): `title` + `summary` state THE IDEA in English (what the company does/is), never the fundraise or latest news — funding lives in `## Funding` / `## Latest` only. `summaryAr` is the same idea in MSA Arabic.

## 5. Output format

Files directly (table-first research FAILED 3× — do not use it). Agents research AND write `src/content/ideas/<slug>.md` with disjoint slug sets (2–3 each). Complete = files delivered with omissions, never held back for missing fields.

## 6. Tag discipline (same change as idea files — do not edit `tagAr.ts` before `go`)

- NEW tag `malaysia` must add its Arabic title (`ماليزيا`), flag (`🇲🇾`), and country-map entries in `src/lib/tagAr.ts` (`tagArMap`, `countryTags`, `countryFlagMap`, `countryEnMap`) in the same change as the idea files, or the tag renders English-only. Re-read `tagAr.ts` immediately before editing (a parallel batch may have rewritten it).
- Do not add per-country colors; country cards on `/tags` use one uniform accent.
- Keep tag spelling identical across files sharing a sector (one tag page per sector — never `sportstech` next to `sports-tech`). Canonical: `ecommerce` (NOT `e-commerce`).

## 7. Execution plan (after `go`)

1. Workflow: 5–6 writer-agents × 2–3 startups each (disjoint slugs). Each writer-agent READS `AGENTS.md` + this brief + `src/content.config.ts` + one good example file (e.g. `src/content/ideas/wealthsimple.md` for operating, `zilingo.md` for closed, `geo-therm.md` for idea-stage), then researches (search + OPEN every cited source body) AND writes its own files. Est. ~5-6 agents, ~10-20 min for 16 ideas.
2. Parent verify: file-count check, tag discipline, lede spot-checks (2–3), `npm run build` green (repo has NO test harness — build is the gate). Never commit/push unless explicitly asked.
3. Quotas enforced by the parent at the end, not by a synthesizer agent.
4. User said `go` on 2026-12-24. Writer swaps recorded: NexaBiotech and Janus Digital were commercial rather than paper-stage, so idea slots became BiofusionPlus (`biofusionplus.md`) and NeoGuard (`neoguard.md`). No other swaps.

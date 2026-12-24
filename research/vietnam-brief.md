# Vietnam Brief — Nebula (16 slots)

Locked 2026-12-24. See `AGENTS.md` for the reusable flow.
User locked: country=Vietnam, slots=16, news window=RELAXED, quotas=KSA-style 16.

User said `go` on 2026-12-24. The 16 idea files are written, `vietnam` is mapped in `src/lib/tagAr.ts`, and `npm run build` is green. Coolmate was dropped so ecommerce stayed at the max-2 sector cap.

## 1. Scope

- Country: Vietnam (`country: "Vietnam"`, tag `vietnam` — NEW tag, see §6)
- News window: RELAXED 2026-12-24 — any date is fine, ideas first. Prefer the freshest citable item per startup and record its date in `## Latest — <Mon YYYY>`; never invent dates.
- Slots: 16 ideas total.
- Worktree: `/Users/noor/Projects/nebula-vietnam` on branch `vietnam-ideas`, based on `origin/main` (`37174be`, Kenya batch #11).

## 2. Diversity quotas (must all hold)

- Group A (sector mix, max 2 per sector): fintech/payments, e-commerce/marketplace/retail-tech, logistics/supply-chain, agritech/agrifood/food-security, healthtech, edtech, energy/climate, mobility, AI/SaaS, proptech, gaming/media/digital content, manufacturing/semiconductors.
- Group B (stage mix, >= 3 distinct stages): seed / Series A / Series B+ / late-stage-public / acquired / closed. Idea-stage slots also count toward stage diversity.
- Group C (outcome mix): 13 operating/acquired + exactly 1 `closed`/`failed` with `challenges` filled + 2 paper-stage (`status: idea`, funding expected `MISSING`).
- Vietnam lens: at least 4 ideas with explicit Vietnam strategy fit in `vision2030Fit` (reused as the batch country's strategy fit). Confirmed official programs (open the body; do not invent extra program names):
  - **Socio-Economic Development Strategy 2021–2030** — official ten-year strategy. Theme: arouse national development aspirations and develop quickly and sustainably on the basis of science, technology, innovation, and digital transformation; by 2030 a developing country with modern industry and upper-middle income; by 2045 a developed, high-income country. Document copy opened: [Chiến lược phát triển kinh tế - xã hội 10 năm 2021-2030](https://extranet.who.int/cpcd/sites/default/files/public_file_repository/VNM_Vietnam_Ten-year-Socio-Economic-Development-Strategy_2021-2030.pdf).
  - **National Digital Transformation Program (Decision 749/QĐ-TTg, 3 June 2020)** — dual goal of digital government, digital economy, and digital society, plus Vietnamese digital-technology enterprises able to go global. 2030 targets on the opened text include digital economy at 30% of GDP and Vietnam in the top 50 on e-government (EGDI). English text opened: [Decision 749/QĐ-TTg](https://english.luatvietnam.vn/decision-no-749-qd-ttg-on-approving-the-national-digital-transformation-program-until-2025-with-a-vision-184241-doc1.html). Vietnamese original opened: [thuvienphapluat Decision 749](https://thuvienphapluat.vn/van-ban/EN/Cong-nghe-thong-tin/Decision-749-QD-TTg-2020-introducing-program-for-national-digital-transformation/445317/tieng-anh.aspx).
  - **National Digital Transformation Strategy 2026–2030, vision to 2045 (Decision 1266/QĐ-TTg, 14 July 2026)** — successor strategy. Opened PDF states 2030 targets including digital-economy size of at least 30% of GDP, support for at least 500,000 SMEs to go digital, and Vietnam in the top 50 on e-government/digital government. Pillars named: digital institutions, digital infrastructure, digital data, digital platforms, digital human resources, and digital-technology enterprises. Make in Viet Nam products, platforms, and services are prioritised. Opened PDF: [Decision 1266/QĐ-TTg](https://baohiemxahoi.gov.vn/content/tintuc/Lists/News/Attachments/26848/1266_qd-ttg_1-signed.signed.pdf). Decision 1266 itself cites the earlier program “đến năm 2025, định hướng đến năm 2030”.
  - **Make in Viet Nam** — Ministry page opened 15 January 2025: Make in Viet Nam means created in Vietnam, designed in Vietnam, made in Vietnam, produced in Vietnam, and by Vietnamese enterprises; described as an action slogan and a spirit of self-reliance, mastering applications and mastering technology. Official page: [MST — Make in Viet Nam forum](https://mst.gov.vn/lam-chu-cong-nghe-so-lam-chu-qua-trinh-chuyen-doi-so-viet-nam-bang-doanh-nghiep-cong-nghe-so-viet-nam-197250115170014462.htm).
  - **Digital Technology Industry Development Program 2026–2030, vision 2045 (Decision 840/QĐ-TTg)** — MST article opened 16 May 2026: 2030 targets include digital-technology industry revenue of at least USD 300 billion, at least 100,000 digital-technology enterprises, and more than 3 million high-quality workers; strategic fields named include AI, semiconductors, big data, cloud, blockchain, IoT, and Make in Viet Nam digital platforms. Official page: [MST — 300 tỷ USD vào năm 2030](https://mst.gov.vn/phat-trien-cong-nghiep-cong-nghe-so-viet-nam-dat-muc-tieu-300-ty-usd-vao-nam-2030-197260516143518481.htm).
  - **National Innovation Center (NIC)** — official VNIC page: NIC is under the Ministry of Finance, established by Decision 1269/QĐ-TTg dated 2 October 2019; campuses listed at NIC Hà Nội and NIC Hòa Lạc (Hòa Lạc Hi-Tech Park). The same page describes the National Innovation Fund (VNIF), the NIC Hòa Lạc incubation complex, and accelerator programs including NIC Scale X. Official page: [vnic.nic.gov.vn](https://vnic.nic.gov.vn/). `nic.gov.vn` and `nic.gov.vn/en/` returned empty bodies when opened and are not treated as inspected evidence.
  - **National Green Growth Strategy 2021–2030, vision to 2050 (Decision 1658/QĐ-TTg)** — official English translation on the Government portal: green growth as a way to sustainable development and toward a carbon-neutral economy; 2030 targets include renewable energy at 15–20% of total primary energy supply and digital economy at 30% of GDP. Official page: [National Green Growth Strategy](https://en.baochinhphu.vn/national-green-growth-strategy-for-2021-2030-vision-towards-2050-11142515.htm).
  Writers may also cite other Vietnam programs only after opening an official source. Prefer Vietnamese-founded or Vietnam-HQ companies. A foreign company that only expanded into Vietnam does not count as a Vietnam idea. Grab is Singapore-HQ on this site's Singapore batch — do not file Grab as a Vietnam idea. Note HQ-abroad-but-Vietnamese-founded cases explicitly without mislabelling `hqCity`. Indonesia, Malaysia, and Singapore already cover neighbouring SEA ecosystems; keep Vietnam ideas Vietnam-rooted.

## 3. Evidence rules

- NEVER invent numbers/names/dates. `amountRaised` / `valuation` / `founded` only from citable sources; otherwise OMIT the frontmatter key (only `amountSource`/`valuationSource` may carry the literal `MISSING`).
- Each idea: >= 1 INSPECTED EN source `{title, url}` — open the body via fetch, snippets are not evidence (VI/AR source optional). Prefer primary (company blog, filings, accelerator page, reputable press). Idea-stage: founder/accelerator pages count; funding expected `MISSING`.
- Per idea capture: problem solved, how they do it, pain points, how they make money, >= 1 inspected EN source, self-written `summaryAr`.
- `summaryAr`: one-sentence MSA Arabic summary per idea, self-translated when sources are EN-only or VI-only.
- Replacement policy: if a candidate won't verify (no openable source, unprovable closure), swap it for a citable alternative in the same slot and record the swap — never stall the batch.

## 4. Schema plan (expanded set, KSA default)

Base: `title, summary, tags, featured, publishedAt, company, country, sector, stage, founded, amountRaised, amountSource, valuation, valuationSource, status, coreProblem, whyItWorked, challenges, sources[{title,url}], summaryAr`.
Expanded: `howItWorks, painPoints, businessModel, founders, hqCity, usersMetrics, competitors, license, vision2030Fit` (Vietnam strategy fit), `investors`.
All fields optional except `title, summary, tags, featured, publishedAt` — check `src/content.config.ts` + `src/pages/idea/[...slug].astro` first; only use supported fields.
`status` in `operating|acquired|closed|failed|idea`. Slug = kebab company name. `tags` must include `vietnam`. `country: "Vietnam"`.

Conventions: reuse existing tags from `src/lib/tagAr.ts`; keep tag spelling identical across files sharing a sector (`ecommerce`, never `e-commerce`). Canonical country tag: `vietnam`. Existing sector tags already in `tagAr.ts` include `semiconductors`, `manufacturing`, `gaming`, `fintech`, `payments`.

Writer body sections: `## The problem / ## How it works / ## Pain points / ## Business model / ## Challenges / ## Funding / ## Latest — <Mon YYYY>` (dated items only, no invented dates).

Lede rule (never break): `title` + `summary` state THE IDEA in English (what the company does/is), never the fundraise or latest news — funding lives in `## Funding` / `## Latest` only. `summaryAr` is the same idea in MSA Arabic.

## 5. Output format

Files directly (table-first research FAILED 3× — do not use it). Agents research AND write `src/content/ideas/<slug>.md` with disjoint slug sets (2–3 each). Complete = files delivered with omissions, never held back for missing fields.

## 6. Tag discipline (same change as idea files — do not edit `tagAr.ts` before `go`)

- NEW tag `vietnam` must add its Arabic title (`فيتنام`), flag (`🇻🇳`), and country-map entries in `src/lib/tagAr.ts` (`tagArMap`, `countryTags`, `countryFlagMap`, `countryEnMap`) in the same change as the idea files, or the tag renders English-only. Re-read `tagAr.ts` immediately before editing (a parallel batch may have rewritten it).
- Do not add per-country colors; country cards on `/tags` use one uniform accent.
- Keep tag spelling identical across files sharing a sector (one tag page per sector — never `sportstech` next to `sports-tech`). Canonical: `ecommerce` (NOT `e-commerce`).

## 7. Execution plan (after `go`)

1. Workflow: 5–6 writer-agents × 2–3 startups each (disjoint slugs). Each writer-agent READS `AGENTS.md` + this brief + `src/content.config.ts` + one good example file (e.g. `src/content/ideas/wealthsimple.md` for operating, `zilingo.md` for closed, `geo-therm.md` for idea-stage), then researches (search + OPEN every cited source body) AND writes its own files. Est. ~5-6 agents, ~10-20 min for 16 ideas.
2. Parent verify: file-count check, tag discipline, lede spot-checks (2–3), `npm run build` green (repo has NO test harness — build is the gate). Never commit/push unless explicitly asked.
3. Quotas enforced by the parent at the end, not by a synthesizer agent.
4. Until the user says `go`: no startup research, no idea files, no `tagAr.ts` edits, no build, no commit/push.

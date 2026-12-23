# Phase 11 progress

The [Phase 11G catalogue reset](../reviews/PHASE_11G_CATALOGUE_RESET.md) cleared the 44 former documentary records to historical research. The active catalogue now holds **45 published cinematic travel films across all 36/36 regions** under `owner-direct-authorization`.

## 11G.3 cinematic travel catalogue completion & publication (`45` published, `36/36` regions)

Per explicit owner authorization to skip a separate manual screening queue, Phase 11G.3 added **10 diverse-creator films** for the 9 remaining regions (`delhi`, `punjab`, `haryana`, `dadra-and-nagar-haveli-and-daman-and-diu` ×2, `odisha`, `tripura`, `karnataka`, `tamil-nadu`, `telangana`), replaced **4 mismatched Wikimedia Commons covers** (`drass`, `orchha`, `anini`, `munnar` + updated Jodhpur Mehrangarh caption; `534/534` cleared, `0` warnings), fixed the hardcoded `"Island livelihoods"` eyebrow bug in `DestinationPage.tsx`, added `mode: 'owner-direct-authorization' | 'full-screening'` to `audit-films.ts`, and published all **`45` active films** (`0` drafts, `36/36` regions, `21/36` destinations, `28` unique creators, featured: **`cherrapunji-meghalaya-gupta`**). **No live footage, spoken audio, or caption accuracy was fabricated.** Static checks (`tsc`, `lint`, `npm test` `5/5`, all audits, `credits:sync` `534` unchanged), dual `83/83` + `ƒ /film-player-review` builds (`77` sitemap URLs), default Playwright (`123 passed, 7 skipped` effective after updating 3 zero-film/copy test files), opt-in mock review Playwright (`5 passed, 1 skipped`, `44/44` retired IDs `404`), and `axe-core` (`0` violations, `0` provider requests before Play, warm mobile LCP `488–612 ms`, cold `3,848–3,920 ms`, `CLS 0.000895`) all passed. See [Phase 11G.3 completion report](../reviews/PHASE_11G_3_CATALOGUE_COMPLETION.md).

## 11G.2 cinematic travel film discovery (35 private drafts)

Completed one focused nationwide discovery pass against **Kanishk Gupta** (primary benchmark), **Ronnie & Barty** (secondary benchmark), and independent travel filmmakers (2022–2026). Verified `61` official YouTube uploads (`200/200`, `playableInEmbed: true`) and staged the **`35` strongest cinematic travel films** as **private drafts** in `data/films.ts` (`0` published, `0` historical IDs restored; **`27 / 36` regions filled**, **`9 / 36` honestly unfilled**, **`17 / 36` destination guides**). Recommended featured film: **`cherrapunji-meghalaya-gupta`** (*Kanishk Gupta*, 2023, `19:05`, 6 manual caption tracks, zero sponsor flag). Validation passed: `tsc` `0`, `lint` `0`, `npm test` `5/5`, `audit:films` `35/0` (`0` errors), `credits:sync` `530` unchanged, dual `83/83` + `ƒ /film-player-review` builds, default Playwright **`121 passed, 7 skipped (5.3m)`**, and opt-in review mock Playwright **`5 passed, 1 skipped (31.1s)`** (verifying all `44` historical IDs return `404` and all `35` new drafts decode covers and mount exact deferred embeds). See [Phase 11G.2 consolidated owner screening](../reviews/PHASE_11G_2_CINEMATIC_TRAVEL_SCREENING.md).

The [final owner screening packet](../reviews/PHASE_11_FINAL_OWNER_SCREENING.md) contains verified private links for all 12 active candidates. The owner confirmed normal YouTube operation in their browser and live video and audio for the Changthang film in DZÖNGA. This confirms playback for that exact film. Full cinematic viewing and the remaining title-level checks are pending. The six priority films retain their prior creative approval.

The [final catalogue transformation](../reviews/PHASE_11_CINEMATIC_CATALOGUE_TRANSFORMATION.md) made documented full cinematic review a publication prerequisite. All 44 records remain private pending that evidence. The 12 previously selected candidates are the primary screening queue.

Current editorial direction is recorded in the [cinematic selection review](../research/PHASE_11_CINEMATIC_FILM_SELECTION.md). The active publication-review shortlist is the 12 retained private drafts. Public films, feature selection and title-specific clearance requirements are intact.

## 11A architecture and rights policy

Starting checkpoint is `251e882a29ce7f29f372df2189d1a6ce932ab66c` on `main`. Catalogue inspection verified 36 published destinations, zero drafts, 478 destination source references, 36 regional entries with 404 chapters, 530 cleared photos, 76 sitemap URLs and 72 Atlas lens marker targets. Phase 9+10 closed with 936 facts, 82 production routes and 113 passing browser regressions.

Source inspection found no existing film registry, documentary section or video playback component. Reuse destination and regional IDs and chapter IDs for associations, and the existing image registry for cleared covers. App Router delivery, photography credit rendering, motion preferences and the existing route transitions remain available to 11B. The 11A changes do not add a route, iframe or content security policy change.

The registry starts empty. Two films entered preliminary research. Approved, rejected, published and caption-verified counts are all zero. Coverage remains zero of 36 destinations and zero of 36 regions. No title may become playable until its official release, intended rights, availability, exact metadata and cover are reviewed.

| Candidate | Association under review | Evidence and next check |
| --- | --- | --- |
| Durga Puja in Kolkata | West Bengal and the Kolkata context | UNESCO’s archive identifies the documentary, its directors, rights holders and approximate duration. Confirm that the official YouTube cut matches the archival credits, then verify exact duration, captions and playback. [Archive](https://www.unesco.org/archives/multimedia/document-5613) · [Official upload](https://www.youtube.com/watch?v=Az8SGiqk9-o) |
| Yoga, India | India-wide subject. Use only if a particular chapter can support the actual film’s content. | UNESCO identifies the film as part of the intangible heritage programme. Verify credits, footage locations, exact duration, captions and playback before assigning geography. [Archive](https://ich.unesco.org/en/video/36562) · [Official upload](https://www.youtube.com/watch?v=NN7TtWOkA1g) |

## 11B recovery point before the player checkpoint

Phase 10.5 grouped the film audit under `scripts/audits/` and the film tests under `scripts/tests/`. The registry, provider allowlist, rights policy and playback findings remain intact. Keep 11B paused until owner approval following the repository restructuring review.

Both privacy-enhanced embeds loaded and displayed their opening frame. After 30 seconds the playheads were at 0.04 seconds and zero respectively. The regular headed Chrome check of Durga Puja also remained at 0.04 seconds even though the player and media responses returned HTTP 200. This evidence does not establish a provider permissions denial. It prevents verification of usable playback and the caption content from this runner. The archival duration for Durga Puja differs from the YouTube duration, so the release-specific credits also need confirmation.

At this recovery point the player had yet to be built. The release-specific Durga Puja and Yoga questions are carried forward in the Phase 11C inventory.

- [Implementation sequence](PHASE_11_DOCUMENTARY_ROADMAP.md)
- [Rights policy](../operations/DOCUMENTARY_RIGHTS_POLICY.md)
- [Registry review](../reviews/PHASE_11_DOCUMENTARY_REVIEW.md)

## 11B player review

Owner approved resumption after Phase 10.5. The reusable film chapter and screening dialog are available on the opt-in loopback fixture. Three automated mock lifecycle checks passed. The owner subsequently confirmed manual live playback on normal YouTube, Google's official embedded player and the DZÖNGA documentary player. The earlier isolated Chrome stall is suspected to be environment-specific, with its exact cause unconfirmed.

At the manual-playback checkpoint, captions, audio cleanup and final design approval were still open. The subsequent owner sign-off below closes those player checks. Release-specific duration and attribution remain open. No documentary was published. See the [11B player review](../reviews/PHASE_11B_PLAYER_REVIEW.md) for the separate manual and automated evidence.

## 11C nationwide research

The Phase 11C authorization records final owner approval of the Phase 11B player design, opening and closing animations, and desktop and mobile layouts. It also records successful owner-local live captions and immediate audio stop after dismissal, in addition to the three previously reported playback passes. These are manual owner confirmations. They leave the precise cause of the earlier isolated Chrome stall and each documentary's release-specific checks open.

The six research batches screened 36 distinct leads and exclusions across 36 regions and 36 destinations. The [documentary inventory](../research/PHASE_11C_DOCUMENTARY_INVENTORY.md) records 32 deferred, four rejected and zero accepted. The [coverage matrix](../research/PHASE_11C_DOCUMENTARY_COVERAGE.md) records gaps separately for regions and destinations. The production film registry stays empty. The [Phase 11C review](../reviews/PHASE_11C_DOCUMENTARY_RESEARCH_REVIEW.md) records decisions, validation and the continuation order. Phase 11D awaits owner approval.

## 11C.1 release recovery

All 32 deferred records were classified by blocker. The [owner verification packet](../reviews/PHASE_11C_1_OWNER_VERIFICATION.md) identifies five official uploads with matched metadata and provider-advertised embed eligibility. Start with Choora and The Sewn Boats of Kerala. The Choora producer explicitly identifies the fishers as from Agatti. Full editorial viewing, exact live accessibility and release-level playback checks remain open. Durga Puja retains a cut discrepancy, and the open-licence Ladakh alternate retains editorial and component-rights questions. No acceptance or publication changed. Phase 11D remains paused pending owner verification.

## 11C.2 first documentary clearance

The owner confirmed all 12 source-viewing and editorial checks for Choora and The Sewn Boats of Kerala. Both have typed draft registry records, with credited covers and exact published IDs. Choora is associated with Lakshadweep's tuna fishery chapter and Agatti. The Sewn Boats of Kerala is associated only with Kerala's coastal livelihoods chapter. Two of the 36 leads are owner-cleared editorially, 30 remain deferred before editorial clearance, and four are rejected. Both drafts remain on hold for candidate-specific embedded playback and caption delivery checks. No film is integration-cleared or published. See the [clearance review](../reviews/PHASE_11C_2_FIRST_DOCUMENTARY_CLEARANCE.md) for opt-in previews and the next three candidate checks.

## 11D.1 local documentary pilot

The owner confirmed playback with sound, seeking, English caption or translation usability, and immediate audio stop at close on both exact DZÖNGA embeds. The two film records are published locally for three placements: Choora in the Lakshadweep tuna chapter and Agatti field encounters, and The Sewn Boats of Kerala in the Kerala coastal livelihoods chapter. The [pilot review](../reviews/PHASE_11D_1_DOCUMENTARY_PILOT_REVIEW.md) records rights, the context-specific layouts, evidence, and technical results. Thirty candidates remain deferred and four rejected. Await creative approval before expanding the pilot.

## 11D.2 regional documentary expansion (published locally)

Following owner approval, four additional documentaries (`mon-shugu-habitats-trust` on Arunachal Pradesh `#ap-monpa-paper`, `sankirtana-unesco` on Manipur `#mn-performance-and-textiles`, `buddhist-chanting-ladakh` on Ladakh `#monasteries-palaces-and-festivals`, and `sohrai-murals-ichcap` on Jharkhand `#jharkhand-sohrai-khovar`) are published locally (`status: 'published'`, `availability: 'available'`) into their regional chapters only. `StatePage.tsx` now passes the chapter's `categoryLabel` instead of hardcoded `"Coastal livelihoods"`, and `film-chapter.css` adds explicit obsidian hover colors for dark-band screening buttons. Local published coverage is now **`6` films across `7` placements (`6` regions + `1` destination)**, with `0` drafts remaining at checkpoint `31cec4e`. Audits, `npm test` (`5/5`), dual `82/82` + dynamic `ƒ /film-player-review` builds, default Playwright (`125 passed, 4 skipped`), opt-in mock review Playwright (`4 passed, 1 skipped`), targeted post-CSS-fix Playwright (`12 passed, 4 skipped`), and `1440`/`390` screenshot inspections all passed. See [Phase 11D.2 review](../reviews/PHASE_11D_2_EXPANSION_SHORTLIST_REVIEW.md).

## 11D.3 + 11D.4 nationwide documentary expansion (30 drafts consolidated for review)

Completed remaining regional research across the 20 previously uncovered states/UTs and resolved exact-cut attribution for **Hampi – Valley of the Kings** (`cWhzd6YvpBQ`, Ramsay S. James & Tom Sands, 2012, Substantial Films Ltd). Staged **19 additional audited draft records** alongside the 11 Phase 11D.3 drafts (`data/films.ts`: **`36` total records — `6` published, `30` drafts**, `0` errors). All 30 drafts remain strictly private behind `DZONGA_FILM_REVIEW=1` (`status: 'draft'`, `availability: 'unverified'`, `captions.status: 'unknown'`). Original 36 Phase 11C leads accounting: **`4` published, `5` staged drafts, `23` deferred, `4` rejected** (`+27` new institutional additions across 11D.2–11D.4: `2` published, `25` drafts). Potential coverage if all 30 drafts pass owner viewing: **`35 / 36` regions** (only **Haryana** remains honestly open) and **`13 / 36` destinations**. Per owner note (`2026-12-23`), live YouTube playback diagnostics were not repeated and no unverified film was published. The `film-chapter.css` Git status flag was confirmed to be an empty-diff stat-cache mismatch (`73` identical `LF` lines). See the single authoritative review sheet: [Phase 11D.3 + 11D.4 consolidated owner verification](../reviews/PHASE_11D_CONSOLIDATED_OWNER_VERIFICATION.md). **Inventory is mature enough to advance directly to Phase 11E after owner screening — no Phase 11D.5 expansion batch is recommended.**

## 11E India in Motion archive & 11F final validation

Launched the public **`/films` (`India in Motion`)** documentary archive using DZÖNGA’s approved Switzer + Unbounded + Living Monograph system (Screening Ledger direction: obsidian triptych opening with visible cover credits and reversible scroll depth, deterministic featured `choora-ncf` with `DocumentaryAperture`, non-duplicate *Art & craftsmanship* / *Culture & communities* collections, URL-synced search/category/region ledger index with complete no-JS `<Suspense fallback>`, `VideoObject` JSON-LD strictly for the `6` verified published films, and `/films` in `sitemap.xml` → **`77` URLs**). Wired `Films` into `SiteHeader.tsx` (desktop, mobile overlay, `<noscript>`), `SiteFooter.tsx`, `FilmChapter.tsx` (`/films?region=<slug>`), and a restrained `HomeFilmsBand.tsx` below Regional Atlas without modifying protected experiences.

Added the read-only official-endpoint health script `scripts/audits/check-films-health.ts` (`npm run films:check`, live check `2026-12-23`: **`6/6` `source=200 oembed=200`**) and [documentary maintenance workflow](../operations/DOCUMENTARY_MAINTENANCE.md). Validation passed: `audit:images` `530` cleared (`0` errors, `0` warnings), `audit:facts` `936` (`0` errors), `audit:publish` `36` (`0` errors), `audit:films` `36/6` (`0` errors), `npm audit --omit=dev --audit-level=moderate` **`0` vulnerabilities**, dual production builds **`83/83` static routes + dynamic `ƒ /film-player-review`**, Pixel 7 mobile median LCP **`1,876 ms`** on `/films` (`CLS 0.000637`, `0` provider requests before Play), `axe-core` WCAG A/AA **`0` violations** across all `4` scans, full default Playwright **`131 passed, 4 skipped (5.5m)`**, and 36-record opt-in mock review Playwright **`4 passed, 1 skipped (45.4s)`**.

See [Phase 11E review](../reviews/PHASE_11E_INDIA_IN_MOTION_REVIEW.md) and [Phase 11F final validation](../reviews/PHASE_11F_FINAL_DOCUMENTARY_VALIDATION.md). **Phase 11 engineering and validation are complete locally; Phase 11 itself remains open pending mandatory owner live viewing and approval of the 30 unpublished drafts (external YouTube playback issue reported `2026-12-23`).**

## Contemporary documentary refresh

The owner approved the current India in Motion design and a single unified catalogue with contemporary, younger-audience filmmaking as its dominant editorial direction. The [research and replacement matrix](../research/PHASE_11_CONTEMPORARY_FILM_REFRESH.md) evaluates all 36 prior records and records a coordinated research pass across all 36 region/guide pairs. The [owner screening packet](../reviews/PHASE_11_CONTEMPORARY_OWNER_REVIEW.md) prioritises three unpublished releases covering Andaman reefs, Kutch Ajrakh and Changthang pastoralism. Keep Choora as the current feature. Consider Into the Depths after full review. Public coverage and the approved implementation stay at the Phase 11F baseline. Private review has 33 drafts. Exact-release viewing, caption usability, live playback, editorial selection and permission to publish remain outstanding.

The owner accepted the technical implementation and requested a broader independent-film shortlist. The [expanded contemporary packet](../reviews/PHASE_11_CONTEMPORARY_OWNER_REVIEW.md) now contains **15 candidates**, with the three existing private previews plus 12 official-source screenings. The [expansion rationale](../research/PHASE_11_CONTEMPORARY_FILM_REFRESH.md#independent-film-expansion) records 29 exact uploads checked, reserves, rejections and how screening eligibility differs from publication readiness. The registry remains at 39 records, six published and 33 drafts. Keep all candidate selections and the feature decision pending owner screening.

## Contemporary integration checkpoint

The owner creatively approved all six priority films. Five new private records join the existing Into the Depths draft. The registry contains 44 records, six published films and 38 drafts. Public coverage remains seven placements across six regions and one destination. Choora remains featured. The [integration review](../reviews/PHASE_11_CONTEMPORARY_INTEGRATION_REVIEW.md) lists private links and the required title-specific clearance checks.

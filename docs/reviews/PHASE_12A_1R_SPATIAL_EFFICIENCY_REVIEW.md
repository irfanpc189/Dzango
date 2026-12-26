# Phase 12A.1R — Sidebar and spatial efficiency

The owner approved Phase 12A.R architecture and the Phase 12A.1 Deep Forest palette. This pass compares the approved Deep Forest build on port 3451 with the spatial refinement on [port 3453](http://127.0.0.1:3453/). Both are local production previews. The shared Git base is `70206f8bc4efccfbb2f9cfa65d90b39a7b2576e9` on `main`.

## Confirmed issues and corrections

| Location | Technical cause | Correction and measured result |
| --- | --- | --- |
| Explore results, desktop | The 240 px grid track held a static, 1,668 px-tall filter panel. Every relevant ancestor had visible overflow and no transform. The panel's lower edge was 7,237 px above the viewport midway through the list at 1440 × 900, while results started 383 px from the left. | Native sticky positioning from 1024 px, a 24 px viewport inset and an independently scrollable panel. At 1440 × 900, midpoint bounds are y=24–876 with the results still at x=383. At 1024 × 480 the panel fits in 432 px. The document navigation scrolls away naturally before the filters approach the inset. At the section end the sidebar's lower edge is bounded by the results grid, clear of the footer. |
| Explore empty results, desktop | The filter column still determined grid height when the result column only held a compact message and reset button. | Cap the panel at 24 rem only when results are empty. At 1440 × 900, the filter height fell from 1,668 to 384 px while the 199 px empty message kept its size. All filters remain available by scrolling. |
| Destination “At a glance — Basics” | A shared four-column track layout reserved a blank fourth column for a group that renders at most three entries. Hampi had 328 px unused to the right of its last card at 1440 px. | Let the desktop quick-facts grid create one equal track per rendered entry. Hampi fills the available row and its grid fits in 79 px instead of 103 px at 1440. Existing two-column and single-column arrangements remain at tablet and mobile widths to preserve reading widths. The verified-facts and practical-guide grids are outside this change. |

All filter options, result order, URL state, active chips, search/sort placement and destination photography were retained. The local Lenis wheel opt-out lets the browser scroll the filter panel and hand input back to the document at the boundary. Touch uses native scrolling. No new scroll listeners or animation work were added. The small inset inside the filter panel keeps keyboard outlines within the scroller's bounds.

## Website-wide audit

The inventory contains the sitemap's 77 content routes plus the intentionally unindexed Living Atlas. It includes all 36 regional monographs, all 36 destinations, Home with Five Treasures, Explore, States, India in Motion and Credits. The browser audit checks section ranges, vertical gaps, overflow and media at 1920 × 1080, 1440 × 900, 1280 × 800, 1024 × 768, 768 × 1024, 430 × 932, 390 × 844, 360 × 800 and 320 × 640. It samples top, quarter, middle, three-quarter and bottom scroll positions. Desktop and mobile full-page captures cover representative routes. Protected interactions, menu, gallery and film dialog are covered separately by interactive checks.

- Homepage and Five Treasures use controlled open space around the introduction, large photographs and section transitions. This gives each sequence a distinct visual beat.
- States and regional reading spreads use asymmetric columns to keep text at a comfortable line length. Apparent gaps above the Assam editorial body contain the regional synopsis. Photographic interludes fill the assigned frame.
- Destination opening space includes the chapter index and synopsis. Some measurement flags in the field manual reflect factual labels and values, source disclosures and section padding. The compact quick-facts band was the confirmed abandoned desktop track.
- Living Atlas allocates space to its map, navigation and record panels. India in Motion allocates it to the photographic lead and archive controls. Its offscreen cards can be skipped in a first full-page capture due to `content-visibility: auto`. Scrolling every initially rendered card into view decoded all 18 at both desktop and mobile widths. Credits separates attribution entries for scanning.

## Evidence

Local captures are under `.cache/phase12a1r/`.

| View | Before | After |
| --- | --- | --- |
| Explore 1440 × 900, list midpoint | `before-explore-1440-middle.png` | `after-explore-1440-middle.png` |
| Explore 1440 × 900, empty results | `empty-3451.png` | `empty-3453.png` |
| Hampi, desktop quick facts | `facts-3451-1440.png` | `facts-3453-1440.png` |
| Explore 390 × 844 | `before-full-explore-390.jpg` | `after-full-explore-390.jpg` |
| Hampi, mobile quick facts | `facts-3451-390.png` | `facts-3453-390.png` |

The report's browser coverage is local Chromium, including emulated touch. Physical trackpad, physical-device and manual screen-reader verification remain open. The historical live homepage LCP outlier and existing deployment and runtime limitations are recorded in the [Deep Forest review](PHASE_12A_1_DEEP_FOREST_REVIEW.md).

## Validation results

- **Responsive:** 702 visits per build, with zero unexpected horizontal overflow, HTTP errors, console errors or failed visible image loads in the sweep. The desktop filter pane had zero internal horizontal overflow and 46–64 px clearance from the results. No measured page-height changes below 1024 px. Desktop quick-facts tracks matched the rendered entry count in all 136 checks across the 34 destinations that use the band.
- **Input:** The automated wheel test verifies independent scrolling, boundary handoff to the page, filter selection at depth, keyboard focus and footer release. Touch emulation at 1024 px moved the filter pane by 237 px while page scroll stayed at 3,000 px. The focused month control showed its visible outline within the panel. Existing tests exercise history restoration, sorting, preview switching and no-script access. Mobile tests exercise the disclosure, touch filters and empty-state reset. Reduced-motion mode retains the same native positioning.
- **Accessibility:** 36 automated axe scans of route and interaction states at 1440, 390 and 320 px returned zero violations. Screening checks used a controlled player response.
- **Regression:** 130 Playwright tests passed, with seven existing conditional skips in the default production suite. TypeScript, ESLint and all five unit suites passed.
- **Build and integrity:** 83/83 generated pages. Image, fact, publication and film audits verified 541 cleared photographs, 936 registered facts, 36 published destinations and 60 films, with zero errors. Credits dry-run left all 541 records unchanged. Six security response headers matched the Deep Forest preview, and the private film-review route returned HTTP 404.

### Matched mobile lab performance

390 × 844 CSS px at DPR 2.625, 4× CPU throttle, 1.6 Mbps down, 0.75 Mbps up and 150 ms RTT. Three cold browser contexts per route and build in alternating order, browser caches disabled and server image caches retained.

| Route | Baseline → final median LCP | Baseline → final maximum CLS |
| --- | --- | --- |
| Explore | 1.372 s → 1.380 s | 0.000521 → 0.000521 |
| Hampi | 1.128 s → 1.164 s | 0.000082 → 0.000236 |

Both routes met the local LCP and CLS targets. The small samples showed slightly higher median LCP in the final build, within the spread of individual samples. The data do not establish a performance change.

The working changes are unstaged and uncommitted. Owner approval is required before checkpointing or beginning Phase 12FND.

## Editorial scroll and spatial correction

The owner reported that the Chapter I label, Sense of place title and regional label disappeared early on Alleppey while the prose continued. The previous audit sampled page-level scroll percentages and captured full-page images. Neither method measured the heading relative to its own reading span, so a short, mid-page chapter could fall between samples.

With motion enabled at 1440 × 900, the heading group's top was 162 px at entry. In the reproduction, it moved entirely above the viewport, ending at −54 px while 375 px of its prose was still visible. The heading was a static grid item. Its four-column track remained reserved for the height of the prose. Computed transforms on the sampled heading and prose were `none`. This also reproduced with reduced motion.

The correction uses native sticky positioning with a 28 px inset at widths of at least 1024 px and heights of at least 600 px. The existing grid is the containing block, so each group starts at its original position and releases at the end of the reading spread. Navigation is already out of the viewport by chapter entry. No independent scroller, JS listener or new animation was added. The short and narrow layouts retain their existing flow.

| Pattern | Reviewed scope | Sticky group and boundary |
| --- | --- | --- |
| Destination Sense of place | 36 chapters, including Alleppey, Ladakh and Cherrapunji | Chapter label, heading and region stay together within the Sense of Place grid. |
| Regional essays | 35 spreads on 29 routes | Chapter label, heading and verified-record count stay within the corresponding claims spread. |
| Regional broadsheets | 39 spreads on 23 routes | Heading group releases after the claims, before their full-width photograph. |
| Interlude field notes | 36 spreads on 36 routes | Field-notes label and source context remain beside their claims. The panoramic interlude and caption retain their original behavior. |
| States reading room | One shared index | The full regional selector stays available beside its current preview. The index, filter behavior and preview retain their approved layout. |

Regional photo splits already used section-contained sticky positioning. Explore's filters and the Living Atlas index also had bounded behavior and retain it. Gallery layouts, photographic interludes, the introduction, Five Treasures and film screening keep their existing choreography and spacing. The evidence sweep focuses on the lifetime of a column relative to its own section. It stops treating a column as abandoned when the accompanying material has left the viewport or the composition has stacked.

### Scroll evidence

The previous spatial preview remains available on port 3453. Review [the final local preview](http://127.0.0.1:3454/) or open [Alleppey at Sense of place](http://127.0.0.1:3454/destinations/alleppey#destination-essay). Captures are in `.cache/phase12a1r-scroll/`. Matching filenames use `before-` and `after-`, with stage numbers 0 for entry, 2 for midpoint, 3 for the 75% sample, 4 for exit and 5 for the reverse midpoint.

| Composition | Representative 1440 px file suffix |
| --- | --- |
| Alleppey Sense of place | `destinations-alleppey-essence-1440-3.jpg` |
| Ladakh and Cherrapunji Sense of place | `destinations-ladakh-essence-1440-3.jpg`, `destinations-cherrapunji-essence-1440-3.jpg` |
| Tripura regional essay | `states-tripura-essay-1440-3.jpg` |
| Andhra Pradesh regional broadsheet | `states-andhra-pradesh-broadsheet-1440-3.jpg` |
| Kerala interlude field notes | `states-kerala-fieldNotes-1440-3.jpg` |
| States reading room | `states-reader-1440-3.jpg` |

The desktop evidence also includes a long Lakshadweep broadsheet heading and the mobile 390 px comparison. The fresh audit follows each spread separately through entry, 25%, 50%, 75%, exit and reverse scrolling. Physical-device and manual assistive-technology checks remain open.

### Editorial scroll validation

- The baseline and final Chromium sweeps each covered 702 route and viewport combinations. Each measured 3,888 editorial and sidebar compositions over six section-relative positions. The final run reported zero route, browser or horizontal-overflow issues. The corrected patterns accounted for 7,938 geometry samples. Their sticky bounds, responsive activation and reverse positions all passed. The computed heading widths and accompanying column geometry matched the baseline where compared.
- All 584 desktop destination and regional chapter exit checks showed the heading releasing within its own spread. The States selector could remain visible at the default page's scroll limit, where its preview was still visible. The two added Playwright tests cover the five corrected patterns, entry and reverse alignment, section boundaries, and static behavior at 390 × 844 and 1024 × 480.
- Opening the States direct-links disclosure by keyboard provided enough travel to test the selector's release. The selector and grid ended at the same viewport coordinate. Thirty-six general and ten section-scoped axe checks reported zero automated violations.
- Keyboard Enter reached and focused Alleppey's Sense of place section. Trusted wheel input reached the same y=1,676 on each build, with 345 px of the prose column still visible. The heading was fully above the viewport on the baseline and stayed at y=28–149 on the final build. Reverse wheel input and Back/Forward restored the same document scroll offsets on both builds.
- At 1024 × 600, the long Andaman and Nicobar Islands essay heading was 287 px tall and fit at y=28–315 without horizontal clipping. It returned to normal flow at 1024 × 480. The title and prose widths matched the baseline.
- The production build generated 83/83 pages. TypeScript, ESLint, five unit suites, the image, fact, publication and film audits, and the Credits dry run passed. The audits verified 541 cleared photos, 936 facts, 36 published destinations and 60 films. The Explore sticky filter test and the prior quick-facts widths remained valid.
- The full Playwright run had 131 passes, seven existing conditional skips and one introduction test timeout while other browser checks were running. The timed-out test expected the introduction's session marker. It passed 4/4 isolated reruns on the final build and 4/4 on the baseline. The exact trigger for the transient timeout is unconfirmed. Introduction code and assertions were preserved.

### Editorial scroll performance

The matched 390 × 844 mobile runs used DPR 2.625, 4× CPU throttling, 1.6 Mbps down, 0.75 Mbps up and 150 ms RTT. Three cold browser contexts per build were alternated for each route.

| Route and sample | Baseline → final median LCP | Baseline → final maximum CLS |
| --- | --- | --- |
| Alleppey | 1.848 s → 1.888 s | 0 → 0.000236 |
| Tripura first sample | 1.452 s → 1.840 s | 0 → 0 |
| Tripura follow-up with warm server image caches | 1.536 s → 1.544 s | 0 → 0.000894 |

The follow-up did not reproduce Tripura's initial median gap. All six follow-up runs used the local optimized image for LCP and verified that the mobile heading was in normal flow. The final median LCP stayed below 2.5 s on both routes and measured CLS stayed below 0.001. These local samples vary and cannot establish a field performance change.

Phase 12A.1R remains open for owner approval. The changes are unstaged and uncommitted on `main`.

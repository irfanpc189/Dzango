# Phase 8D.2C Explore creative review

## Production integration · The Expedition

The owner selected Direction C. The loopback comparison remains available as a design reference. Production Explore uses the prototype's continuous field sequence, with alternating photographic planes on desktop, a single reading order on phones, credited images, and a chapter index driven by the filtered and sorted results. Native scroll timelines map depth, yaw and heading registration to document position. Reduced motion and browsers without view timelines keep the same static chapter layout. The existing arrival preview, publication rules, URL controls, shared-photo navigation and return state remain in use.

The recovery bundle at `.cache/expedition-integration-backup/history.bundle` verified at `15ba5cc`. The backup includes 270 hash-checked paths, including the local font and uncommitted States refinements. A comparison before the documentation update found changes only in the existing Explore component and stylesheet among those backed-up files.

### Local review

Run in PowerShell and leave the preview window open:

```powershell
Set-Location 'C:\dev\DZONGA'
$env:DZONGA_LOCAL_DIST = '1'
npm run build
npm run start -- --hostname 127.0.0.1 --port 3196
```

Open [production Explore on port 3196](http://127.0.0.1:3196/explore). Choose **Browse results**, scroll through the landscape chapters and reverse direction, then search or sort to change the sequence. Open a destination and use browser Back to inspect return to the original link, URL and scroll position.

### Production validation

The full rerun passed **48 of 48** Playwright tests across nine viewports. The first run passed 47 and recorded an 18 px framing error on the existing Ladakh photographic-plates anchor. The rerun passed that assertion against the same build. Production build, TypeScript, targeted ESLint and Git whitespace checks passed. The audited build generated 50 pages and reported 108 cleared images, 173 facts and three published destinations with zero errors.

The separate recording probe checked forward and reverse chapter transforms, reduced motion and six Explore-to-Ladakh round trips per profile. Back restored the query, scroll and original result focus on all sampled trips. Mobile used Pixel 7 emulation at 390 × 844, 4× CPU slowdown, 125 ms latency and 1.6/0.75 Mbps throughput. Desktop ran locally at 1440 × 900 without throttling.

| Measure | Desktop | Throttled mobile |
| --- | ---: | ---: |
| Observed startup LCP candidate | 728 ms | 2,372 ms |
| Startup long tasks | None sampled | 274 ms and 101 ms |
| Scroll rAF interval, p95 / maximum | 16.8 / 16.8 ms | 16.8 / 33.3 ms |
| Median click to destination heading, six trips | 114 ms | 185 ms |
| First click to destination heading | 110 ms | 476 ms |
| Post-GC heap, first → sixth trip | 5.93 → 6.69 MB | 5.94 → 6.48 MB |
| Live DOM nodes, first → sixth trip | 387 → 387 | 918 → 392 |
| Event listeners, first → sixth trip | 398 → 398 | 410 → 391 |

The recorded scroll windows contained no rAF gaps over 50 ms. Mobile's longer tasks occurred during startup observation. This probe does not attribute their origin or establish compositor frame pacing. Heap grew over six trips while node and listener counts held or fell. Longer runs are needed to distinguish retained memory from warm-up. These are single-context local profiles, with physical-device performance still open.

[Desktop screenshot](../../.cache/expedition-integration-evidence/desktop.png) · [Desktop recording](../../.cache/expedition-integration-evidence/desktop.webm) · [Mobile screenshot](../../.cache/expedition-integration-evidence/mobile.png) · [Mobile recording](../../.cache/expedition-integration-evidence/mobile.webm) · [Raw measurements](../../.cache/expedition-integration-evidence/measurements.json) · [Full suite log](../../.cache/expedition-e2e-rerun.log)

The lab findings below predate the owner's selection. Production integration awaits creative review.

The three directions run in a dedicated loopback lab. The preflight bundle at `.cache/8d2c-recovery/history.bundle` verified at main checkpoint `15ba5cc`. The snapshot hash-checked 265 files, including the local Switzer binary, the hero camera correction and the uncommitted States refinements. All 265 matched after implementation and before the project-context update. The existing production preview passed the complete 48-test suite across nine viewports. The lab adds no Next.js routes or production bundle changes.

## Review the directions

From `C:\dev\DZONGA`, run:

```powershell
node --import tsx scripts/explore-lab/server.ts
```

Open the [comparison page](http://127.0.0.1:3193/). The field notes are served by the lab. Their published-destination links point to the existing preview on port 3190 by default. Set `DZONGA_PRODUCTION_PORT` to the port of an active local production preview when needed.

| Direction | What to try | Strength | Weakness |
| --- | --- | --- | --- |
| [Beyond the Horizon](http://127.0.0.1:3193/horizon) | Move forward and back or choose a named landscape. Then open its field note. | Separate photographs occupy real CSS 3D planes. Selection changes their distance and orientation in the same scene, giving destination choice a sense of approach. | The stage gives less space to secondary landscapes on phones. A larger catalogue would need a strictly bounded scene around the current selection. |
| [The Moving Archive](http://127.0.0.1:3193/archive) | Sort in reverse and use the arrows. Compare the two hinge directions and the heading aperture. | The type and photo share a stable editorial spread. The plate hinges in perspective while the heading moves across its mask. This supports quick repeat browsing. | It has less sense of geographic travel. The incoming plate carries the cut, with limited visual continuity from the outgoing photograph. |
| [The Expedition](http://127.0.0.1:3193/expedition) | Scroll down and back through the three terrains. Try a chapter jump, then filter to a single region. | Native scrolling carries a reversible 3D photograph score and alternating editorial rhythm, with the reading order intact on narrow screens. | The extended sequence takes more time to scan. Filtering to one place removes the contrast between environments. |

I recommend **Beyond the Horizon** for the next creative review. It most directly changes what selection feels like. The Moving Archive offers the strongest compact browsing composition, and The Expedition suits a future authored journey with enough material to sustain a longer sequence. Each direction merits owner review on a phone and desktop before choosing a production scope. Awwwards Honorable Mention remains the external objective.

## Interaction and rendering

All directions use published records and cleared photographs from the existing registry, with source and license links. Sharp derives three WebP widths in memory from the local originals. Each prototype supports live search, region filters, ordering, a no-results state, named choices, keyboard and touch controls and real field-note documents. Query parameters retain explicit selection and filters. Browser Back restores the previous document and scroll. The lab demonstrates the Phase 8C named-photograph handoff using same-origin cross-document View Transitions and ordinary links as the fallback. The production destination link is a separate, ordinary navigation.

Horizon uses the separated photographic planes from Phase 8B, Archive uses a directional perspective hinge and type aperture, and Expedition uses Phase 8C's native scroll timeline approach. The 3D geometry consists of documentary photo planes with perspective and depth translation. The lab uses no terrain or mandatory WebGL. Reduced motion removes camera and archive animation, prevents the scroll score, and retains direct links. The server renders the catalogue and field notes in HTML. Interactive filtering and selection require JavaScript.

## Evidence

Chrome recorded six journeys at 1440 × 900 and 390 × 844 using touch emulation for mobile. Checks covered forward and reverse input, sorting, filtering, a no-results query, a field-note visit, query and scroll restoration on Back, and reduced motion. All six reported zero horizontal overflow and zero page or HTTP errors. A non-published field-note route returned 404. This is local browser evidence. Physical devices, assistive technology, other browser engines and field performance remain open.

| Direction | Desktop | Mobile |
| --- | --- | --- |
| Horizon | [Still](../../.cache/8d2c-evidence/horizon-desktop.png) · [Recording](../../.cache/8d2c-evidence/horizon-desktop.webm) | [Still](../../.cache/8d2c-evidence/horizon-mobile.png) · [Recording](../../.cache/8d2c-evidence/horizon-mobile.webm) |
| Archive | [Still](../../.cache/8d2c-evidence/archive-desktop.png) · [Recording](../../.cache/8d2c-evidence/archive-desktop.webm) | [Still](../../.cache/8d2c-evidence/archive-mobile.png) · [Recording](../../.cache/8d2c-evidence/archive-mobile.webm) |
| Expedition | [Still](../../.cache/8d2c-evidence/expedition-desktop.png) · [Recording](../../.cache/8d2c-evidence/expedition-desktop.webm) | [Still](../../.cache/8d2c-evidence/expedition-mobile.png) · [Recording](../../.cache/8d2c-evidence/expedition-mobile.webm) |

[Comparison screenshot](../../.cache/8d2c-evidence/comparison.png) · [Raw timings](../../.cache/8d2c-evidence/results.json) · [Production regression log](../../.cache/8d2c-production.log)

The timing probe records the latest observed LCP candidate before scripted input, encoded bytes for the three photos, startup long tasks, and click-to-visible field heading. The handoff time does not include the full visual transition. These are single local samples per direction and viewport without network or CPU throttling.

| Direction | LCP candidate, desktop / mobile | Field heading, desktop / mobile | Startup long tasks, desktop / mobile |
| --- | ---: | ---: | --- |
| Horizon | 516 / 96 ms | 101 / 90 ms | 59 ms / none |
| Archive | 92 / 84 ms | 103 / 93 ms | 52 ms / none |
| Expedition | 92 / 120 ms | 96 / 94 ms | 50 / 50 ms |

Each profile requested 530,588 encoded photo bytes. A named photo animation was observed on all six field-note arrivals. Horizon's slower desktop LCP sample and the three-image startup payload deserve matched throttled repetitions before any integration. TypeScript, targeted ESLint and Git whitespace checks passed.

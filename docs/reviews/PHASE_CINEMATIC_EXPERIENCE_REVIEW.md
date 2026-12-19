# DZÖNGA — Cinematic experience review

## Baseline audit

| Route family | Observed baseline and direction |
| --- | --- |
| Homepage | The early desktop capture shows the headline on a dark surface before the shoreline is visible. Preserve the full-bleed composition and let the opening move across the photograph once it is ready. Existing forward/reverse tests cover scroll depth independently of the entrance. |
| Explore | Existing tests cover photographed preview, rapid selection, search, facets, sorting, and the shared Explore-to-destination passage with Back restoration. Use that passage as the reference when auditing other entry paths. |
| Living Atlas | Existing tests cover map keyboard movement, lens selection, touch, direct links, and focus restoration. Keep the map semantic and two-dimensional. |
| States and encyclopedia | The index provides the regional entry point. Before Stage B, all 36 routes returned 200, but only three had photographs in their arrival frames. Assam illustrates how a long text-led arrival and the ledger land before a geographic subject is established. |
| Destination monographs | The Ladakh early capture catches the picture before the title reveal. Existing tests cover distinct arrival and reversible motion. The field viewer retained focus and attribution in its baseline tests, but the opening had a hard change of scale between the plate and viewer. |
| Global navigation and supporting pages | Existing tests cover menu controls, trusted anchor interruption, restored scroll/focus, narrow text and reduced motion. Credits and the index were the slowest mobile samples in this run. |

One Chromium sample per route and device, at 1440 × 900 desktop and 390 × 844 mobile. Mobile uses 4× CPU slowdown, 150 ms latency, 1.6 Mbps down and 0.75 Mbps up. These are directional lab samples, with browser workloads overlapping, so differences between individual runs do not establish a performance trend. Baseline desktop LCP ranged from 188 to 752 ms. Mobile ranged from 1,100 to 2,572 ms, with States at 2,536 ms and Credits at 2,572 ms. All sampled routes returned 200 and recorded zero page exceptions and horizontal overflow. CLS and raw sample details are in the JSON. Interaction coverage for nine widths comes from the regression suite.

## Implemented

- The state registry explicitly selects one cleared photograph for every region. The existing three heroes keep their original assets and the 33 additions reuse cleared chapter plates. The renderer and audit enforce clearance, regional ownership and draft isolation. The archive now contains all 36 originals, including the existing Meghalaya hero recovered from Wikimedia Commons.
- The homepage uses a short, photo-ready shoreline sweep with two headline cues. The timeline uses the existing entrance layers and leaves the scroll-linked camera independent. It records a successful playback per tab and skips refresh and history arrival. The page remains usable while the photograph loads.
- Destination galleries open the fullscreen plate aperture from the geometry of the initiating photograph when the thumbnail and viewer overlap. The controls remain available during the cut. Closing, changing photographs or toggling reduced motion cancels the cut.

## Evidence and local review

- Initial captures, scroll recordings and measurements live in .cache/cinematic-audit.
- The hero crop contact sheets are contact-desktop.png and contact-mobile.png. Individual browser captures are under heroes-desktop and heroes-mobile. These use the rendered responsive image, not the original source crop.
- Later shoreline screenshots and recordings are under .cache/cinematic-audit/after. Those screenshots allow the arrival to settle.
- From C:\dev\DZONGA, use the following PowerShell commands for a local production preview of the clean build created during this phase.

```powershell
$env:DZONGA_LOCAL_DIST = '1'
npm run start -- -H 127.0.0.1 -p 3070
```

## Open work before owner review

The broader cinematic elevation remains in progress. Audit and implement shared transitions beyond the existing Explore passage, extend the gallery film direction beyond opening, and validate selective spatial integration, continuation cues and editorial pacing across the route families. Compare cold and warm arrivals in repeated runs, inspect slow and interrupted navigations and extended lifecycle cleanup, and complete physical-device and manual screen-reader review. No final creative or performance rating has been assigned.

## Validation details

- The inherited baseline passed the 69-test production Chromium suite, build, four unit suites, lint, and all content audits. Build output contained 49 prerendered routes. ESLint reported one existing warning in the private hero lab. The credits synchronization dry run reported 474 unchanged records.
- The integrated build passed TypeScript and the prebuild publication, image and fact audits. The verified counts remain 3 published destinations, 820 registered facts and 474 cleared photos. The intended diff does not include Five Treasures, the 2D map, or the destination draft data. Hashes of inherited working files match the snapshot, except StatePage.tsx where the regional hero guard was extended.
- The intermediate shoreline and regional hero profile observed 292–1,052 ms desktop LCP and 1,488–3,136 ms throttled mobile LCP. Maximum sampled CLS was 0.014564, versus 0.013653 at baseline. All 20 sampled route loads returned 200 with no page exceptions or horizontal overflow. Home, Ladakh and Credits exceeded 2.5 seconds in individual mobile samples. Those runs overlapped with browser regression and build activity. Repeated uncontended samples and optimization are still necessary before clearing the mobile performance target.
- Intermediate regression runs shared an output folder and one overlapped a build into the same output directory. Their trace ENOENTs and page timeouts do not constitute a clean regression comparison. The isolated final suite uses a separate artifact directory. The homepage intro test uses the existing JPEG as a browser fixture to exercise the eligible arrival case independently of cold AVIF encode time.

### Accessibility evidence

Six targeted axe scans covered the homepage hero, Assam hero and the open Ladakh photo viewer at 390 and 1440 px. They reported zero violations in the selected rules. Background contrast required manual review in each scan. Keyboard opening and Escape, trigger focus restoration, and a live reduced-motion change are covered by Playwright. Manual screen-reader review and physical-device contrast review remain open.

### Additional gallery review evidence

The latest build has both desktop and mobile gallery recordings in .cache/cinematic-audit/gallery-desktop and .cache/cinematic-audit/gallery-mobile. The 1,761-byte desktop video was a failed cross-process loopback attempt. Use the larger desktop WebM from the verified same-process preview. Each directory includes a settled lightbox PNG.

### Repeated mobile profile

Three 390 px Chromium samples per route on the latest production build. These ran serially in one benchmark process while the final regression suite remained active, so they are workload-sensitive.

| Route | Median LCP |
| --- | ---: |
| Homepage | 2,592 ms |
| Explore | 2,724 ms |
| Living Atlas | 1,568 ms |
| States index | 2,160 ms |
| Assam | 2,528 ms |
| Ladakh | 2,084 ms |
| Credits | 4,020 ms |

Maximum CLS was 0.000520 across these 21 loads. The longest observed main-thread task was 1,080 ms on Explore. The mobile LCP target remains open. Test output and samples live under .cache/cinematic-audit, including mobile-final.json and a11y.json. Chromium is installed. Firefox, Playwright WebKit and physical Safari were unavailable for this run.

### Build cache and navigation follow-up

A production preview reused .cache/phase7-local/server/route-cache. The full run passed 69 of 72 tests. Himalayan North reached the global 30-second timeout during its draft HTTP check and passed an isolated rerun in 20.6 seconds. The other two failures rendered the error boundary on a regional route. Traces showed a 404 on chunk 287-f3b40b899ca7c496.js. That hash survived in old cached HTML and React Server Component payloads, but the current build contained 287-d222be1cdf347e0f.js. The reused preview was preserved at .cache/cinematic-preserved-preview-20261216-155536 and a clean production build was started before rerunning the suite.

The Explore-to-Ladakh loop completed six desktop and six mobile cycles, including Back. Observed arrival was 62–209 ms on desktop and 79–174 ms on mobile, including the first cycle. Mobile returned to the same 38 px scroll position on each cycle. The desktop link was already visible at 0 px. First-cycle frame gaps reached 233 ms on desktop and 150 ms on mobile. After explicit garbage collection, sampled JS heap grew from 5.60 to 6.09 MB on desktop and 5.46 to 6.01 MB on mobile. The six-cycle profile cannot distinguish cache warming from sustained memory growth. The full record is navigation.json.


The clean build emits 1,203,276 bytes of uncompressed HTML for Credits and 49,618 for Home. Credits creates a client image component for each attribution entry. Measure serialized image props, hydration and layout costs independently before changing that route. The first continuation step is a matched cold/warm trace for Credits, Explore and Home, followed by shared-photo continuity on States-to-monograph and Atlas-to-destination journeys. Retain ordinary links and native history as fallbacks.

The clean static asset check found every referenced JavaScript, CSS and font file for 44 representative prerendered documents, including all 36 states, all three published destinations and the major public route families.

### Scoped files and clean test run

Application changes are in data/states.ts, components/state/StatePage.tsx, components/motion/useMotionEffects.ts and components/destination/DestinationGallery.tsx. Validation changes are in scripts/audit-images.ts and the homepage, destination and regional Playwright specs. The three phase documents and the project context carry the handoff. Existing Antigravity edits are still present, including the five destination drafts.

The clean build eliminated the stale chunk errors. The full Chromium pass recorded 70 passes and two 30-second timeouts in the exhaustive Northern Plains and Northeast photograph sweeps. Northern Plains passed its isolated retry in 47.9 seconds. Test budgets for these two cases were made explicit at 60 and 90 seconds respectively. All content, image-decode, viewport and publication assertions remain in place.

Northeast India passed its isolated retry in 33.1 seconds. Across the clean full run and the two isolated retries, all 72 cases passed. The full run itself remains recorded as 70 passes with two timeouts. The clean run also confirmed all 33 draft destinations returned HTTP 404 and every regional hero decoded with app JavaScript disabled.

## Pass 2 · Connected photographic chapters

The new chapter transition works through Next Link and React View Transition. It moves a matching photograph only when both route boundaries identify the same asset. The States-to-Ladakh Pangong Tso handoff is verified. Links without a matching image use a short directional title cut. Existing Explore-to-destination photographic continuity remains in place. Back and Forward retain native history behaviour. Reduced motion and browsers without snapshots retain ordinary links.

The homepage uses the original wordmark’s line as the first cue in the shoreline sequence. It skips introductions when the original document was opened on another route, so a quick internal return to Home does not replay it. The approved hero crop, headline composition, scroll zoom, Five Treasures and global Lenis remain in place.

Regional and destination interludes share a native scroll timeline. The landscape rotates through real CSS perspective while the caption shifts on a separate depth plane and settles during reading. The fullscreen viewer retains the current photograph and caption on a slow request, then commits the decoded plate and its attribution together. Desktop uses two perspective planes. Handheld uses a short flat aperture and supports horizontal swipe. The base layout, gallery grid and photograph proportions are preserved. This implementation uses CSS perspective and the browser compositor. Reading and navigation have no WebGL dependency.

### Performance

Three serial 390 × 844 Chromium runs per route before and after, with CPU throttled 4×, 150 ms simulated latency, 1.6 Mbps download and 0.75 Mbps upload. Each run used a fresh browser context. The server optimizer cache can warm between runs. Measurements were collected outside the full regression run.

| Route | Before median | After median | After samples |
| --- | ---: | ---: | --- |
| Credits | 2,120 ms | 1,360 ms | 1,568 / 1,336 / 1,360 ms |
| Explore | 2,400 ms | 2,408 ms | 2,512 / 2,404 / 2,408 ms |
| Home | 2,452 ms | 2,456 ms | 2,696 / 2,444 / 2,456 ms |

The before traces identify image LCP for all three routes. Credits initially delivered a 1,203,276-byte decoded document with 364 client image instances, and its first image could be discovered after 1.27 s. The change removes those client image boundaries in production and makes the first photo eager with high fetch priority. The optimized sources are still generated by Next. The decoded HTML grows to 1,768,104 bytes because the server Component payload now contains native responsive image props. Encoded response size rises from 112,322 to 136,875 bytes. Credits median LCP improved by 760 ms in the comparable profile. Individual Home and Explore samples still exceeded 2.5 s. Maximum CLS after the changes was 0.000520. A larger cold-origin and physical-device sample would help determine variance.

The first Credits image request now starts at about 199–209 ms in the three measured runs. This narrows the specific image-discovery delay identified in the initial slow sample. The short repeat set is lab evidence rather than field telemetry.

### Pass 2 changed paths

- Shared cuts and styling use components/motion/ChapterCut.tsx, components/motion/ChapterLink.tsx, app/chapter-motion.css and the import in app/layout.tsx.
- Route and entrance integration is in app/states/page.tsx, app/living-atlas/page.tsx, components/home/HomeClient.tsx, components/motion/useMotionEffects.ts, components/layout/SiteHeader.tsx, components/explore/ExploreClient.tsx, components/state/RegionReader.tsx, components/state/StatePage.tsx and components/destination/DestinationPage.tsx.
- Spatial interludes and photo viewing use app/destination-template.css and components/destination/DestinationGallery.tsx. Credits delivery is in app/credits/page.tsx. The four new production Chromium cases are in playwright/cinematic-pass2.spec.ts. Documentation is in this review, the cinematic progress log and the project context.

### Browser and owner evidence

The five upgraded private previews (Hampi, Madurai, Araku Valley, Hyderabad and Puducherry) each returned 200 in a separate loopback development preview, decoded the hero and rendered four gallery plates. The production suite checks HTTP 404 for all 33 draft URLs. No publication state was edited.

Desktop and mobile route and gallery recordings are in .cache/cinematic-pass2/evidence/desktop-journey.webm and mobile-journey.webm. The same directory contains the homepage, Ladakh monograph, interlude and fullscreen gallery stills. Pass 1 shoreline and gallery recordings remain in .cache/cinematic-audit. Desktop and mobile targeted axe checks of the fullscreen viewer found zero violations, with color contrast left for manual review. The recorded journeys had zero page exceptions.

The first full run passed 75 of 76 cases. Its only failure compared serialized compositor matrices exactly after reverse scroll. The matrices differed by about one thousandth on the rotation component. The test now waits for fonts and the interlude image, samples fixed scroll positions, and checks that the angle changes forwards and returns within a small tolerance. The chapter motion implementation did not change between these validation runs.

Local preview from C:\dev\DZONGA uses the validated production build.

```powershell
$env:DZONGA_LOCAL_DIST = '1'
npm run start -- -H 127.0.0.1 -p 3070
```

### Final validation

The final production run passed 76 of 76 Chromium tests in 3.7 minutes with two workers and no concurrent benchmark. It covered nine viewport sizes, all 36 regional arrivals, no-JavaScript hero decode, all published destinations and all 33 draft 404s. Northern Plains and Northeast passed in 22.4 and 19.1 seconds, respectively, under the existing regional test budgets. Both passed in the preceding full run as well. Those broad sweeps spend time scrolling to and decoding many distinct responsive images. The previous cache-skew issue did not recur with a clean build folder and separate test artifacts. There was no further timeout increase.

TypeScript, all four unit suites, the 49-route production build, image/fact/publication audits, and credits synchronization dry run passed. ESLint reported one inherited warning in the private hero lab. The credits dry run recorded 474 unchanged records. The five private draft previews passed separately. Manual screen-reader and physical-device review remain open, along with visual acceptance and a sustained navigation soak.

The matched Explore → Ladakh → Back probe completed 12 cycles with exact measured scroll restoration and zero page exceptions. Arrival took 68–140 ms on desktop and 67–129 ms on mobile emulation. Worst captured frame gaps were 149.9 ms and 49.5 ms respectively, including initial entry. Post-GC JS heap moved from 5.44 to 5.95 MB on each device profile. These short samples show retained allocations across warm-up and cannot establish long-term memory stability. Raw samples are in .cache/cinematic-pass2/navigation.json.

## Signature Introduction Creative Reset & 9-Viewport Restoration Review

### 1. Pass 2 Hero Restoration & Regression Root Cause
- Diagnosed the post-refinement regression across all 9 viewports (`current-regressed` vs `pass2-baseline` in `.cache/intro-reset/`): when `.arrival-aperture` settled early while downstream tweens remained active (`108` diffs across `1440×900..320×640`), `.hero-kicker`, `.hero-meta-bar`, and `heroImg` retained GSAP transforms and opacities. Reverted the rejected `.atlas-opening` refinement first, verified `pass2-baseline/geometry.json`, then built the creative reset with explicit `cleanupStage()` (`delete hero.dataset.atlasStage`, reset SVG `<clipPath>` rects to `0,0,1,1`, explicit `clearProps` on all targets).
- **Post-reset 9-viewport verification (`after-reset/geometry.json` vs `pass2-baseline/geometry.json`):** **`DIFF_COUNT: 0`** across all 9 established viewports (`1920×1080`, `1440×900`, `1280×800`, `1024×768`, `768×1024`, `430×932`, `390×844`, `360×800`, `320×640`) covering hero section dimensions, `h1` typography/bounding box, `.hero-kicker`, `.hero-intro`, `.editorial-chapters`, `.hero-meta-bar`, `heroImg` crop/dimensions, and `.nav` / `.wordmark`.

### 2. Live Study of `https://format.obys.agency/` & Creative Translation
- Connected to Chrome DevTools via `browser` subagent (`1440×900` & `390×844`; note `evaluate_script` was denied by browser-tool policy, so DOM/style/trace mechanics were inspected via `get_css_styles`, `get_network_request`, `performance_stop_trace`, screenshots, and recordings):
  - **Observed strengths translated:** Monolithic 6-glyph staggered `F|O|R|M|A|T` rise (`Unbounded` equivalent per-glyph vertical clip masks for `D Z Ö N G A`), Z-plane layering where photographic content passes in front of lower-stage type before crossing upward (`hero-image` `z: 7` over Beat-1 wordmark `z: 6` -> wordmark flight `z: 9`), specimen expansion snapping seamlessly `1:1` onto the live hero/navbar geometry (`5` asymmetric Pangong Tso `<rect>` monoliths fusing edge-to-edge while `D Z Ö N G A` docks onto `<nav .wordmark>`).
  - **Rejected conventions intentionally excluded:** `#222` dark screen (`#FAF7F0` daylight canvas used instead), `6,796 ms` cold LCP render-blocking curtain (Pangong Tso `<img>` remains unobstructed across asymmetric daylight apertures), desktop-only mobile fallback (`390×844` and `320×640` run the full 5-pillar opening natively), and all rejected ivory passe-partout survey lines, traveling dots, coordinates, and colophons.

### 3. Implementation & Verification Results
- **Modified files:** `components/home/HomeClient.tsx` (`<svg className="atlas-prism-svg">` 5-pane `#dzonga-prism-clip` + `.atlas-prism-stage`), `app/editorial-home.css` (stage/reduced-motion/`data-motion="off"` CSS scoped strictly to `[data-atlas-stage]`), `components/motion/useMotionEffects.ts` (`useCinematicHero` 3-beat choreography, `Escape`/Skip/`focusin`/`scroll`/`wheel`/`touchmove` interruption, full `cleanupStage()`), and `playwright/phase8d1-homepage.spec.ts` (`2` new end-to-end opening/bypass specs).
- **Static & Dual-Build Verification:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors, `1` inherited warning), `npm test` (`4` suites; `820` facts `0` errors), `audit:images` (`474` cleared), `audit:publish` (`3` published), `credits:sync -- --dry-run` (`474` unchanged), and dual builds (`.next` & `.cache/phase7-local`, `49/49` routes).
- **Playwright Suite:** `node .cache/cinematic-pass2/final-regression.cjs` (`DZONGA_LOCAL_DIST=1`) passed **`78 / 78`** tests in `3.4m` (`0` failed, `0` skipped).
- **Throttled Pixel 7 (`390×844`) & Telemetry (`.cache/intro-reset/after/after-reset-metrics.json`):** LCP `2412 / 2416 / 2296 ms`, CLS `0.000176`, LCP `IMG`, `introSeen: null` above `1500 ms` `maxIntroDelayMs`; `#181B1A` on `#FAF7F0` contrast `16.21:1` across mark/thesis/skip (`44 px` height), `0 px` overflow (`1440×900` & `320×640`), `Escape` `91 ms`, `Skip` click `138 ms`, No-JS & reduced-motion stay cleanly un-staged (`heroOpacity: '1'`).
- **Evidence Paths & Remaining Limitations:** Pass 2 baseline screenshots/geometry in `.cache/intro-reset/pass2-baseline/`; desktop/mobile recordings (`after-reset-desktop.webm`, `after-reset-mobile.webm`), 9 keyframes (`desk-01..05`, `mob-01..03`, `mob-320-opening`), and metrics in `.cache/intro-reset/after/`. Limitations: `evaluate_script` was denied on Chrome DevTools during the Obys session so live timing relied on sequential screenshots and `get_css_styles`/`performance_stop_trace`; `@axe-core/playwright` is not installed (contrast checked via computed RGB evaluation); physical device/screen-reader testing remains pending owner review. Local preview: `$env:DZONGA_LOCAL_DIST='1'; npm run start`.

## December 18 recovery and stabilization

### Verified handover

The owner approved the five-panel daylight introduction. Recovery started on main at a26b2dc2f0e4c777c722dd133e357cd002aae6ec with inherited changes and an empty index. No Antigravity process appeared in the available process list. The final Antigravity log was present and complete at .cache/cinematic-pass2/final-regression.log. It reports 79 of 79 passing in 3.8 minutes on the inherited production build. Recovered first-frame captures, recordings and telemetry are under .cache/intro-reset/after. Recovered settled geometry matches the Pass 2 baseline across all nine widths.

The inherited pre-paint guard arms a daylight canvas, with five SVG rectangle bounds included in the server response. The motion hook waits for the image and gives fonts a bounded opportunity to settle. The homepage restores its resting state on Skip, reduced motion or an ineligible start. No palette, layout, photograph or choreography changed in this recovery.

### Stabilization and fallback

With hydration scripts aborted, two Tabs focused the invisible wordmark during the pending hold. The hold now releases immediately on keyboard navigation, focus, scrolling or page exit. The independent 1.65-second bootstrap watchdog still restores the resting page without input. The animation can take over only from a live pre-paint hold. The existing animation settles on page hide as well as its existing interruption paths.

The targeted browser tests checked blocked hydration, failed image and font requests, a selective CSP that permits Next hydration while blocking the guard, and native history after failure. Existing coverage checks Skip, refresh, reduced motion, internal navigation and no-JavaScript rendering. The delayed-asset test now holds the exact optimizer request and verifies that both the image and font interceptors ran. The static guard can be enabled by an exact inline script hash under a future CSP. The tested fallback retains the rendered homepage when the policy blocks it. [MDN script-src reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src)

### Builds, geometry and performance

- Both production distributions generated 49 of 49 routes. Their 49-entry prerender manifests match. On the default server, 47 public URLs returned 200 and the Hampi draft returned 404. The two remaining manifest entries are internal error pages.
- TypeScript, four unit suites, image audit (474 cleared), fact audit (820 registered), and publication audit (three published) passed. ESLint reported zero errors and the inherited private hero lab warning.
- Final settled hero geometry has zero differences across all nine desktop, tablet and mobile viewports against .cache/intro-reset/pass2-baseline/geometry.json. The comparison includes layout bounds, typography, crop, resting transforms, and nav and credit geometry.
- Recovered Pixel 7 throttled LCP samples were 1,768, 1,820 and 1,812 ms. The stabilization build measured 1,856, 1,824 and 1,820 ms, with zero CLS in all three samples. The capture uses 390 × 844 emulation. All six samples exceeded the 1.5-second startup budget and used the resting hero. The unthrottled desktop and mobile recordings separately show the opening.
- The capture recorded Escape settling in 41 ms and Skip in 106 ms. The no-JavaScript capture kept resting hero content visible. These are local Chromium results. Physical-device and manual screen-reader review remain open.

### Final browser evidence

The stabilized production build passed the complete Chromium suite in one run, 82 passed and zero failed in 5.1 minutes. The strengthened delayed-image and font assertion was rerun separately on the same unchanged build and passed. It verified the request interceptors before asserting the daylight canvas. Controlled first-paint captures on both desktop and mobile confirmed the same daylight background, clipped panels, and hidden resting typography while the actual image and fonts were held.

- Full run and held-request result: .cache/intro-recovery/full.log and .cache/intro-recovery/held-request.log
- Controlled first paint: .cache/intro-recovery/first-paint/
- Desktop and mobile recordings and mobile telemetry: .cache/intro-recovery/captures/
- Geometry and comparison: .cache/intro-recovery/geometry/geometry.json and .cache/intro-recovery/geometry-diff.json

Production edits were limited to app/layout.tsx and components/motion/useMotionEffects.ts. The regression changes are in playwright/phase8d1-homepage.spec.ts. The context and cinematic handoff documents were updated. The existing regional work and five upgraded destination drafts remain intact. The index is empty, and main remains at a26b2dc.

### Owner approval and protected baseline

The owner reviewed and approved the stabilized photographic-panel introduction. Its design, composition, typography, timing, transitions and technical safeguards are protected. The accepted baseline is 82/82 Playwright tests, 49/49 routes in both production distributions, zero settled hero geometry differences across nine viewports, 1.82–1.86 s throttled mobile resting-hero LCP and zero measured CLS. Physical-device and manual screen-reader validation remain outstanding.

Website-wide creative immersion elevation is next. The [progress handover](../phases/PHASE_CINEMATIC_EXPERIENCE_PROGRESS.md#next-implementation) records the reference priorities and protected scope. The [ecosystem roadmap](../roadmap/PHASE_12_ECOSYSTEM_EXPANSION_ROADMAP.md) carries forward the unfinished milestones and records the proposed expansion sequence.

## First connected immersion journey

### Reference review and scope

FORMAT’s published study separates the reading axes of vertical and horizontal frames. Use that distinction to turn the title between the homepage dispatch, Explore and the destination. Vita Travels’ studio case study describes large editorial photography alongside direct discovery controls. Its linked live Webflow page was unavailable in this session, so the Vita reference comes from the case study. [FORMAT by Obys](https://format.obys.agency/) · [Vita Travels case study](https://phenomenonstudio.com/projects/vita-travels-turning-a-scattered-wellness-travel-search-into-one-curated-marketplace)

| Route family | Finding and decision |
| --- | --- |
| Homepage | The opening is already approved. The dispatch heading offers a separate editorial exit into Explore, with no change to the opening or Five Treasures. |
| Explore | The existing selector already decodes the next photograph and commits its caption together. Let both photo planes participate in the exchange and retain the filter, result and destination interactions. |
| Destination template | The existing Explore photographic passage and direct entry choreography are in place. Pilot a connected title and a scroll-set interlude on Ladakh. Use the existing regional continuation as the handoff into the monograph. |
| Regional template and its 36 routes | The shared template already has photo-led arrivals and interludes. Pilot the continuation and interlude only on Ladakh. Preserve the other regional treatments pending review. |
| States index | Existing regional links and the Pangong shared photograph already connect the index and Ladakh. This pass leaves the regional index composition and motion intact. |
| Living Atlas | The lens selection and 2D map already have a separate interaction model. This pass leaves them intact. |
| Navigation and history | Reuse React View Transition for intentional links. Browser history remains native and keeps the existing restoration behavior. |
| Galleries and fullscreen | The existing decoded-photo handoff already handles slow loading, attribution, Escape and focus. Leave this readable and controlled in the pilot. |
| Supporting editorial routes | Credits remains a utility page with server-rendered images and limited motion. |

The directional title treatment uses the existing typography and route boundaries. The two photographic planes hinge from opposite edges during Explore selection and settle before the new record and attribution replace the previous ones. Handheld uses a shorter flat cut. Scroll-based typesetting is scoped to the homepage dispatch heading and the Ladakh destination and regional interludes. The existing perspective photography remains in place without a new WebGL dependency. Motion stops under reduced motion. Direct links and static content are still available without JavaScript.

The approved photographic-panel introduction and its safeguards were kept outside this change. Review artifacts go to .cache/field-journey. Work is local and uncommitted on main.

### Pilot measurements and review artifacts

Three isolated Chromium contexts per route used 390 × 844 Pixel 7 emulation, 4× CPU slowdown, 150 ms latency, 1.6 Mbps download and 0.75 Mbps upload. Before and after used the same profile and route order. The Next image cache could warm between trials.

| Journey route | Before median LCP | After median LCP |
| --- | ---: | ---: |
| Home | 1,876 ms | 1,868 ms |
| Explore | 1,388 ms | 1,368 ms |
| Ladakh destination | 1,192 ms | 1,284 ms |
| Ladakh regional monograph | 1,112 ms | 1,244 ms |

Maximum measured CLS was 0.000520 in both runs. The small batch shows a higher median on both Ladakh routes. Every after sample met the 2.5-second budget. These are lab samples. Physical-device performance, manual screen-reader testing and other browser engines remain open.

The matched journey recordings used the same steps before and after. Each plays the approved arrival, enters Explore from the dispatches, switches from Alleppey back to Ladakh, visits the destination interlude, enters the regional monograph, then traverses Back and Forward. Desktop and mobile recorded zero page exceptions.

- Before video and stills are in .cache/field-journey/before. After video and stills are in .cache/field-journey/after. Each folder contains desktop.webm, mobile.webm and performance.json.
- Focused cases verified the two named title handoffs, native scroll restoration, both spatial plane rotations, selection focus and cleanup.
- Changed application files are app/chapter-motion.css, components/motion/ChapterCut.tsx, components/motion/ChapterLink.tsx, components/home/HomeClient.tsx, components/explore/ExploreClient.tsx, components/explore/DiscoveryStage.tsx, components/destination/DestinationPage.tsx and components/state/StatePage.tsx. The two dedicated regressions are in playwright/field-journey.spec.ts.

### Production verification

The full Chromium regression passed 84/84 in one two-worker run, including the 82-test approved baseline and the two pilot cases. The run covered nine viewport sizes, approved introduction bypass and recovery, Five Treasures, the interactive 2D map, browser history, keyboard and touch interactions, and all 36 regional heroes with application JavaScript disabled. All 33 draft destination URLs remained isolated. Production generated 49/49 routes, with 474 cleared photographs, 820 registered facts and three published destinations. Lint reported the inherited private hero-lab warning. The validated build is in .cache/phase7-local and the earlier build is preserved in .cache/field-journey/approved-preview.

## Revised connected journey

The owner rejected the first pilot. The earlier desktop recording shows the overlapping dispatch and Explore titles at about 3.27 s, the shallow Ladakh-to-Alleppey exchange at 3.27–3.60 s, and the established shared Pangong photograph near 5.93 s. The matched handheld baseline shows a flat wipe around 3.27–3.43 s. There was no listener on 3070 at the initial check. A later probe found HTML referring to obsolete CSS files that returned HTTP 500. The build previously seen by the owner could not be identified.

FORMAT’s geometric frames and changing reading axes informed this pass. The exact Vita Travel Webflow site was unavailable in this environment. The wellness marketplace case study cited in the historical section above is a different project and was excluded from this revision. [FORMAT by Obys](https://format.obys.agency/) · [Vita Travel](https://vita-travel.webflow.io/)

- Explore turns six two-sided strips on wide plates and four on narrow ones, in the direction of selection. Each face reuses the already chosen responsive photograph with its established crop. The real image and its attribution remain in the document. The strip layer releases on selection, interruption or unmount. Resize settles the cut if the crop changes. Reduced motion and unsupported 3D select the decoded image directly.
- The selected route handoffs use a stepped page reveal and a masked title. Explore to Ladakh retains the shared Pangong photograph and existing constrained-device bypass. The Ladakh interlude develops one plate in three registers as the user scrolls. The mask follows the same positions on the return trip. The destination and regional rollout remains limited to Ladakh.
- CSS perspective and native keyframes provide the depth for the transient photograph surfaces. The canvas-free scene keeps the existing responsive image selection and requires no additional assets or libraries. The approved introduction and protected experiences are outside the source edits.

### Review artifacts

Open `http://127.0.0.1:3194/` and follow Featured Dispatches → View all places → Alleppey → Ladakh → Read chapter → Ladakh regional monograph. The verified local build ID is `VnVGOdsaXvM_wxv7WxO6h`. From the repo in PowerShell, restart the preview if needed with `$env:DZONGA_LOCAL_DIST='1'; npm run start -- -H 127.0.0.1 -p 3194`.

The matched 1440 × 900 desktop and 390 × 844 mobile recordings and stills are under `.cache/immersion-review/before` and `.cache/immersion-review/after`. Both runs use the same selections, chapter links and Back/Forward steps. Times below come from video frames. The recorder’s action times are in `records.json`.

| Moment | Desktop | Mobile |
| --- | --- | --- |
| Dispatch title hands off to the Explore headline | 3.30–3.48 s | 3.27–3.60 s |
| First landscape exchange, earlier pilot | 3.36–3.52 s | 3.27–3.43 s |
| New photographic strips turning to Alleppey | 3.56–3.72 s | 3.43–3.60 s |
| Pangong enlarges into the destination and the incoming title sets | 6.00–6.47 s | 5.82–6.28 s |
| Ladakh regional continuation and incoming title | 8.20–8.53 s | 7.52–7.85 s |

### Technical evidence

The final local production build generated 49/49 routes. TypeScript, targeted ESLint and all four unit suites passed. The build audits found 474 cleared photographs, 820 facts and three published destinations with zero audit errors. The four journey routes had zero horizontal overflow, HTTP errors or page exceptions across all nine viewport sizes. Desktop and mobile sampled the Ladakh interlude in both directions and returned to identical masks at the same scroll positions. See `viewport-checks.json` for geometry and sampled masks.

The full Chromium regression passed 85/85 in 3.9 minutes with two workers. It covered keyboard, touch, reduced motion, shared-photo continuity, Back/Forward, scroll restoration, the approved opening and Five Treasures, the Living Atlas 2D map and all 33 draft 404s. Full ESLint completed with zero errors and the inherited private hero-lab warning. The run log is `.cache/immersion-review/full.log`. Work remains local and uncommitted on `main`.

The three route changes reported the expected page-reveal keyframes in Chromium. A separate recording exercised forward and reverse interlude motion using a desktop wheel and emulated mobile touch. Desktop scroll positions were 3,101 → 3,500 → 3,102 px and mobile positions were 3,656 → 3,953 → 3,656 px, with the photographic mask changing in both directions. See `route-animations.json`, `interlude-input.json` and both `*-interlude-scroll.webm` clips in the revised evidence folder.

| Route | Earlier pilot median LCP | Revised median LCP |
| --- | ---: | ---: |
| Homepage | 1,868 ms | 1,864 ms |
| Explore | 1,368 ms | 1,352 ms |
| Ladakh destination | 1,284 ms | 1,128 ms |
| Ladakh regional monograph | 1,244 ms | 1,088 ms |

Each median uses three fresh 390 × 844 Pixel 7 Chromium contexts with 4× CPU throttling, 150 ms latency and 1.6 Mbps download. The slowest revised LCP was 1,888 ms and maximum CLS was 0.000520. Image optimizer cache and machine load can affect these lab comparisons. Physical-device, non-Chromium, manual screen-reader and owner creative validation remain open.

## Owner-approved rollout reference

The owner approved the revised connected journey after the approved Expedition preview switch was restored. The trip through Explore retains the original 460 ms directional photograph cut and 340 ms caption entrance. This supersedes the strip switching shown in the historical recordings above. The rollout baseline was captured from the approved 3195 production preview at 1440 × 900 and 390 × 844, with nine-viewport geometry and throttled mobile measurements stored in `.cache/immersion-rollout/before`.

## Website-wide creative rollout

FORMAT’s use of vertical and horizontal edges informed how photographs open across different page formats. The exact Vita Travel Webflow site remained inaccessible from this session. [FORMAT by Obys](https://format.obys.agency/) · [Vita Travel](https://vita-travel.webflow.io/)

| Route or interaction | Rollout |
| --- | --- |
| Homepage | Kept the approved introduction, dispatch handoff and Five Treasures. The regional atlas heading sets as the reader approaches the index. |
| Explore | The Expedition results add a reading-line mask to their existing directional photo movement. The approved destination selector and Read chapter control use the existing implementation. |
| States and Union Territories | The reading-room heading responds to scroll. Selecting a region sets its title and, where a cleared preview exists, opens the existing portrait along an angled edge. Existing index photography remains in place. |
| All 36 regional monographs | Shared chapter title transitions and scroll-set headings work alongside a folio opening on photographic interludes. The chapter template supplies the behavior to every eligible chapter. Facts, images, source links and chapter anchors remain in place. |
| Published destinations | Destination and region names carry through the chapter links. Ladakh keeps the approved stepped composition. Alleppey opens along a waterline, while Cherrapunji develops from the canopy edge. |
| Living Atlas | Place selection tips only the decoded record photograph on wide pointer devices. Lens selection opens another edge of the record in place. Existing 2D geography, marker positions, fragments and focus handling are preserved. |
| Galleries and fullscreen viewers | The next decoded photograph cuts in along a diagonal that follows the browse direction while the previous plate remains present for the exchange. Mobile uses a flat cut. The established opening, attribution, focus trap and exit remain in place. |
| Global navigation and Credits | Ordinary chapter links turn along the reading direction. Returning home keeps the approved arrival. The Credits headline participates in the route handoff while its attribution catalog remains static. |

Native view and scroll timelines share the current motion preference, route and animation cleanup. Rendered content and basic navigation remain available to browsers without motion support. The rollout uses CSS perspective and existing image surfaces, with no renderer or additional assets.

The review build is on `http://127.0.0.1:3196/`. Restart it from the repository with `$env:DZONGA_LOCAL_DIST='1'; npm run start -- -H 127.0.0.1 -p 3196`. The local distribution build ID is `QTK84nTMO2V_MAClYYsuY`; the default distribution build ID is `24pJ6xLq13meOr7Eogno8`. Their prerender manifests contain the same 49 routes.

### Matched browser review

The paired journeys use the same steps across Homepage, Explore, Cherrapunji, Meghalaya, the States reader, the Living Atlas lenses and Credits. Recordings and input timestamps are in `.cache/immersion-rollout/before` and `.cache/immersion-rollout/after`. Both device sizes recorded zero page exceptions.

In the revised desktop video, the caption sets into the Cherrapunji photograph around 8.0 s and the fullscreen photograph enters on the angled edge around 9.67 s. In the revised mobile video, the Meghalaya chapter title sets around 11.20 s and the Alleppey Nature record opens across the existing frame around 17.13 s. The new photographic masks settle back to the original crop. The viewport comparison recorded zero settled differences in 81 route and viewport combinations. See `parity-differences.json` for the comparison of measured dimensions, colors, typography and spacing.

### Regression and protected elements

TypeScript, all four unit suites, both builds and the image, fact and publication audits passed. ESLint reported zero errors and the inherited private hero-lab warning. The registry remains at 474 cleared photographs and 820 verified facts. All three published destinations remain available and all 33 draft URLs return 404.

The full two-worker Chromium suite passed 88/88 in 4.8 minutes. It covered all nine viewport sizes, all 36 no-JavaScript regional hero renders, the protected opening and its delayed-asset safeguards, Five Treasures keyboard and anchor behavior, the original desktop and mobile selector timing, map geometry, reduced motion, reader and gallery cleanup, and history and scroll restoration. The viewport matrix covers the homepage hero, selector, map and the affected editorial templates. Five Treasures was verified by its dedicated interaction and anchor tests. The revised desktop video shows an initial capture resize around 0.12 s. The independent delayed-asset first-paint check passed against the running build.

### Throttled mobile performance

Each build was sampled in 27 fresh 390 × 844 Pixel 7 Chromium contexts. The three runs per route used 4× CPU throttling, 150 ms latency and 1.6 Mbps download. Results are in the corresponding `performance.json` files.

| Route | Approved median LCP | Rollout median LCP |
| --- | ---: | ---: |
| Homepage | 1,868 ms | 1,808 ms |
| Explore | 1,388 ms | 1,332 ms |
| States | 1,372 ms | 1,392 ms |
| Kerala | 1,036 ms | 1,124 ms |
| Meghalaya | 1,152 ms | 1,224 ms |
| Living Atlas | 1,060 ms | 1,036 ms |
| Alleppey | 1,144 ms | 1,080 ms |
| Cherrapunji | 1,080 ms | 1,108 ms |
| Credits | 1,072 ms | 1,060 ms |

The slowest rollout LCP was 1,860 ms. Maximum CLS was 0.013709 in both runs. The longest recorded main-thread task was 275 ms after the rollout and 287 ms in the baseline. These are local lab results. The image optimizer and machine load can vary between runs. Physical devices, non-Chromium engines and manual screen readers remain open.

### Repeated navigation

Sixteen Explore → Ladakh gallery → Explore cycles each on desktop and emulated mobile left one document and 447 DOM nodes after every cycle. Listener counts stayed fixed per device. No dialog, outgoing plate or running route animation remained at the checkpoints. After forced collection, desktop heap went from 5.51 to 6.96 MiB and mobile went from 5.60 to 6.96 MiB. The desktop reduced-motion control also grew from 4.93 to 6.08 MiB over 12 cycles with fixed document, node and listener counts. This confirms cleanup in the observed runs. The heap growth has no assigned cause, and an extended soak remains open. Raw samples are in `.cache/immersion-rollout/after/*-memory*.json`.

During validation, local `main` moved externally from `a26b2dc` to `2f7b682`. That commit includes the rollout source, and the local `origin/main` reflog records an update to it by push. Codex did not create, push or rewrite that commit. The review server remains local and the formal owner review of the rollout remains open.

### Stabilization follow-up

The owner confirmed the earlier push was intentional. The failed Vercel status is tracked separately from the interaction defects. The [cinematic stabilization report](PHASE_CINEMATIC_BUG_INVESTIGATION.md#stabilization-handoff) documents the port 3200 build and earlier port 3196 rollout baseline. The owner approved [homepage return and history restoration](PHASE_CINEMATIC_BUG_INVESTIGATION.md#cin-010--homepage-return-and-history-restoration) on port 3203 and froze the creative experience. The [final closure review](PHASE_CINEMATIC_BUG_INVESTIGATION.md#final-cinematic-closure) uses port 3204 and documents the scoped CSS and fallback corrections. Physical-device, manual accessibility and security validation remain separate work.

The final local production build passed 112/112 Playwright tests. Homepage parity matched across all 54 route and viewport comparisons. Credits retained all attribution cards with one image request in the script-disabled check. The destination handoff still measured 117–133 ms peak frame gaps at 4× CPU throttle, and the bounded memory run reproduced slowing heap growth with stable DOM and listener counts. [Final regression](../../.cache/cinematic-closure/final-full.log) · [Geometry](../../.cache/cinematic-closure/home-parity.json) · [Performance trace](../../.cache/cinematic-closure/final-handoff.json) · [Memory samples](../../.cache/cinematic-closure/memory-bounded.json)

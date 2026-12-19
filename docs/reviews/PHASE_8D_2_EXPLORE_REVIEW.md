# Phase 8D.2 · Production Explore

December 12, 2026 · `C:\dev\DZONGA` · `main`

## Owner brief and recovery

The owner found the existing Explore design acceptable and the experience too close to searching and clicking. Phase 8D.2 keeps the ivory editorial identity, Switzer, the Unbounded wordmark and the heading “Find your next place.” It gives visitors a photographic way into the published archive alongside immediate search. Awwwards Honorable Mention remains the official future submission target. The five creative pillars and all 24 individual quality criteria remain in force. Owner creative review is pending.

Work started at `428b451d316a4d07c34f98cec949a94a4f50ec21`, the Phase 7C.2P recovery point, with Phase 8D.1 uncommitted on `main`. The verified bundle, index and worktree patches, and SHA-256 manifest of 17 starting files are in [the local recovery backup](../../.cache/phase8d2/recovery). The diagnostic log was hash-checked in place. Phase 8D.1 keeps its own owner review status. Five Treasures, the Living Atlas and its 2D SVG map, States, and publication controls retain their implementations.

## Lifecycle finding and correction

Chromium retained detached responsive image listeners and their destination subtrees. At 30 Explore ↔ Ladakh trips, renderer nodes grew from 855 to 16,109 and listeners from 409 to 960 after forced collection and idle. Homepage ↔ Explore grew from 1,130 to 15,282 nodes and 538 to 3,003 listeners. The reduced-motion controls were flat. Detached heap paths ran through Blink's responsive-image viewport listener. Clearing responsive attributes after simulated detach removed the growth in a controlled browser probe. Destroying Lenis alone left the slope intact.

The first correction moves GSAP reversion to the layout-effect teardown while the nodes are attached. A production build containing only that correction held Explore ↔ Ladakh at 382 renderer nodes and 397 listeners from trip one through trip 30 and post-navigation idle. The next control found a separate six-listener-per-trip increase on the homepage path. The configured GSAP `matchMedia` registered two native queries for each of its three homepage scenes. Each scene now registers one native breakpoint listener and removes it when disposing its GSAP context. Existing scroll ownership and motion choreography are preserved. [Memory runs and heap snapshots](../../playwright/.artifacts/phase8d2/memory) · [Detached-image probe](../../playwright/.artifacts/phase8d2/memory/detach-probe.json)

| Final build, trip one → trip 30 plus idle | Renderer nodes | Event listeners |
| --- | ---: | ---: |
| Explore ↔ Ladakh, motion enabled | 393 → 393 | 399 → 399 |
| Homepage ↔ Explore, motion enabled | 601 → 601 | 451 → 451 |
| Explore ↔ Ladakh, reduced motion | 393 → 393 | 386 → 386 |
| Homepage ↔ Explore, reduced motion | 596 → 596 | 433 → 433 |

Used JS heap still grew by roughly 0.9–1.1 MB by the idle sample across both motion and reduced controls. The counters identify the fixed detached-DOM and listener regressions. They do not establish a general bound on all browser or framework caches. [Final resource counters](../../playwright/.artifacts/phase8d2/memory/after.json)

## The Explore experience

- **Arrival and discovery.** Discover India’s editorial split puts the photographic frame beside the headline on desktop. Mobile puts search, sorting and filters first, followed by a compact landscape plate. The three published places have explicit touch and keyboard controls. Pressing a direction or selecting a place asks for a new plate. The outgoing photograph, place, credit and destination action hold until the incoming photo decodes and its directional 3D aperture settles. Rapid selections cancel the older cut. The authored destination descriptions and original photo licenses carry through together.
- **Motion.** Seamless Discovery’s independent planes and result rearrangement use a short viewport-local WAAPI cut and FLIP transforms. The photograph subtly changes perspective as its frame leaves the viewport. Switzer place names use a brief inline aperture as the new record commits. Browser scroll remains native on touch and driven by the existing Lenis coordinator for desktop wheel input. The page has no pinned sequence, autoplay or separate WebGL runtime. The three named choices already support exploratory browsing, so the optional “Surprise me” control was left out to keep the index finding its own purpose.
- **Search and results.** The existing matching vocabulary, multi-state and treasure filters, month rules, sort ordering and draft visibility are preserved. A native URL replacement accompanies typing without issuing per-key server navigation. Facets and ordering add navigable history entries. Real card keys keep links and focus stable while surviving cards reposition. The count alone announces result changes. The empty state clears filters and returns input focus.
- **Navigation.** Phase 8C’s matched-photo rule is applied in the installed App Router through React’s named View Transition boundary. A decoded, visible origin has one shared name. The destination hero takes the name without changing its resting markup or image. Native Next links still support middle-click and modifiers. Browser Back and Forward preserve history and scroll; the origin entry also records the preview, open mobile filter panel and focus target. The installed framework restores history without a reverse morph. Unsupported browsers use the ordinary route, and a late or failed source photo skips the shared element. [Next.js view transitions guide](https://nextjs.org/docs/app/guides/view-transitions)

## Performance and validation

The production comparison uses three fresh contexts per condition on the same Chromium host. Desktop is 1440 × 900. The throttled mobile profile is 390 × 844 at Pixel 7 DPR, 4× CPU, 125 ms RTT and 1.6/0.75 Mbps. Image, script and font figures are encoded resource bodies. Local navigation and input latency include Playwright action and observation overhead. These are laboratory results.

| Metric | Desktop before | Desktop after | Throttled mobile before | Throttled mobile after |
| --- | ---: | ---: | ---: | ---: |
| Median LCP | 160 ms | 144 ms | 3,456 ms | 2,392 ms |
| Median CLS | 0.000012 | 0.000080 | 0.000082 | 0.000139 |
| Image bytes sampled | 64,059 B | 59,899 B | 175,089 B | 118,261 B |
| JavaScript bytes sampled | 214,823 B | 217,082 B | 213,155 B | 203,823 B |
| Font bytes sampled | 64,172 B | 64,172 B | 64,172 B | 64,172 B |
| Search to visible result count | 14 ms | 17 ms | 44 ms | 83 ms |
| Card action to visible destination heading | 106 ms | 119 ms | 378 ms | 941 ms |

Mobile LCP improved by 1.064 s, about 31 percent. The three final passes measured 2.372, 2.392 and 2.420 s and met the 2.5 s objective. Desktop runs measured 124, 144 and 268 ms, versus 156, 160 and 188 ms before. The mobile LCP photograph started at 178 ms in the middle trial, versus 2,213 ms for the previous result photo. Startup shifted from late client-rendered imagery to the HTML plate. Final mobile load samples recorded two long tasks each, with a maximum of 287 ms. CLS stays below 0.1 in each recorded run.

Throttled mobile entry remains slower. The individual heading timings were 764, 941 and 947 ms versus 366, 378 and 403 ms. Selected-photo prefetch is scheduled after decode to protect arrival loading. The complete route payload still started around the first sampled click. In two final-build controls with the browser View Transition API removed, entry took 711–718 ms, compared with 954–986 ms with the API enabled. The browser reported 273–320 ms from snapshot start to ready. This separates the transition preparation from the remaining route-activation delay. Mobile input-to-count samples were 71, 83 and 136 ms under the same stressed profile. [Raw performance before](../../playwright/.artifacts/phase8d2/performance/before.json) · [Raw performance after](../../playwright/.artifacts/phase8d2/performance/after.json) · [Mobile navigation control](../../playwright/.artifacts/phase8d2/performance/navigation-control.json)

All nine approved viewports had zero horizontal overflow. At 390 px, the search field, plate and grid share the same 21.44 px gutter. The result links and preview controls use the existing outline and have 44 px targets or larger. Ink, muted, forest and terracotta on paper have calculated contrast ratios of 16.21, 7.49, 8.70 and 5.53 to one respectively. The 22 controlled resting screenshots of the protected homepage, Five Treasures states, Living Atlas, States and three destination heroes were byte-identical. Separate normal-motion recordings exercise Five Treasures selections. [Responsive geometry](../../playwright/.artifacts/phase8d2/responsive/geometry.json) · [Protected comparison](../../playwright/.artifacts/phase8d2/comparison/protected.json)

TypeScript, ESLint, the four automated project suites and all 39 Playwright tests passed. The suite retains the previous 33 cases and adds six for Explore, including the View Transition API fallback, modified clicks, keyboard and touch selection, rapid supersession, and history and focus restoration. The production build `DaJBvuLLKWO3fIZ9JYMT4` generated 49 of 49 static pages. The audits confirmed 108 cleared photographs, 173 audited facts and three published destinations with zero errors. All 33 drafts retain their existing publication restrictions. Browser checks recorded no unexpected console or network errors. [Production browser result log](../../.cache/phase8d2/e2e.log)

## Evidence and local launch

From `C:\dev\DZONGA` with the provisioned local Switzer binary:

```powershell
$env:DZONGA_LOCAL_DIST = '1'
npm run build
npm start -- --hostname 127.0.0.1 --port 3094
```

Open [the local production Explore](http://127.0.0.1:3094/explore). In another PowerShell session, set `$env:DZONGA_BASE_URL = 'http://127.0.0.1:3094'` and run `npm run test:e2e`.

| Evidence | Desktop | Mobile |
| --- | --- | --- |
| Baseline full page | [Desktop](../../playwright/.artifacts/phase8d2/baseline/1440-full.png) | [Mobile](../../playwright/.artifacts/phase8d2/baseline/390-full.png) |
| Updated full page | [Desktop](../../playwright/.artifacts/phase8d2/responsive/1440-full.png) | [Mobile](../../playwright/.artifacts/phase8d2/responsive/390-full.png) |
| Normal-speed journey | [Desktop WebM](../../playwright/.artifacts/phase8d2/desktop/complete-journey.webm) | [Mobile WebM](../../playwright/.artifacts/phase8d2/mobile/complete-journey.webm) |

The two complete recordings captured a named photographic morph for Ladakh, Alleppey and Cherrapunji on desktop and mobile. Search, facet and sort values were preserved on each return. Scroll restored to the exact sampled position on all six trips, including 1,596 px on mobile, and focus returned to the original link. The recordings also include preview changes, a filtered result, an empty state and ordering. Static controls and links are available in the HTML. Interactive filtering and preview selection require JavaScript.

[Arrival stills](../../playwright/.artifacts/phase8d2/cinematic-arrival) · [Preview photographs](../../playwright/.artifacts/phase8d2/discovery) · [Filtering and ordering](../../playwright/.artifacts/phase8d2/search-and-filtering) · [Navigation](../../playwright/.artifacts/phase8d2/navigation) · [Return-state diagnostics](../../playwright/.artifacts/phase8d2/state-restoration/round-trips.json) · [Reduced-motion and static evidence](../../playwright/.artifacts/phase8d2/accessibility)

[Protected-route stills and recordings](../../playwright/.artifacts/phase8d2/protected-routes) · [Phase 8D.1 protected recordings used as the normal-motion baseline](../../playwright/.artifacts/phase8d1/protected-routes/after)

## Security and remaining review

The installed Next.js 16.5.1, React 19.3.1, GSAP 3.13.0, Lenis 1.3.4 and Playwright 1.65.2 remain pinned through the existing tree. No package or lockfile changed. The full and production npm audits both reported zero known findings. Public deployment requires the separate Phase 6.5 security review. Next.js has announced the December 15, 2026 security release for supported lines including 16.5.x. [Official Next.js release notice](https://nextjs.org/blog/upcoming-nextjs-security-release-december-2026)

Physical devices, physical trackpads, assistive technology, browser-specific transitions outside tested Chromium and field Core Web Vitals remain unverified. The browser captures support owner review of the composition and motion. They establish neither an individual 10/10 result nor readiness for an award submission.

All work remains unstaged on `main` at `428b451` for the owner's local review. The existing homepage source, diagnostic log, local configuration and prior reviews were preserved. The recovery bundle and browser evidence are ignored, together with the locally provisioned Switzer binary.

After explicit owner approval, Phase 8D.3 should baseline the atlas and keep its 2D map and equivalent index as the navigation layer. Focus any spatial experimentation on the handoff from map selection to credited field record and the Places and Nature lens continuity. Retain query, keyboard, history and reduced-motion behavior, and test the same resource and mobile gates before broadening the effect.

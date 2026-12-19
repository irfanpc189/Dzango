# Phase 8C · Cinematic choreography and navigation

## Repository and scope

Phase 8C starts from `428b451d316a4d07c34f98cec949a94a4f50ec21` on `main` in `C:\dev\DZONGA`. The recovery folder `.cache/phase8c/backup/` contains a verified Git bundle, the initial worktree and index patches, and 27 hash-checked working files. It preserves the original Phase 8B lab. Existing unrelated changes, including the local ignore and TypeScript configuration edits, were preserved.

The owner accepted Phase 8B as the creative and technical foundation. Phase 8C develops it in a separate loopback lab with the existing palette, Switzer, Unbounded and cleared documentary photographs. The original production routes, Five Treasures choreography, Living Atlas arrival and interactive 2D SVG map remain in place. The 24 individual quality targets still require owner creative approval.

## Four connected demonstrations

| Demonstration | Choreography and experience |
| --- | --- |
| **The Cinematic Arrival** | One continuous view of Pangong carries two independently scored lines of Switzer. As the camera approaches the shoreline, the second line moves inward and the type recedes. A native anchor opens the field note and leads directly into the water narrative. Phones use a shorter hold, vertical framing and smaller camera travel. |
| **The Continuous Narrative** | The shoreline, the vertical drop at Nohkalikai and the Kuttanad canal take the story from horizon to cliff to bank. The shore frames type over water, the fall pairs a vertical typographic movement with a portrait photograph, and the final spread opens sideways. A repeated seam and shared scroll cues carry the editorial line between chapters. Every chapter has a native link, a visible active state, a credited plate and readable text. |
| **Seamless Discovery** | One photographic window replaces the overlapping preview stack. Hover, focus and explicit touch selection exchange the preview while immediate native-style controls filter and sort published records. Selecting a card follows a genuine link to a destination. The matching photo can move into the new page’s hero. Back and Forward retain URL filters and the browser’s original scroll position. A separate return link restores the query and targets the selected card. |
| **The Cinematic Navigation System** | A native modal menu demonstrates coordinated opening, Escape, focus return and scroll-lock cleanup. A linked regional index exercises Ladakh, Cherrapunji and Alleppey with Places and Nature retained in the URL. Each region leads into the same destination template and can return to its exact index context. The original geographical map stays in the production Living Atlas. The lab navigation also links to the optional WebGL passage. |

## Phase 8B findings and fixes

At a sampled point in the original Phase 8B WebGL passage from Ladakh to Cherrapunji, the incoming headline was already present while the outgoing and incoming photographs shared the frame. About 6.12% of that frame matched the renderer’s dark recess colour. The sample shows exposed transition background rather than an entirely blank render. Phase 8C puts the outgoing photograph behind the hinge and keeps the complete outgoing ledger paired with the committed photograph until the incoming cut settles. While moving, a separate live status carries the intended destination. Late or failed image loads retain a readable record. The revisited dark-area measurement and interrupted passage recording are in the browser evidence.

The previous 835 ms throttled-mobile cold WebGL result combined the first image decode, preparation and activation path. In Phase 8C the renderer still waits for an explicit opt-in. Image preparation and an optional bounded texture warm-up occur after that action. A selection encountering a cold texture can use the CSS passage immediately after decode. WebGL is an optional enhancement for a ready texture pair. The staged cold sample consequently measures time to CSS motion, while the warm sample measures time to the cached shader. Shader initialization and texture estimates are reported separately.

## Scroll and navigation architecture

- In production, the existing MotionProvider owns the one Lenis interpolation loop for fine pointers, feeds ScrollTrigger, and uses the existing shared lock for the menu and lightbox. Touch remains native. Phase 8C adds no competing production loop. The independent lab uses native wheel, touch, anchors and history, an intersection-aware controller with one queued animation frame for typography and photographic progress, and a native dialog for modal focus and input. Scroll and resizing use the same cue values. Scene observers, queued frames, pending link states, locks and shader resources release on page exit. Browser-managed scroll restoration remains active.
- The lab uses same-origin cross-document View Transitions with `pageswap` and `pagereveal`. A matching destination ID names one card image and one hero image. A forward route and the reverse history traversal use different timing. A cold, hidden or unavailable plate uses an immediate page swap and a locally embedded, attributed photographic poster behind the destination image. A browser without the transition API follows the same links. Native routing owns server responses and supersession, with immediate pending-link feedback and no WebGL startup on navigation. External links, modified clicks, downloads and new-tab actions use ordinary browser behavior.
- The installed Next.js 16.5.1 App Router `Link` contract exposes `onNavigate` for eligible client-side navigation. Its bundled guide documents the React 19.3 `ViewTransition` component and `addTransitionType` without a config flag, with a separate history limitation for framework-driven transitions. Both React exports were verified in 19.3.1. GSAP remains appropriate for an animation after the receiving route has committed. Phase 8C tests the browser-owned cross-document path in the independent lab and leaves production configuration untouched. A future soft-navigation adapter must verify the installed framework’s committed-route contract under streaming. [Next.js Link](https://nextjs.org/docs/app/api-reference/components/link#onnavigate) · [Next.js View Transition guide](https://nextjs.org/docs/app/guides/view-transitions) · [Chrome cross-document View Transitions](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document)
- Focus moves to the destination’s main landmark on a new push without scrolling it. History traversals keep browser restoration. The menu uses native dialog focus containment, Escape and explicit focus return. Live motion changes settle a passage and release shader resources. The readable HTML, native links, CSS fallback and source credits remain available through every presentation mode.

## Protected sections, content and security

The production homepage, Explore, Living Atlas and all five Five Treasures states matched across 16 paired desktop and mobile screenshots. Both protected recordings follow the same category selections and routes. Production Playwright assertions still cover keyboard focus, direction-aware plates, interruption, retained selections and reduced motion. [Pixel checks](../../playwright/.artifacts/phase8c/protected-sections/comparison.json) · [Before recordings and images](../../playwright/.artifacts/phase8c/protected-sections/before) · [After recordings and images](../../playwright/.artifacts/phase8c/protected-sections/after)

TypeScript, ESLint, automated tests, the audited 49/49-page production build, and all 30 production Playwright tests passed. The audits counted 108 cleared photos, 173 facts, and three published destinations with zero errors. The existing 33 drafts and publication controls remain protected. Both npm audit scopes returned zero registry findings. No dependency, production JavaScript or lockfile changed. Phase 6.5 security clearance continues to gate any public deployment.

The lab reuses the Phase 8B responsive photo catalogue derived from cleared photographs. It adds small local WebP posters for the three destination handoffs and preserves original creators, source URLs and license links. Its loopback server exposes no draft destination and emits `noindex, nofollow`. Switzer still uses the locally provisioned publisher binary.

## Browser results and performance

The lab passed 54 route-and-viewport checks across nine viewport sizes, with no layout overflow or unexpected console and network errors in the checked paths. Wheel, keyboard Page Down, emulated touch, native chapter links, reverse progression and a viewport rotation were exercised. Scrollbar drag result: passed (15 px scrollbar, 0 to 448 px). Physical trackpad behaviour remains unmeasured.

desktop restored at 586 px from 586 px with the same URL and history entry. The captured forward and reverse handoffs reported `forward / reverse` respectively. mobile restored at 734 px from 734 px with the same URL and history entry. The captured forward and reverse handoffs reported `forward / reverse` respectively. Discover restored the query, the Ladakh state filter and name sorting on browser Back. The manual link returned to the relevant card. In the field index, Cherrapunji and Nature were retained across a destination round trip. Escape restored menu focus and unlocked scrolling. The lab verified direct entry, reload, native Forward, the slow-photo route, an interrupted request, a 404 return path, reduced-motion changes during an active shader, WebGL-disabled navigation and no-script discovery. A scripted session completed 30 round trips in 19.711 seconds without stale link feedback or a scroll lock.

At the sampled hinge, the dark recess colour fell from 6.12% to 0.04% of the image area. Colour matching counts any photograph pixels close to that colour. The ledger retained the outgoing Ladakh headline while the hinge was active, rapid selection captured a new in-flight frame, and context loss returned to readable CSS with zero resident shader textures. [Browser verification data](../../playwright/.artifacts/phase8c/performance/qa.json)

Startup profiles use the same Chromium host, 1440 × 900 desktop, and Pixel 7 emulation at 390 × 844 with 4× CPU, 125 ms latency and 1.6/0.75 Mbps throughput. Opening medians use three fresh contexts, and the other routes use the midpoint of two. JS transfer shows measured external JavaScript bodies, with the 4.05 KiB lab handoff script delivered inside HTML. The two openings use different photographs and composition. The numbers describe each rendered experience rather than an isolated engine delta.

| Experience | Desktop LCP | Throttled mobile LCP | Desktop / mobile CLS | External JS desktop / mobile | Mobile image transfer |
| --- | ---: | ---: | ---: | ---: | ---: |
| Phase 8B opening | 0.096 s | 1.240 s | 0.001502 / 0.001491 | 4.80 / 4.80 KiB | 122.12 KiB |
| Cinematic Arrival | 0.108 s | 0.904 s | 0.001574 / 0.000730 | 6.41 / 6.41 KiB | 75.30 KiB |
| Continuous Narrative | 0.108 s | 0.904 s | 0.001279 / 0.000884 | 6.41 / 6.41 KiB | 75.30 KiB |
| Seamless Discovery | 0.132 s | 0.988 s | 0.001342 / 0.000769 | 10.04 / 10.04 KiB | 356.65 KiB |
| Cinematic Navigation | 0.086 s | 1.138 s | 0.001986 / 0.003693 | 3.31 / 3.31 KiB | 101.66 KiB |

The previously measured production homepage LCP remains 3.484 s under throttling. No production runtime, bundle or navigation code changed in this phase. The LCP candidate and the full-resolution hero decode can occur at different times. Raw samples record both.

Navigation timings are medians of three cold destination visits. Feedback is the DOM update from the click event, and content visible includes Playwright observation delay. The cold passage measures time to a visible CSS cut after decode. The cached passage measures the prepared WebGL cut. SwiftShader frame intervals are a lab timing proxy, with intervals over 34 ms marked separately. Memory is an RGBA texture estimate that excludes the framebuffer, browser decoder and driver. Long tasks are the largest observed in the passage run.

| Profile | Click to feedback DOM | Click to destination heading | Cold CSS / cached WebGL cut | Opt-in renderer initialization | Cached frame intervals >34 ms | Largest long task | Cached texture estimate | Textures after disable |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| desktop | 1 ms | 103 ms | 33 ms / 4 ms | 21 ms | 0 / 47 | 52 ms | 11.76 MiB | 0 |
| mobile | 4 ms | 385 ms | 497 ms / 35 ms | 200 ms | 0 / 49 | 171 ms | 0.92 MiB | 0 |

[Startup samples](../../playwright/.artifacts/phase8c/performance/startup.json) · [Navigation and rendering profiles](../../playwright/.artifacts/phase8c/performance/summary.json)

## Local launch and evidence

From `C:\dev\DZONGA`, with the existing dependencies and local Switzer in place:

```powershell
npx --no-install tsx .cache/phase8b/prepare.ts
node .cache/phase8c/prepare.cjs
node .cache/phase8c/server.cjs
```

Open [the Phase 8C loopback lab](http://127.0.0.1:3090/). Use the chapter links and Menu to visit Arrival, Narrative, Discover and Navigation. The navigation index links to the photographic passage. In Discover, filter before choosing a result, then use browser Back and Forward and the explicit return link to compare restored context. In the passage, choose a photo first with CSS, then opt into WebGL. Ctrl+C stops the manual server.

With ports 3089 and 3090 free, `powershell -NoProfile -File .cache/phase8c/run.ps1 all` records browser evidence and runs the matched startup profiles. The performance runner starts the preserved Phase 8B lab alongside Phase 8C.

| Review | Evidence |
| --- | --- |
| Arrival at rest and in motion | [Desktop rest](../../playwright/.artifacts/phase8c/01-cinematic-arrival/desktop-rest.png) · [Mobile kinetic](../../playwright/.artifacts/phase8c/01-cinematic-arrival/mobile-kinetic.png) |
| Continuous narrative | [Desktop drop](../../playwright/.artifacts/phase8c/02-continuous-narrative/desktop-fall.png) · [Mobile current](../../playwright/.artifacts/phase8c/02-continuous-narrative/mobile-bank.png) |
| Full scroll sequences | [Desktop forward and reverse](../../playwright/.artifacts/phase8c/02-continuous-narrative/desktop-forward-and-reverse.webm) · [Mobile forward and reverse](../../playwright/.artifacts/phase8c/02-continuous-narrative/mobile-forward-and-reverse.webm) |
| Discover and destinations | [Desktop filtered](../../playwright/.artifacts/phase8c/03-seamless-discovery/desktop-filtered.png) · [Mobile destination](../../playwright/.artifacts/phase8c/03-seamless-discovery/mobile-destination.png) |
| Menu, field context and restoration | [Menu](../../playwright/.artifacts/phase8c/04-navigation-system/desktop-menu.png) · [Nature lens](../../playwright/.artifacts/phase8c/04-navigation-system/mobile-field.png) · [Restored desktop query and position](../../playwright/.artifacts/phase8c/navigation/desktop-restored.png) |
| Full playback | [Desktop journey](../../playwright/.artifacts/phase8c/desktop/full-journey.webm) · [Mobile journey](../../playwright/.artifacts/phase8c/mobile/full-journey.webm) · [Interrupted and failed routes](../../playwright/.artifacts/phase8c/navigation/rapid-and-failed-navigation.webm) |
| Accessibility and renderer alternatives | [Live reduced motion](../../playwright/.artifacts/phase8c/accessibility/live-reduced-motion.webm) · [WebGL disabled](../../playwright/.artifacts/phase8c/accessibility/webgl-disabled.webm) · [Context loss](../../playwright/.artifacts/phase8c/accessibility/context-loss-and-interruption.webm) |
| Passage comparison | [Phase 8B hinge](../../playwright/.artifacts/phase8c/comparison/phase8b-hinge.png) · [Phase 8C hinge](../../playwright/.artifacts/phase8c/comparison/phase8c-hinge.png) |

## Review limits and next phase

The browser sessions use isolated Chromium and emulated touch. Screen-reader behavior, physical trackpads and phones, Safari and field performance still require review. Chromium frame intervals are a scheduling indicator. The software WebGL samples do not establish physical GPU throughput or thermal limits.

After owner approval, Phase 8D.1 should scope one homepage arrival integration with bounded camera progression, a readable still state and the approved brand treatment. Preserve Five Treasures and compare its established screenshot and interaction evidence again. Gather physical-device LCP and motion data before opting more readers into shaders. Production Explore integration stays in Phase 8D.2, and the full production shared-element rollout stays in Phase 7C.3.

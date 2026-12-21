# Editorial film connected journey review

Baseline is `b0c6ff2d2fb254db444735683e5cd06bbd516c1e`, with Next.js 16.5.3. The [audit](PHASE_EDITORIAL_CHOREOGRAPHY_AUDIT.md) and [roadmap](../phases/PHASE_EDITORIAL_CHOREOGRAPHY_ROADMAP.md) supply the reference and design lock. This pass is scoped to Home → Explore → Ladakh → Ladakh regional monograph. The work remains local for owner review.

The new choreography uses the same paired moving frame edges to connect a photographic subject to its title. The edges shift direction between choosing and reading. They respond to native scroll and disappear at the end of the motion. This takes FORMAT's idea of changing the reader's attention inside a frame and Vita Travel's shift from image to editorial claim. The earlier live FORMAT limitation remains documented in the audit.

| Moment | How to see it |
| --- | --- |
| Home | Scroll from Pangong Tso toward the first monograph. A temporary exposure draws attention into the Nongriat photograph while the upper title edge traces into view. Existing title and photo arrival choreography remains in place. |
| Explore | Scroll the first few hundred pixels, then reverse. The registration edges move along the heading. The destination selector, its photo and caption timing, and the existing Explore-to-Ladakh cut remain in place. |
| Ladakh destination | Scroll past the photo and practical-information row toward **Sense of place**. The edges bracket the title, and its text settles before the long-form passage. |
| Ladakh regional monograph | Scroll into the opening title and reading sequence. The registration direction changes again. This cue is scoped to Ladakh. |

One CSS scroll-timeline approach owns the new transient cues. It adds no scroll controller, JavaScript animation lifecycle, overlay that captures input, dependency, or WebGL requirement. Reduced motion and no-script browsing omit the cues. Existing browser history, shared snapshots, focus, Five Treasures, Living Atlas map, signature opening, homepage return and gallery behavior remain within their established paths.

## Matched review evidence

| Viewport | Control | Film pass |
| --- | --- | --- |
| Desktop | [Recording](../../.cache/editorial-film/control/journey-1440.webm) | [Recording](../../.cache/editorial-film/final/journey-1440.webm) |
| Mobile emulation | [Recording](../../.cache/editorial-film/control/journey-390.webm) | [Recording](../../.cache/editorial-film/final/journey-390.webm) |

Both journeys ran the same actions, including gallery open, arrow, Escape, regional arrival, Back and Home return. The signature introduction was already marked seen so the recordings expose the new page-to-page beats. Every recorded route journey completed without page exceptions and restored focus after dismissing the gallery. [Final journey observations](../../.cache/editorial-film/final/journey.json) · [Home frame](../../.cache/editorial-film/cue-1440-premise.jpg) · [Ladakh essay frame](../../.cache/editorial-film/cue-1440-essay.jpg)

All eight cue probes activated and returned to the same sampled opacity on reverse scroll. Reduced-motion and disabled-script checks suppressed the cues. The nine-viewport resting comparison measured headline wrapping, served Switzer bytes, frame rectangles, colors, padding and margins. Eighty of 81 rows matched on the first sweep. The remaining 1920 px Living Atlas row had identical rectangles and differed only in when Chrome serialized one computed auto margin. A targeted recheck after two frames matched exactly. [Cue probes](../../.cache/editorial-film/cue-verification.json) · [Resting comparison](../../.cache/editorial-film/final-parity.json) · [Atlas recheck](../../.cache/editorial-film/atlas-parity-recheck.json)

The [local production preview](http://127.0.0.1:3210/) awaits owner creative review. Mobile evidence uses emulation. Public deployment remains a separate decision, with Vercel prebuilt verification and any required font provider-access confirmation outstanding.

The final production build generated 49 routes and passed the image, fact and publication audits. TypeScript and unit tests passed. ESLint reported the existing private hero-lab image warning and no errors. Playwright passed **112/112**, including the nine viewport sweeps, all 36 regional monographs, isolation of 33 draft destinations and the protected motion and navigation checks. [Build log](../../.cache/editorial-film/final-build.log) · [Playwright log](../../.cache/editorial-film/final-e2e.log)

## Matched mobile performance

Three fresh Pixel 7 Chrome contexts per route and version used 4× CPU throttling, 150 ms RTT and 1.6 Mbps download on loopback. Both servers used warm image caches. Median LCP measured 1,952 → 1,900 ms on Home, 1,448 → 1,444 ms on Explore and 1,108 → 1,068 ms on Ladakh. Maximum measured CLS was unchanged and below 0.001. The longest measured task across these loads was 280 → 282 ms. These samples describe cold browser loads under lab conditions. Physical-device frame timing remains outside their scope. [Raw comparison](../../.cache/editorial-film/final-performance.json)

## Owner recording follow-up

The 31-second owner recording shows the port 3210 build. At 14.5 seconds Explore is moving upward through the new frame cue, and around 15 seconds the older grid settles with the left headline visibly lower than the plate. The subsequent alignment correction already addresses this at rest. At 12.5 and 14 seconds, the Explore results mask partially hides the Alleppey heading in opposite scroll directions. The refinement restores Explore's original directional registration without a text mask. It also removes the similar reversible mask from the Ladakh “Sense of place” heading while retaining its framing cue.

The Explore-to-Ladakh passage is visibly in flight around 17.25 seconds and the title and image are settled by 17.75 seconds. Those sampled frames do not show a persistent transform. Explicit links, browser history and upward scrolling were assessed separately. The approved route cuts, preview selector and photographic motion remain intact. The ScrollTrigger diagnostic on the aligned control recalculated the homepage end boundary at resize, detached the old scene on Explore, and remounted the scene on Back at the restored scroll position. [Lifecycle check](../../.cache/editorial-refinement/lifecycle.json)

The refined [production preview](http://127.0.0.1:3212/explore) passed all 35 targeted motion, Explore and homepage-history tests. In the matched desktop and mobile runs, all 229 fully visible samples of the Alleppey result title had no clip path. Explore's heading settled with no transform after browser Back in both runs. [Desktop control](../../.cache/editorial-refinement/aligned-control/1440.webm) · [Desktop refined](../../.cache/editorial-refinement/refined/1440.webm) · [Mobile control](../../.cache/editorial-refinement/aligned-control/390.webm) · [Mobile refined](../../.cache/editorial-refinement/refined/390.webm) · [Final tests](../../.cache/editorial-refinement/final-tests.log)

## Owner approval and reliability closure

The owner approved the complete editorial film experience and website-wide spatial refinement across all eight review areas. The approval includes the Explore headline alignment, forward and reverse choreography and desktop spacing corrections. The introduction, Five Treasures, Explore selector, Living Atlas map and homepage return retain their approved implementations.

Cold-load diagnostics reproduced the missing intro stage when delayed assets or CPU contention exceeded the 1.5-second readiness budget. The active-stage skip test now pauses Playwright's clock during resource delivery and resumes it before interacting with Skip. All stage, image, visibility and inline cleanup assertions remain. The production deadline and choreography are unchanged. Real-time keyboard, hydration watchdog and failed-asset cases continue to exercise the fallback. The original intermittent traces remain insufficient to identify which resource or task missed the budget.

Final verification on the checkpoint candidate passed 112/112 Playwright tests. Three introduction cases passed eight consecutive repetitions each across three workers. Both production distributions generated 49/49 routes, and content audits passed for 474 cleared photographs, 820 facts and three published destinations. Regional coverage and isolation of all 33 destination drafts passed. The Switzer and Next.js security checkpoint files retain their approved contents.

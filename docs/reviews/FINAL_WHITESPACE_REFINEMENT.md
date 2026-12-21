# Final whitespace refinement

The approved production preview on port 3213 served as the comparison baseline. The baseline sweep recorded all 44 content routes at nine viewport sizes. It scrolled through full pages at desktop, tablet and phone widths and captured long catalogues in tiles when Chromium could not encode a single image. The desktop contact sheets cover all 36 monographs and the main route families. Layout measurements were taken with reduced motion. Normal-motion interactions are covered by the browser regression suite.

## Targeted desktop changes

At 1440 px, all values below are CSS pixels.

| Location | Cause | Before → after |
| --- | --- | --- |
| Home featured dispatches | Major section padding accumulated above and below the dispatches | 122.4 → 92.16 per edge |
| Destination activities on Ladakh, Alleppey and Cherrapunji | Major section padding separated the activity grid from the preceding gallery and following interlude | 122.4 → 90 per edge |
| Destination onward links | Major trailing padding prolonged the approach to the footer | 122.4 → 86.4 below |
| Regional cinematic interludes | Major trailing padding left an empty dark band below the verified story | 122.4 → 86.4 below |
| Credits catalogue | Major trailing padding extended the end of an already long catalogue | 122.4 → 86.4 below |

The rules begin at 1024 px. The narrower layouts, photo framing and typography retain their baseline styles. The landing photographs, sticky reading context and staggered editorial columns provide context and contrast. This pass kept their geometry, the Explore heading alignment, Five Treasures and the Atlas map.

## Introduction reliability

The unchanged preview was tested in 16 fresh Chrome contexts. Four ordinary cold loads and four rapid Escape runs displayed the stage and cleared it successfully. In four runs delaying matching font and image requests by 1.9 seconds, and four runs at 4× CPU slowdown, the stage never activated and the resting headline remained visible. The DOM trace showed the pending guard clearing around 1501–1505 ms with delayed requests and around 1802–2269 ms with CPU slowdown. The application intentionally declines to start the sequence when readiness misses its 1500 ms budget. A test that expects the stage under those conditions can fail even when the fallback works. This reproduces the original failure signature. The original traces lack the readiness markers needed to conclusively assign their exact cause. Choreography, deadlines and regression assertions are unchanged.

Local evidence is under .cache/final-space, including intro.json, before/measure.json and the full-page captures.

## Final verification

- Both production distributions generated 49/49 routes. Audits passed for 474 cleared photographs, 820 facts and three published destinations.
- Playwright passed 112/112, including protected interactions, homepage return geometry and publication boundaries. The dedicated introduction skip test passed four more consecutive runs.
- The final layout sweep returned 396/396 HTTP 200 responses and zero horizontal overflow. The 36 screenshot pairs in comparison.html cover the corrected sections and representative monographs at desktop, tablet and phone widths.
- Three emulated Pixel 7 samples per route at 4× CPU slowdown, 150 ms latency and 1.6 Mbps gave median LCP of 1.74 s on Home, 1.34 s on Explore and 1.16 s on Ladakh. Maximum measured CLS was 0.00052. Physical-device performance remains unverified.

## Owner approval

All eight creative review areas are approved. The measured spacing changes and protected baseline are accepted. The introduction's active-stage skip regression now uses a controlled startup clock, with the production deadline still exercised by separate fallback tests. Physical-device and manual screen-reader checks remain outstanding. See the [editorial film implementation review](PHASE_EDITORIAL_FILM_IMPLEMENTATION_REVIEW.md) for closure validation.

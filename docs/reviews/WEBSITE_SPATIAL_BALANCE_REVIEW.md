# Spatial balance review

Owner review candidate on main, based on b0c6ff2. The comparison starts with the inherited Explore alignment and reverse choreography already applied.

## Composition

Values in CSS pixels at 1440 × 900. Paired values are top and bottom unless specified.

| Section | Before | After | Reason |
| --- | --- | --- | --- |
| Home idea chapter | 122 / 122 | 95 / 86 | Bring the premise closer to the opening and its following dispatches |
| Home atlas preview | 86 / 86 | 72 / 72 | Shorten the approach to the index |
| Explore arrival bottom padding + margin | 94 + 72 | 62 + 53 | Bring the first results closer to search |
| States reader top margin | 158 | 101 | Keep the selected region nearer its opening composition |
| Regional paper and sand chapters | 122 / 122 | 86 / 86 | Reduce cumulative gaps over consecutive chapters |
| Destination essay | 122 / 122 | 94 / 94 | Carry the opening directly into the story |
| Destination gallery | 122 / 122 | 86 / 86 | Group the plates with the preceding text |
| Living Atlas field | 130 / 115 | 86 / 94 | Keep selection and record in closer sequence |
| Credits header | 152 / 72 | 132 / 56 | Shorten the lead-in to verified photography |
| Credits catalogue top | 86 | 65 | Reduce stacked spacing at the colour boundary |

The rules are local to each section. On narrow phones some minimums increase to maintain space around stacked text and pictures. At 390 px the regional chapter and gallery inset is 56 px instead of 48 px and the essay inset is 58 px. The Explore gap contracts from 68 to 56 px. Menu dimensions matched before and after at 1440, 768 and 390. No changes to shared gutters, image sizing, protected animations, global scrolling or pin durations.

## Evidence

Local evidence is in .cache/spatial-balance. Open comparison.html for 54 paired views across desktop, tablet and phone. The scroll-aligned captures measure layout. Some baseline lazy images were still pending at capture, including the Kerala chapter. The regional screenshots are representative samples. The automated settled layout sweep used reduced motion on 44 routes at nine sizes, including 324 regional combinations per pass. Both passes returned 396 HTTP 200 responses with zero horizontal document overflow.

Normal motion checks activated and reversed eight cues. Reduced motion and no-script alternatives passed. The Home trigger end recalculated from 900 to 810 after resize, detached on Explore and returned on Back at scrollY 1560 without a lock. Explore recorded 122 desktop and 112 mobile heading samples without masking. Back from Ladakh left no heading transform or page error. See refined/1440.webm and refined/390.webm.

Three fresh emulated Pixel 7 contexts per route at 390 × 844, 4× CPU slowdown, 150 ms latency and 1.6 Mbps downstream. Median LCP was 1860 ms on Home, 1352 ms on Explore and 1160 ms on Ladakh. Maximum measured CLS was 0.00052. Long tasks reached 282 ms. These are local post-change samples only. Physical-device results and a matched performance improvement are unverified.

Both production builds generated 49/49 routes. Audits cleared 474 photographs, 820 facts and three published destinations. The initial browser run passed 111/112. The introduction skip check missed the transient stage once more in three isolated attempts. Both failed traces showed HTTP 200 responses and slow resource delivery. The precise cause remains unconfirmed. The protected introduction and test assertions remain unchanged.

Final unchanged production rerun passed 112/112 in 3.8 minutes. TypeScript and unit tests passed. ESLint returned zero errors and one existing image-element warning in the hero lab. Git diff whitespace checks passed.

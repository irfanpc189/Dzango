# Phase 8D.2R Final Review

## Technical stabilization on 2026-12-14

Homepage and Explore await creative approval. The owner rejected the States refinement. The working tree retains those changes. The backup at `.cache/stabilization-recovery-20261214-105149/` includes the verified Git bundle at `15ba5cc`, 262 tracked and non-ignored working-tree paths with matching hashes, status and staged diff. Ignored local assets and generated artifacts remain in place.

The fresh production build used `DZONGA_LOCAL_DIST=1`. HTTP smoke checks passed for localhost and 127.0.0.1 on port 3184 after startup, and isolated Playwright Chrome returned HTTP 200. Keep the preview process and browser in the same execution context and wait for HTTP readiness before starting tests. This run does not establish why each historical server stalled.

Variant A shares the motion provider but renders a sticky lab scene and a scale-only tween. Production uses a different trigger range, layered introduction, photographic perspective and title transforms. The comparison is a reference for perceived motion rather than an identical control. The first desktop production trace reached y=0, with p95 frame interval 16.8 ms and a 316.7 ms maximum gap. The 390 px wheel trace also reached y=0 with p95 16.8 ms. The traces alone do not establish the source of the owner-reported snap or clear it for acceptance.

The local backup also includes the ignored Switzer binary, verified separately by SHA-256 `D1BF801FFB1A6096DEF70A7C532255722AD87D948B13A8A586E342F7091F8EE4`. Keep it local.

### Near-top camera discontinuity

The production transform at y=1 had matrix scale 1.0201 and homogeneous divisor 0.974368, yielding a projected scale of about 1.047 near the transform origin. At y=0 the divisor became 1 and the projected scale dropped to 1.020. The handheld layer showed the same pattern at lower magnitude. Variant A stayed at 1.020 across y=1 to y=0. Production interpolated both camera distance and z from zero, so their ratio stayed nearly constant until zero progress. The hero tween now keeps camera distance at 1250px while z approaches zero, and the separate `onLeaveBack` write has been removed. The scroll driver, zoom endpoints and image composition are preserved. The new browser regression tests projected scale using the matrix divisor.

The baseline suite reached assertions in all 47 tests and returned 41 passes and six failures. Two responsive sweeps timed out while decoding offscreen lazy dispatch images. Scrolling each image into view before awaiting decode retained the assertion and passed both focused retests. The desktop smooth-anchor test exposed repeated `ScrollTrigger is not defined` errors from a type-only import in the hero scroll callback. The callback now imports ScrollTrigger at runtime. Three Atlas tests failed on focus, plate geometry and cut activation. The document handler intercepted Atlas links and wrote their fragment with History API, which leaves CSS `:target` stale. Atlas choices now use the browser fragment behavior required by the existing record and focus implementation.

Six unthrottled Explore-to-Ladakh trips measured median click-to-visible-heading latency of 85.4 ms at 1440 × 900 and 78.4 ms at 390 × 844. Long tasks in Explore measured 99/71 ms and 91/68 ms respectively. Post-GC heap from trip one to six grew from 4.89 to 5.88 MB and from 4.72 to 5.88 MB. Node counts held at 394 on both, and listener counts were 390 → 390 and 387 → 390. Six trips are too few to classify the growth. The narrow profile used a desktop input context at mobile width, so these timings do not replace throttled touch-device measurements.

Evidence is under `.cache/stabilization-browser/`. Desktop and narrow recordings from the baseline build are `page@4d1ec17e78672bbfbcef3fcaa487cf7e.webm` and `page@660fb6c5c99f25129fda2276c3a91a43.webm`. The folder also contains screenshots, raw frame traces and navigation measurements.

Run from the repository in PowerShell:

```powershell
$env:DZONGA_LOCAL_DIST = '1'
npm run build
& .\scripts\test-production-browser.ps1 -Port 3189
& .\scripts\test-production-browser.ps1 -Port 3189 -Probe
```

For recordings, set `PLAYWRIGHT_BROWSERS_PATH` to the local Playwright browser cache containing FFmpeg and add `-Record` to the probe invocation.

Fresh-build wheel traces in `.cache/stabilization-after/` measured desktop projected scale **1.020129 → 1.020000** from y=1 to y=0, compared with **1.046935 → 1.020000** before. At 390 px the corresponding measurements were **1.020012 → 1.020000** after and **1.029910 → 1.020000** before. The final traces include full hero exit, return and rapid reversals. Both sizes recorded a p95 frame interval of 16.8 ms. The maximum was 116.6 ms on desktop and 17.7 ms at 390 px in the recorded run. Desktop frame pacing and the previously reported throttled mobile performance remain distinct follow-up measurements. Physical trackpad and GPU/compositor experience still require owner review.

On the final build, the same six-trip navigation probe measured medians of **85.7 ms desktop** and **72.3 ms at 390 px**. Explore reported one long task at each size, 77 ms and 75 ms. Post-GC heap rose from 4.89 to 5.88 MB and 4.72 to 5.88 MB respectively. Final live node counts were 394 and final listener counts were 389 in both contexts. These counts do not establish a long-run leak or prove heap stability.

The first 48-test run on the fixed-camera build passed the new projection test and all earlier failing cases. One desktop interruption test accidentally activated the Ladakh link under its fixed mouse coordinate. The failure snapshot showed the destination route. The test now sends the same trusted pointer-down, moves before releasing to avoid activating the link, and explicitly checks the original fragment before asserting cancellation and scroll position.

The complete rerun passed **48 of 48** tests in 47.9 seconds against the fixed-camera production build on port 3190. It included all nine established responsive sweeps, the new projected-scale regression, smooth anchors, interruption, cross-route navigation, browser history, scroll and focus restoration. The production build generated 50 pages, and the audits reported 108 cleared images, 173 facts and three published destinations with zero errors. The four npm regression suites passed. Eight protected implementation files, including the three States refinement files, matched the recovery snapshot by hash.

Owner evidence is in `.cache/stabilization-after/` with `hero-1440.webm`, `hero-390.webm`, the matching homepage and Variant A screenshots, and the raw frame and navigation data. The complete Playwright log is `.cache/stabilization-acceptance.log`.

Date: 2026-12-12  
Repository: `C:\dev\DZONGA` on `main`  
Scope: cinematic performance implementation and validation.

## Implemented

- Same-route fragment navigation commits through `history.pushState`, avoiding the browser's synchronous native fragment jump while preserving URL fragments and Back entries.
- Lenis uses `lerp: 0.16` and `smoothWheel: true` to reduce the excessive interpolation tail while preserving desktop-only ownership, native mobile touch scrolling, interruption and cleanup.
- The standalone altitude rendering test now runs with a test-only `next/navigation` shim. Production components are unchanged; the shim supplies only the prefetch surface required by `SiteHeader` outside an App Router.
- Explore browser expectations now distinguish the intentional production published-only catalogue from the development draft-inclusive catalogue by detecting the existing development status control. Publication policy was not changed.
- Playwright configuration can use an isolated system Chrome executable through `DZONGA_CHROME_PATH`; the default fallback is the installed system Chrome path on this Windows environment. No personal Chrome profile is opened.

## Automated validation

- `npm run build`: passed.
- Image audit: 108 cleared photographs, 0 errors.
- Fact audit: 173 facts, 0 errors.
- Publication audit: 3 published destinations, 0 errors.
- Static generation: 49 routes.
- `npm test`: passed all four suites after the harness correction.
- `test:altitude`: passed all structured and generic altitude cases.
- Targeted TypeScript, ESLint and `git diff --check`: passed.

## Browser validation limitation

The production server was started from the existing build on `127.0.0.1:3070`; a listener was observed independently. Playwright launched with system Chrome, but browser contexts from this execution environment consistently received `ERR_CONNECTION_TIMED_OUT` for `http://127.0.0.1:3070/`. The suite therefore recorded 47 infrastructure failures before application assertions could run.

This review does not claim verified results for trusted anchor clicks, hero zoom correction, Explore-to-destination latency, before/after performance traces, recordings, console/network inspection or visual regression evidence. The cached Phase 8D.2R measurements remain the valid baseline.

## Remaining owner-review items

1. Run Playwright from the owner’s Windows session that can reach the loopback server, using `DZONGA_BASE_URL=http://127.0.0.1:3070`.
2. Capture trusted anchor clicks, hero forward/reverse traces, navigation latency and desktop/mobile recordings under matched conditions.
3. Confirm no memory/listener accumulation and verify reduced-motion behavior.
4. Review cinematic quality in real interaction; technical tests do not constitute creative approval.

Phase 8D.3 remains on hold. The official objective remains **Awwwards Honorable Mention**. No push or deployment was performed.

## Browser validation recovery

The original 3070 process was listening on `127.0.0.1:3070` but did not return HTTP responses; both `Invoke-WebRequest` calls to `127.0.0.1` and `localhost` timed out. WinHTTP reported direct access and no proxy environment variables were present. The process was left untouched.

A fresh production preview was started on `127.0.0.1:3071`. Both localhost and IPv4 PowerShell requests returned HTTP 200. The one-test Playwright smoke passed, proving browser-to-server connectivity on the fresh process.

The full suite then ran against 3071: **42 passed, 5 failed**. The five failures were not connectivity failures:

- Two Phase 6D image-decode waits timed out at 1440×900 and 390×844.
- Three existing Living Atlas timing/focus expectations failed (`toBeFocused`, plate geometry before image readiness, and an animation-count wait).
- All anchor-navigation tests passed.
- Explore tests, Five Treasures, reduced-motion checks, route sweeps at the other viewports, gallery interactions, Lenis startup and homepage motion checks passed.

Focused post-change profiles are in `.cache/phase8d2r-diagnosis/after-nav.json`, `after-mobile-nav.json` and `after-hero.json`:

| Profile | Result | Frame evidence |
|---|---:|---|
| Desktop Home → Explore | 64 ms | 61 FPS, max gap 16.8 ms, 0 long tasks |
| Desktop Explore → Ladakh | 121 ms | 55.8 FPS, max gap 33.4 ms, 0 long tasks |
| Mobile Home → Explore | 674 ms | 56.8 FPS, max gap 83.4 ms, 1 long task |
| Mobile Explore → Ladakh | 237 ms | 56.1 FPS, max gap 133.3 ms, 1 long task |

The mobile destination latency is below the 500 ms target in this matched run, but the frame-gap and long-task evidence means the experience is not yet cleared as stutter-free. Desktop hero profiling remained near 60 FPS; reversal response samples were approximately 113–524 ms, with 37–46 scroll-without-zoom samples, so the saturation/dead-zone issue remains open rather than resolved.

Recordings were not generated by the existing focused harness. The browser suite produced screenshots and traces for the five failures under `playwright/.artifacts/test-results/`; owner-facing desktop/mobile motion recordings remain outstanding.

## Hero reverse-scroll correction

Root cause confirmed: the hero's `home-hero-depth` ScrollTrigger was scrubbed correctly while the hero was active, but a reverse native wheel sequence after the hero had been fully left could reach the first re-entry frame before Lenis emitted the next settled scroll update. The depth layer retained its last offscreen transform until ScrollTrigger was updated, producing the observed freeze-then-snap effect.

The correction is scoped to `useCinematicHero`: native `scroll` and `wheel` events now schedule one `ScrollTrigger.update()` per animation frame. Cleanup cancels the pending frame and removes both listeners. No global Lenis settings, hero composition, photo, typography or unrelated sections were changed.

Validation used the fresh production build on `127.0.0.1:3072`, fine-pointer system Chrome and trusted `page.mouse.wheel` input. The probe moved forward beyond the hero, reversed slowly through it, then applied repeated direction reversals while recording `scrollY` and the depth transform. The return sequence recorded scale `1.058` at y=602, `1.0525` at y=440, `1.0474` at y=397, `1.0285` at y=239, `1.0135` at y=113 and `1.0000` at the top. No stale transform persisted through the active return range and no discontinuous reset was observed. Raw evidence is `.cache/phase8d2r-diagnosis/reverse-hero-validation.json`.

The production build and content audits passed after the correction. Full owner-facing recordings remain outside this focused probe and still require capture if requested.

## Full hero exit/re-entry correction

Owner video evidence identified a second, boundary-specific issue. The previous `home-hero-depth` end boundary, `bottom 46%`, caused the zoom to saturate at `1.058` while the page was still in the monograph approach. Returning from below therefore held the final hero transform until the trigger boundary was crossed, creating a visible discontinuity.

The confirmed correction keeps the same hero photograph, composition, values and linear scrub, but extends the existing ScrollTrigger range to `end: 'bottom top'` and enables `invalidateOnRefresh`. The prior native scroll synchronization remains in place. No duration increase, extra easing, global Lenis change or visual redesign was introduced.

Fresh production validation used trusted wheel input on `127.0.0.1:3073`: full forward exit, deep monograph scroll, slow reverse re-entry and repeated direction reversals. Recorded return scales were `1.0499` at y=775, `1.0383` at y=595, `1.0268` at y=416, `1.0311` at y=483, `1.0260` at y=403, `1.0153` at y=238 and `1.0052` at y=80. This demonstrates continuous transform response across the former saturation boundary. The recording is [reverse-hero-validation.webm](../../.cache/phase8d2r-diagnosis/recordings/page@ad688b4d968fb638b134ac2f55852f0a.webm); raw samples are `.cache/phase8d2r-diagnosis/reverse-hero-validation.json`.

## Transform-owner A/B correction

The pipeline inspection found a competing owner that was not visible in the ScrollTrigger trace: global `.hero-image img` CSS supplied `transform: scale(1.02)` and a hover `transition`, while GSAP owned the nested `.hero-depth-layer`. The desktop editorial override removed the transition only for one media branch, leaving the photograph transform architecture split across CSS and GSAP.

The alternative architecture makes the depth layer the sole scale/translation owner. The editorial hero image now has `transform: none` and `transition: none` at every breakpoint, while the GSAP cue preserves the previous effective crop endpoints by animating the parent from `1.02` to `1.078` on desktop and `1.02` to `1.048` on handheld. No easing duration was increased and the zoom remains active.

The post-change system-Chrome recording on fresh build `127.0.0.1:3074` shows full exit, deep monograph traversal, slow re-entry and repeated reversals. Return samples were `1.0704` at y=782, `1.0600` at y=620, `1.0476` at y=428, `1.0511` at y=482, `1.0466` at y=412, `1.0344` at y=223 and `1.0259` at y=91. A/B recordings are [pre-owner-consolidation](../../.cache/phase8d2r-diagnosis/recordings/page@ad688b4d968fb638b134ac2f55852f0a.webm) and [single-owner result](../../.cache/phase8d2r-diagnosis/recordings/page@2f0de64588b516ce2c2bbf8e4770cee9.webm). The final recording demonstrates the corrected architecture but remains pending owner review. These recordings were produced without a visible browser window; a later headed attempt could not complete because the 3074 preview was no longer responding, so no headed hardware-acceleration claim is made.

## Near-top reverse correction

Owner feedback narrowed the remaining defect to the final approach to scroll position zero. Source inspection found no `onLeaveBack` state restoration on `home-hero-depth`; the trigger could therefore finish scrub interpolation while the separate intro timeline had already cleared its own layer transform. A targeted `onLeaveBack` callback now reasserts the depth layer's authored start state (`scale: 1.02`, zero translation and z) without changing Lenis, scrub architecture or other sections. The `?heroDebug=1` diagnostic path records GSAP updates, trigger progress, computed parent/image transforms and style mutations for frame-level validation.

The fresh 3076 production preview was reported ready but was not reachable from this execution environment: both PowerShell HTTP requests and Playwright timed out. Therefore the exact near-zero frame and before/after browser evidence remain pending owner-local validation; this correction is not declared owner-verified.

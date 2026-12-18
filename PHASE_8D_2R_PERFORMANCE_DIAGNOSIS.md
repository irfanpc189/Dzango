# Phase 8D.2R Performance Diagnosis

Date: 2026-12-12  
Repository: `C:\dev\DZONGA`  
Branch: `main`  
Scope: diagnosis only; no application fixes were implemented.

## Executive finding

The recovered evidence does not show a general Chromium frame-rate failure. Normal desktop hero, HiDPI hero, and the slow HiDPI profile all recorded approximately 60.2 FPS, with no frame gaps over 25 ms and no long tasks during the hero zoom sampler. The reported stutter is therefore most consistent with interaction-curve discontinuities and main-thread/network work during navigation, rather than a continuously overloaded animation loop.

The two highest-confidence issues are:

1. Hero zoom has a response dead zone: scroll continues while the zoom value remains unchanged on many sampled frames, especially in the HiDPI profiles.
2. Mobile route activation can block the animation with a long task and image/RSC work. The recovered slow mobile Home → Explore sample reached 55.5 FPS, a 116.7 ms maximum frame gap and one 111 ms long task.

Global anchor navigation is implemented and was separately verified by the recovered 8-test anchor suite. The occasional native-looking jump is not evidence that the implementation is absent; it indicates a race or an activation path that bypasses the smooth-scroll capture handler and remains a follow-up investigation.

## Evidence recovered

All files below are retained in the ignored diagnostic directory `.cache/phase8d2r-diagnosis/`.

### Hero zoom

Source: `hero-prod.json`, `hero-hidpi.json`, `hero-hidpi-slow.json`; summaries generated with `analyze-hero.cjs`.

| Profile | Zoom range | FPS | >25 ms gaps | Long tasks | Notable response |
|---|---:|---:|---:|---:|---|
| Desktop | 1.000–1.058 | 60.2 | 0 | 0 | direction responses 82–193 ms after the initial reversal; one 459 ms settle/response interval |
| Desktop HiDPI | 1.000–1.0383 | 60.2 | 0 | 0 | repeated direction responses 87–179 ms |
| Slow HiDPI | 1.000–1.0383 | 60.2 | 0 | 0 | repeated direction responses 87–180 ms |

The dead-zone signal is measurable: desktop recorded 36 frames where scroll moved without zoom movement; both HiDPI profiles recorded zero in the final summarized field but 52–55 zoom-only frames, consistent with quantized or delayed scroll-to-scale mapping rather than compositor starvation. `will-change` and hiding the image did not materially change frame pacing or response time, so neither is a confirmed remedy.

The controlled no-zoom run remained at 60.2–60.3 FPS. This isolates the observed visual issue to the zoom mapping/easing and its input-response shape, not to scrolling alone.

### Mobile load and navigation

Source: `prod-mobile-nav.json`, `prod-mobile-load.json`, `prod-mobile-load.log`.

- Home idle: 61.1 FPS; no long tasks; LCP 2,492 ms in the recovered run.
- Home wheel: 60 FPS; one 33.3 ms gap; no long tasks.
- Home → Explore: 672 ms action time, 55.5 FPS, 116.7 ms maximum gap, three gaps over 25 ms, one gap over 50 ms and one 111 ms long task.
- Explore idle/wheel: 60 FPS with no long tasks and no gaps over 25 ms in the recovered rows.
- Explore → destination: 279 ms action time, one 150.1 ms maximum gap and one long task.
- Destination idle: 60 FPS with no long tasks.

The Home → Explore long task coincided with route/RSC work and two image requests (approximately 72 KB and 47 KB transferred in the captured sample). The destination activation long task is likewise correlated with transition/render work. This is evidence of navigation-time contention, not proof that the photo decode alone is the root cause.

### Anchor navigation

Source: `playwright/phase8d2r-smooth-anchor.spec.ts` and the recovered Phase 8D.2R context entry.

The 8-test suite passed on the recovered production-like local run. It verified desktop and Pixel 7 smooth progression, interruption, fragment preservation, focus, Back/Forward restoration, reduced motion, destination chapters and cross-route return. The implementation is in `components/motion/smoothScroll.ts`, installed by `MotionProvider`.

Known limitation: the sticky/fixed-header branch was implemented but not exercised because current routes use absolute/relative navigation. The owner’s occasional native fragment jump remains a race-condition hypothesis requiring a fresh live-server reproduction; it is not safe to classify it as fixed from the cached evidence.

### Explore expectation mismatch

The recovered full suite had 44 passing and 2 pre-existing Explore failures. Those failures expected three published results while the current Explore includes 36 draft-inclusive records. This is a test expectation/content-scope mismatch, not a newly measured production motion regression.

## Root-cause assessment

### Confirmed or strongly evidenced

- The hero zoom’s input-to-scale response is delayed and sometimes quantized. Direction-change responses are commonly about 80–100 ms for the first reversal and approximately 150–180 ms for later alternating reversals; the long initial settling interval can reach approximately 459 ms.
- Hero zoom does not lose frames in the controlled Chromium lab profile. `will-change` and image visibility changes do not materially improve the measured response.
- Mobile route transitions can produce 111–150 ms long tasks and visible frame gaps while route/RSC/image work commits.
- The prior global smooth-anchor implementation is present and has successful automated evidence; the remaining native-jump report is intermittent and unlocalized.

### Not confirmed

- A GPU/compositor saturation failure.
- A universal Lenis frame-loop failure.
- A single image asset as the sole cause of stutter.
- Field-device performance, trackpad behavior, assistive technology behavior or non-Chromium behavior.

## Prioritized fixes for a later implementation task

1. Reproduce the intermittent anchor bypass with a live production preview, logging the initiating element, event phase, default-prevention state, fragment write and Lenis/tween ownership. Do not change navigation until the bypass is captured.
2. Simplify and retune the hero zoom transfer function: remove dead zones, use a continuous normalized scroll progress, and bound reversal damping so visual response stays below an agreed latency budget. Re-measure at 1× and HiDPI before changing assets.
3. Profile Home → Explore and Explore → destination as separate transactions. Reduce the route-commit long task, defer non-critical image work, and preserve the already verified focus/history/reduced-motion contract.
4. Compare the same traces on a physical mid-range mobile device and a trackpad before accepting any lab-only improvement.
5. Reconcile the Explore Playwright fixture/expectation with the documented draft-visibility policy; do not hide drafts merely to satisfy the stale count assertion.

## Validation and environment status

No expensive validation was repeated. No source implementation was changed. At inspection time no local listener was present on the previously used ports and no active benchmark/server process was available to query, so no new browser measurements could be completed in this recovery turn.

## Implementation follow-up

The subsequent owner-approved implementation changed two narrow motion mechanisms:

- Same-route fragments now use `history.pushState` followed by the existing controlled scroll, rather than assigning `location.hash`. This preserves a Back entry and fragment state without invoking the browser's synchronous fragment jump before the click handler can take ownership.
- Lenis now uses `lerp: 0.16` with `smoothWheel: true`, reducing the default interpolation tail while retaining the existing desktop-only engine, native touch scrolling, interruption and cleanup behavior.

These changes compile and build successfully. They have not yet received fresh browser profiling or owner creative approval; the measured performance targets remain unclaimed until a local production preview is available.

Validation update: `npm run build` passed, including the image, fact and publication audits, TypeScript and 49 static routes. Targeted ESLint and `git diff --check` passed. `npm test` passed its fact-audit test, then stopped at the pre-existing `test:altitude` harness failure (`useRouter` requires an App Router context); downstream test scripts therefore did not run. Full Playwright was not rerun because no local preview was available.

The original diagnostic artifacts include the collected heap/lifecycle probes, mobile state, hero traces, logs and browser dump. They remain outside tracked production assets. The official objective remains **Awwwards Honorable Mention**. Phase 8D.3 remains on hold, and no push or deployment was performed.


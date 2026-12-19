# Phase 8D.5R, 8D.5C & 8D.5C-R · Unified destination experience & immersive arrival

## Owner-approved Codex handover

The owner approved the unified Kerala-inspired layout, Cherrapunji correction, shared arrival choreography and Explore handoff. This checkpoint preserves the reviewed implementation. The latest pre-checkpoint Antigravity recovery bundle at `.cache/phase8d5cr7-recovery-backup/repo.bundle` verified against `5216999`. Earlier pending approval notes in this report are historical.

The new 1920 × 1080 Nohkalikai Falls JPEG is by Photos Worldwide under CC0 1.0. Wikimedia Commons, the registry and the credit ledger agree. [Original source and license](https://commons.wikimedia.org/wiki/File:Powerful_Nohkalikai_Waterfall.jpg)

The handover run passed TypeScript, ESLint with one existing hero-lab warning, all npm regression tests, production build and 52 Playwright tests across nine viewport sizes. Audits found 109 cleared images, 173 facts and three published destinations, with zero errors. The homepage camera, Five Treasures and States implementation matched the earlier recovery snapshot by hash, and the browser suite passed their protected behavior checks.

Fresh Pixel 7 emulation at 390 × 844, 4× CPU slowdown, 125 ms latency and 1.6/0.75 Mbps recorded one LCP candidate per arrival. Ladakh measured 1,536 ms, Alleppey 1,320 ms, and Cherrapunji 1,216 ms. The browser confirmed the replacement Cherrapunji hero and its source and CC0 links. These local samples do not establish field performance. [Profile log](../../.cache/8d5-handoff-profile.log) · [Regression log](../../.cache/8d5-handoff-e2e.log)

The scoped commit includes the destination experience and its navigation, image and test dependencies. Earlier unrelated workspace changes and local diagnostics remain outside it. Phase 8D.1R is next. Physical devices, other browser engines, assistive technology, sustained resource behavior and security clearance remain open.

Verified recovery backups exist in `.cache/destination-8d5-backup/`, `.cache/phase8d5-recovery-backup/`, `.cache/phase8d5r-recovery-backup/`, `.cache/phase8d5c-recovery-backup/`, `.cache/phase8d5cr-recovery-backup/`, `.cache/phase8d5cr2-recovery-backup/`, `.cache/phase8d5cr3-recovery-backup/`, and `.cache/phase8d5cr4-recovery-backup/` (`63` files at checkpoint `5216999`). **Awwwards Honorable Mention** remains the official target; creative approval of Phase 8D.5C-R is pending.

Following owner approval of the unified Phase 8D.5R Kerala-inspired destination layout (`components/destination/DestinationPage.tsx`, `app/destination.css`, `app/destination-template.css`), Phase 8D.5C adds a unified, progressive 3D spatial arrival across Ladakh, Alleppey, and Cherrapunji without altering the approved layout:

1. **Unified Kerala-inspired architectural opening (preserved)**: Uses `SiteHeader variant="light"` on Archival Cotton (`--paper`), breadcrumb trail, 4 px solid forest-green (`--green`) top rule, asymmetric 2-column Switzer display header (`1fr` / `.48fr`) pairing title and concise tagline with `Enter the field guide ↓`, and a full-width framed hero plate (`2.05:1` desktop, `1.42:1` mobile) with photographer attribution directly below.
2. **Phase 8D.5C-R 4-stage cinematic arrival**: `components/destination/DestinationArrivalStage.tsx` replaces simulated WebGL 3D landscape zoom/distortion with one coordinated GSAP choreography across all three destinations:
   - **Stage 1 — Shared-element departure (`0–420 ms`)**: Explore's `explore-passage` `<ViewTransition>` morphs the selected photograph into `.dest-hero-frame` (`width: 100%; height: 100%; object-fit: cover;` + `overflow: clip`) with zero GSAP scale/veil interference (`camTransform: none -> matrix(1, 0, 0, 1, 0, 0)`, `veilOpacity: 0.25`, `1282×625` constant).
   - **Stage 2 — Direct/internal entry mask**: When not arriving via `explore-passage`, opens through a controlled horizon aperture (`clipPath: inset(6% 0% 6% 0%) -> inset(0%)`, uniform `scale 1.03 -> 1.0`, `.dest-space-veil` `0.45 -> 0.25`). Removed `perspective: 1200px`, `preserve-3d`, `rotateX`, and `translateZ` from `.dest-hero-frame` / `dest-photo-depth` in favor of uniform 2D framing (`scale(1.024) translateY(-0.8%)`), locking `imgRatio` at exact `2.0500` across scroll (`0..720 px`).
   - **Stage 3 — Kinetic typography reveal**: Synchronized masked headline reveal (`destination-title-line` `clipPath` + `y: 26 -> 0`) paired with staggered `.eyebrow`, `.dest-hero-tagline`, `.destination-state`, and `.destination-field-entry` beats (`~160–960 ms`).
   - **Stage 4 — Seamless editorial arrival**: Clears inline GSAP properties (`clearProps`) at completion or scroll/keyboard interruption (`~1,059–1,124 ms` Explore-to-settled) so CSS `--dest-hero` scroll-linked depth (`cover 42% exit 100%`) owns scrolling with zero cut or reset. Skips replay on Browser Back (`getLastPopStateAgeMs() < 2500`), `#hash` deep links, `prefers-reduced-motion: reduce`, and `[data-motion='off']`.
3. **Cohesive chapter rhythm & closure (preserved)**: Unifies synopsis bar, `Sense of place` (12-column `--sand` spread), `Frames from the field` (2-column `4:3` documentary gallery + accessible lightbox), `Doors into` folio, obsidian photographic interlude, `Where to rest & linger`, verified logistics (`Plan with verified certainty`), advisories, etiquette, `Adjacent corridors & halts`, and a 3-column `.dest-continue` closure bar matching `/states/kerala`.
4. **Preserved Phase 8D.5 technical gains**: Explore's `explore-passage` `<ViewTransition>` morph resolves smoothly (`220 ms` alpha blend); desktop serves `quality: 75` and handheld (`<= 1023px`) preloads and serves a single `quality: 45`, `<= 1080w` hero candidate (`IMAGE_FOCAL_POSITIONS` in `lib/image-focus.ts`); Living Atlas Back restoration (`app/living-atlas/AtlasScene.tsx`, `components/motion/smoothScroll.ts`) preserves exact scroll and `#hash` state.

## Local review

```powershell
Set-Location 'C:\dev\DZONGA'
$env:DZONGA_LOCAL_DIST = '1'
npm run build
npm run start -- --hostname 127.0.0.1 --port 3200
```

Review [Ladakh](http://127.0.0.1:3200/destinations/ladakh), [Alleppey](http://127.0.0.1:3200/destinations/alleppey), and [Cherrapunji](http://127.0.0.1:3200/destinations/cherrapunji) alongside [Kerala](http://127.0.0.1:3200/states/kerala), [Explore](http://127.0.0.1:3200/explore), and [Living Atlas](http://127.0.0.1:3200/living-atlas#record-cherrapunji-places).

## Validation and evidence

`tsc --noEmit`, `eslint .` (`0` errors, `1` pre-existing `<img>` warning in `app/hero-lab/HeroMotionLab.tsx`), `npm test`, `credits:sync -- --dry-run`, `audit:images` (`108` cleared), `audit:facts` (`173` ok), `audit:publish` (`3` published), `next build --webpack` (`50/50` routes), `git diff --check`, and all **`52` Playwright tests** (`52.7 s`, including `playwright/phase8d5-destinations.spec.ts` 4-stage arrival, interruption, Back non-replay, reduced-motion, and 9-viewport sweep) pass cleanly.

| Destination | Desktop | Mobile | Before → After LCP (desktop / throttled mobile) | Wheel `p95` (desktop / mobile) | Back scroll delta (4× desktop / mobile) |
| --- | --- | --- | --- | --- | --- |
| Ladakh | [Screenshot](../../.cache/destination-8d5-evidence/ladakh-desktop.png) · [Video](../../.cache/destination-8d5-evidence/ladakh-desktop.webm) | [Screenshot](../../.cache/destination-8d5-evidence/ladakh-mobile.png) · [Video](../../.cache/destination-8d5-evidence/ladakh-mobile.webm) | `600→708` / `2,620→1,436 ms` | `16.8 / 16.7 ms` | `0 px` / `0 px` |
| Alleppey | [Screenshot](../../.cache/destination-8d5-evidence/alleppey-desktop.png) · [Video](../../.cache/destination-8d5-evidence/alleppey-desktop.webm) | [Screenshot](../../.cache/destination-8d5-evidence/alleppey-mobile.png) · [Video](../../.cache/destination-8d5-evidence/alleppey-mobile.webm) | `172→172` / `2,676→1,376 ms` | `16.8 / 16.8 ms` | `0 px` / `0 px` |
| Cherrapunji | [Screenshot](../../.cache/destination-8d5-evidence/cherrapunji-desktop.png) · [Video](../../.cache/destination-8d5-evidence/cherrapunji-desktop.webm) | [Screenshot](../../.cache/destination-8d5-evidence/cherrapunji-mobile.png) · [Video](../../.cache/destination-8d5-evidence/cherrapunji-mobile.webm) | `188→192` / `2,720→1,384 ms` | `16.8 / 16.8 ms` | `0 px` / `0 px` |

Before/after Cherrapunji transition recordings (`Explore -> Cherrapunji`): [Before WebM](../../.cache/destination-8d5cr-cherrapunji-before/explore-cherrapunji.webm) (`1640×800`, `x: -251`, `scale(1.28)`) → [After WebM](../../.cache/destination-8d5cr-cherrapunji-after/explore-cherrapunji.webm) (`1282×625`, `x: 79`, `imgTransform: none`, `objectPosition: 88% 48%`) · [Before Comparison](../../.cache/destination-8d5cr-cherrapunji-before/comparison.json) · [After Comparison](../../.cache/destination-8d5cr-cherrapunji-after/comparison.json). Before/after continuity frames: [Before](../../.cache/destination-8d5cr-continuity-before/continuity.json) → [After](../../.cache/destination-8d5cr-continuity-after/continuity.json). Timestamped 4-stage journey recordings: [Desktop WebM](../../.cache/destination-8d5cr-4stage/four-stage-desktop.webm) · [Mobile WebM](../../.cache/destination-8d5cr-4stage/four-stage-mobile.webm) · [Timestamps](../../.cache/destination-8d5cr-4stage/stage-timestamps.json). Physical devices, non-Chromium engines, and assistive technology audits remain open.

[Baseline metrics](../../.cache/destination-8d5-evidence/before-metrics.json) · [Verified after metrics](../../.cache/destination-8d5-evidence/metrics.json) · [Final Playwright log](../../.cache/destination-8d5-e2e-final.log)

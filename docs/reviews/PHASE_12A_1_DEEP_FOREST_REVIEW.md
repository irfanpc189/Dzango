# Phase 12A.1 — Deep Forest colour review

## Approval and scope

The owner approved Phase 12A.R closure and authorised Phase 12A.1 colour-only implementation. Protected baseline `70206f8bc4efccfbb2f9cfa65d90b39a7b2576e9` on `main`. Architecture work remains preserved in the working tree. Compare the approved local production baseline at port 3450 with the revised [local production preview](http://127.0.0.1:3451/). Both are loopback only.

## Colour system and decisions

The original CSS mixed paper and sand surfaces, charcoal overlays, mineral accents, hardcoded warm colours and two distinct GSAP wordmark colours. Existing layout selectors and surface roles now use the Deep Forest design tokens. Text colours are separate from surface colours so reversing an editorial surface cannot render captions dark on dark.

| Semantic role | Applied value | Usage |
| --- | --- | --- |
| Page | `#172D26` | Navigation and main editorial backgrounds |
| Raised | `#203B32` | Reading panels, controls on raised regions, highlights and secondary surfaces |
| Deep | `#10221C` | Dark chapters, menus, controls on accent fills and cinematic frame surfaces |
| Text | `#F5F5F0` | Headings, body and the light opening canvas, where Deep Forest text is used |
| Secondary | `#B2C4B8` | Labels, metadata, photo credits and placeholders |
| Accent | `#A8D5BA` | Controls, focus, links, transitions and selected map UI |
| Divider | `#365347` | Decorative editorial rules and focus over the light opening canvas |
| Control boundary | `#839E90` | Necessary stronger input borders on dark surfaces |

Decorative saffron and terracotta controls now use sage. The functional draft badge and geographic SVG remain distinct. The introduction stays a light interruption before the full-bleed hero, with a Soft White canvas, dark-to-light wordmark endpoints and unchanged five-panel mechanics. Existing neutral photographic overlays retain their opacity and stop geometry. No photographic filters or asset edits were added. Soft White and sage fills retain dark foregrounds. Interactive states use the original selected properties, indicators, focus styles and controls with reassigned colours.

## Source changes

- CSS: `app/globals.css`, `app/living-atlas/atlas.css`, `app/styles/chapter-motion.css`, `app/styles/destination-template.css`, `app/styles/destination.css`, `app/styles/editorial-home.css`, `app/styles/explore.css`, `app/styles/states.css`, `components/features/films/film-chapter.css` and `components/features/films/films-archive.css`.
- `app/icon.svg` updates fills only. `lib/motion/use-motion-effects.ts` updates two existing colour endpoints. `playwright/specs/phase8d1-homepage.spec.ts` updates two exact canvas-colour expectations and keeps every choreography assertion.
- This review, the project context and the Phase 12A progress register record owner approval and the pending visual gate.

## Visual evidence

Screenshots and raw evidence are in `.cache/phase12a1/`. The desktop and mobile files are directly comparable at 1440 × 900 and 390 × 844. The homepage also has all seven other viewport pairs.

| Experience | Files in the evidence folder |
| --- | --- |
| Homepage | `before-home-1440.png`, `after-home-1440.png`, `before-home-390.png`, `after-home-390.png` |
| Explore | `before-explore-1440.png`, `after-explore-1440.png`, `before-explore-390.png`, `after-explore-390.png` |
| States and Ladakh region | `before-states-390.png`, `after-states-390.png`, `before-states-ladakh-1440.png`, `after-states-ladakh-1440.png` |
| Destination and gallery | `before-destinations-ladakh-390.png`, `after-destinations-ladakh-390.png`, `before-gallery-390.png`, `after-gallery-390.png` |
| Living Atlas | `before-living-atlas-390.png`, `after-living-atlas-390.png` |
| India in Motion and mock screening | `before-films-1440.png`, `after-films-1440.png`, `before-screening-390.png`, `after-screening-390.png` |
| Credits, navigation and keyboard | `before-credits-390.png`, `after-credits-390.png`, `before-menu-390.png`, `after-menu-390.png`, `after-focus-1440.png` |

## Verification

| Check | Observed result |
| --- | --- |
| Protected scope | CSS declaration comparison found no change to selector geometry, spacing, type, image framing or animation timing. The icon diff changes fills. GSAP changes are limited to two colour values. Existing introduction tests assert the new pre-paint colour. |
| Nationwide browser coverage | 78 public routes × nine viewport sizes, 702 visits per build. Zero unexpected HTTP failures, horizontal overflow, page/console errors or broken images in the initial viewport. |
| Settled geometry and typography | 655 direct snapshot pairs matched after normalising the preview origin and excluding transitory opacity. The remaining 47 matched when remeasured after fonts and layout settled, with offscreen content fully laid out in the browser harness. The second pass compared bounds, type, padding, image URLs and object positioning, and animation/transition timings. The harness override was limited to measurement and did not modify production styles. |
| Lazy image integrity | 795 visible and offscreen image elements decoded across all 78 routes at 1440px, with zero decode failures. Hidden, inactive media and opt-in Credits previews are outside this sweep. Gallery and Credits previews were covered by targeted interaction tests. |
| Accessibility | 33 automated axe scans per build at 1440, 390 and 320 CSS px. Zero reported violations. Photo-dependent and incomplete checks require manual review. |
| Rendered contrast | Soft White Explore heading on Deep Forest 13.34:1, Sage reading room label on raised Forest 7.44:1, Muted Sage menu label on Dark Forest 9.06:1, selected Atlas and Films controls 10.17:1, Explore input boundary 5.04:1 and focus outline 8.95:1. Foreground/background pairs are sampled from computed styles. |
| Protected interactions | 72 targeted Playwright cases verified across the main run and a focused rerun. The first run found two assertions that still expected the old ivory canvas. Both passed with the updated exact colour expectation and all motion assertions intact. Coverage includes introduction skip and delayed assets, reverse scroll, Five Treasures, Explore handoff, homepage return, Living Atlas, gallery handling, deferred film playback and focus/history. |
| Package and content checks | TypeScript, ESLint, and all five unit/pipeline suites passed. Both the baseline and revised production builds generated 83/83 static pages, with the private dynamic route still denied. Image audit 541 cleared, fact audit 936, publish audit 36, film audit 60, all zero errors. Credits dry run 541 unchanged. Regional registry read confirmed 36 monographs and 404 chapters. No content or media diff. |
| Security | Full and production-only npm audits returned zero findings. CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy and Permissions-Policy matched the baseline. Three tested private/nonexistent routes returned 404 in both builds. No third-party requests before intentional playback in the matched samples. |

### Matched cold-browser mobile samples

390 × 844 at DPR 2.625, 4× CPU throttle, 1.6 Mbps down, 0.75 Mbps up and 150 ms RTT. Three independent contexts per route/build, alternating run order. Browser caching disabled. Local servers' optimiser caches were not cleared. Homepage is the previously-seen, resting hero case. These small local samples do not establish a performance improvement or explain the historical live outlier.

| Route | Baseline LCP runs (ms) | Deep Forest LCP runs (ms) | Baseline → Deep Forest median (ms) | Max CLS baseline → Deep Forest |
| --- | --- | --- | --- | --- |
| Home | 1908, 1900, 1872 | 1900, 1876, 1876 | 1900 → 1876 | 0.000150 → 0.000150 |
| Explore | 1412, 1392, 1420 | 1388, 1408, 1340 | 1412 → 1388 | 0.000521 → 0.000521 |
| India in Motion | 1192, 1088, 1108 | 1056, 1120, 1084 | 1108 → 1084 | 0.000567 → 0.000588 |

## Remaining limits and next gate

The automated contrast checks are representative. Image-dependent contrast, real devices and manual assistive-technology coverage remain distinct from automated scans. Film screenshots use a mock provider. The historical 21.992-second homepage production LCP outlier remains separate and its cause is unresolved. No runtime version, asset, hosting, dependency or production security policy was changed. Local Node patch lag remains open.

The owner approved the Deep Forest colour direction and authorised [Phase 12A.1R spatial refinement](PHASE_12A_1R_SPATIAL_EFFICIENCY_REVIEW.md) before checkpointing. **12FND — Private Local Backend Foundation** requires a separate start instruction.

# DZÖNGA motion architecture

Phase 7C.1 extends the approved Phase 7B foundation at `4cada6b`. Knowledge, modern design, storytelling, motion and immersion carry equal creative weight. Choreography should show relationships, establish orientation or support a deliberate action. The prototype uses the approved photography, typography, overlays and editorial grid. All 24 individual quality targets in [project context](DZONGA_PROJECT_CONTEXT.md) remain the review criteria.

## Reference observations

| Reference | Observation and application |
| --- | --- |
| [Vita Travel](https://vita-travel.webflow.io/) | Live Chromium scrolled freely from the photographic introduction into retreats. The hero CTA points to a chapter anchor, though the automated click encountered moving geometry and a header intercept. Keep the title and CTA legible and the chapter hit area stationary. A photo mask and native anchor are low-cost ways to cue the sequence. |
| [SBS The Boat](https://www.sbs.com.au/theboat/) | Live Chromium rendered the opening text and a full-viewport canvas. The introductory scene did not advance during the isolated wheel test. The [studio case study](https://distil.im/projects/the-boat) describes reader-paced multilayer illustrations and reactive sound. Stage photographic beats around editorial moments. Trial sparse DOM layers first and defer audio or WebGL to an explicitly entered experience. |
| [Bruno Simon](https://bruno-simon.com/) | The live runtime mounted a canvas and interaction controls. The steering attempt did not establish scene movement in headless Chromium. The site documents keyboard, touch and gamepad input, a quality selector and a recovery action. Carry explicit controls and recovery into future terrain work, with renderer quality chosen independently from content. |
| [Awwwards](https://www.awwwards.com/) | Ordinary wheel input moved through the index. Active animation counts changed during the probe. Use the archive to compare individual techniques and inspect their interaction cost. Preserve native scrolling and links for the archive. |
| [Visit Faroe Islands](https://visitfaroeislands.com/en) | The live page scrolled and hovering Plan Your Stay exposed the safe-hiking entry. Discovery and practical information have independent menus. DZÖNGA can use chapter motion for discovery while keeping logistics, state links and citations directly accessible. |

Reference checks used isolated desktop Chromium. Mobile and extended WebGL performance of these sites remain unmeasured.

## Runtime audit and ownership

| Existing behavior | Phase 7C.1 decision |
| --- | --- |
| GSAP and ScrollTrigger were registered by the provider. Hooks repeated preference matching. The monograph used an outer reveal and two image triggers. The hero had a CSS clip and a separate GSAP image tween. | Keep the libraries and separate runtime ownership from scene effects. The hero uses one two-part entrance and one wide-screen depth trigger. The monograph uses one entrance timeline. Reuse the original destination `Reveal` and dispatch stagger. |
| Lenis had a permanent GSAP ticker listener and disabled global lag smoothing. Its preference listener could destroy the initial instance but could not restore it. The query override was read on mount. | At most one instance on an enabled fine pointer. Its input-driven frame loop runs while wheel interpolation is active and calls `ScrollTrigger.update()` through the scroll callback. ScrollTrigger observes native scroll. Media changes are reversible. A Suspense-isolated App Router reader observes pathname and motion override changes. |
| Menu and gallery each owned body scroll and inertness. Changing the gallery plate could reset the lock and refocus Close. | Share a reference-counted scroll lock. Preserve previous body overflow and main inertness. Respect an existing lock when Lenis is replaced. Keep the gallery lock stable between photos. Cancel scheduled focus work at cleanup and restore focus without moving scroll. |
| The root loading boundary left the homepage behind “Preparing the atlas…” if JavaScript could not reveal the streamed subtree. | Render the homepage directly in the initial HTML. Explore retains its local Suspense boundary. |
| Five Treasures has existing selection, responsive focus and a CSS plate reveal. Destination covers, menu and lightbox have their own interaction styling. | Preserve those sequences, native chapter anchors and browser-managed scroll restoration. Cancel active wheel interpolation during history traversal and after committed path changes. |

## Tokens and primitives

[lib/motion.ts](lib/motion.ts) defines the typed values used by the prototype and the existing editorial hooks. Homepage CSS feedback reads the same tokens via custom properties.

| Class | Token or policy | Use |
| --- | --- | --- |
| Feedback | 180 ms, cubic-bezier(.22, 1, .36, 1), 3 px | Chapter arrows and the archive CTA respond to focus, press and pointer hover. Outlines and underlines remain. |
| Editorial | 600 ms, `power2.out`, 18 px travel, 80 ms stagger | Existing dispatch and destination reveals. The monograph uses 640 ms on desktop or 460 ms on mobile, an 8% photo aperture and 8 px type travel on desktop. |
| Cinematic | 720 ms desktop or 460 ms mobile, `power3.out`, 80 ms title offset | Hero photo aperture of 7% or 4% and type travel of 7 or 4 px. The wide fine-pointer photo layer travels up to 1.5% with 1.04× overscan. Credits, coordinates and navigation stay on the original grid. |
| Route | Candidate budget of 180–320 ms after commit | Add separate tokens in Phase 7C.3 when the transition prototype establishes durations and easing. |

[Scene effects](components/motion/useMotionEffects.ts) pair a fixed crop boundary with an independently moving photo layer. The helpers add a type mask or a photo clip to a caller-owned timeline. Use the existing stagger where sequence aids scanning. Keep imagery and text visible in server HTML, and clear temporary inline properties at completion. The hero skips the introduction on a deep link or when initialization occurs after 1.5 seconds. Desktop pairs the monograph heading and photo. Mobile leaves the heading static and reveals the photo when it enters the viewport.

Own GSAP effects in a component-scoped context or media scope. Revert the scope on unmount, reduced motion and relevant breakpoint changes. Bind work scheduled after setup to the same scope and cancel pending callbacks on cleanup. Prefer transform and opacity, leave geometry to CSS and profile large clips on representative hardware. Avoid persistent `will-change` and keep practical notes and facts steady during reading.

System reduced motion takes precedence. `?motion=off` persists for the session and `?motion=on` clears it. Touch and reduced-motion visitors get native scrolling. Keep skip links, text contrast throughout the sequence, static citations, direct anchors and visible focus. The prototype adds no scroll pinning or timed gate.

## Performance review gates

- Target frame intervals near 17 ms on 60 Hz hardware. Examine gaps over 25 ms and 50 ms alongside input latency. Repeat on physical mobile devices before expanding the rollout.
- Keep local CLS within 0.01 of the accepted checkpoint. Evaluate field CLS ≤ 0.10 and LCP ≤ 2.5 s at the 75th percentile when field data is available. Compare LCP with like-for-like browser and image caches.
- Budget at most 5 KiB additional initial homepage script transfer for this prototype. Before scrolling, expect at most one monograph trigger, one wide-screen depth trigger and one existing dispatch trigger. Check that leaving the homepage removes its triggers. Check that touch and reduced motion each have zero Lenis instances.
- Inspect recurring tasks over 50 ms and use repeated, warmed route cycles to distinguish held routes and image caches from stale scene objects. A short heap sample cannot establish long-run memory behavior.

A 390 px hero still trades transfer for detail. Phase 7B measured approximately 72 KB at 2× and 209 KB at 3×, compared with 43 KB and 88 KB previously. Trial an approved mobile crop against both image quality and LCP before changing responsive selection.

## Phase 7C.1 evidence

Baseline production build `GDOQ6XCdDU7mvrBtbg7By` and prototype `uW91sbaOTSR65WbL_9gVW` were profiled with new headless Chromium contexts, a scripted 1.4 s scroll and three Ladakh round trips. Desktop ran at 1440 × 900. Mobile ran at 390 × 844 with coarse pointer, DPR 2.625, 4× CPU slowdown, 125 ms latency, and 1.6 Mbps down / 0.75 Mbps up. Evidence is under `playwright/.artifacts/phase7c1/` and the local harness is under `.cache/phase7c1-profile.cjs`.

| Measure | Desktop baseline → prototype | Throttled mobile baseline → prototype |
| --- | ---: | ---: |
| Normal-motion CLS | 0.000354 → 0.000354 | 0.000645 → 0.000645 |
| Normal-motion LCP | 312 → 192 ms | 7,524 → 7,484 ms |
| Reduced-motion LCP | 184 → 140 ms | 7,484 → 7,504 ms |
| Normal-motion p95 frame interval | 16.7 → 16.7 ms | 16.7 → 16.7 ms |
| Normal-motion frame gaps >25 ms / >50 ms | 1 / 0 → 0 / 0 | 0 / 0 → 0 / 0 |
| Normal-motion long tasks | 2 → 0 | 3 → 1 (159 ms) |
| Normal-motion post-GC heap before / after 3 route cycles | 4.87 / 6.22 → 4.95 / 6.19 MiB | 4.86 / 6.10 → 4.76 / 6.15 MiB |

Homepage script transfer measured 211,043 → 213,205 B (+2,162 B). The hero, title, credit row, monograph and monograph photo box measurements matched the baseline in all four profiles. The desktop hero preserves the 1.02× resting photo crop, confirmed in a sampled screenshot region. The final mobile hero measured 776 px high with x = 21.4375 px title and chapter photo alignment. Profiled runs recorded zero console, page or network errors and zero horizontal overflow.

The legacy source accounts for five desktop and four mobile homepage triggers before scroll. The prototype runtime had three desktop and two mobile initially, zero active tweens at the settled top, and zero homepage triggers on Ladakh across all three cycles. Reduced motion recorded zero triggers and active tweens. The separately recorded unthrottled mobile runs show the early entry sequence and its reduced-motion alternative. The profiling figures are single local samples per mode. Frame gaps are a proxy for frame pacing, server image cache state can vary, and the larger post-cycle heap is consistent with typical route warm-up but remains unclassified. Throttled LCP and the remaining startup long task need device validation.

Regression verification passed lint, TypeScript, existing automated tests, all three content audits and the production build (48/48 static output). All 19 Playwright tests passed, including the 15 existing tests across nine viewport sizes and four new lifecycle tests. The four cover resizing and repeated route cleanup, interruption and preference changes, modal focus and unlock, and the homepage with JavaScript disabled.

## Phase 7C.2 immersive scroll plan

Prototype one bounded editorial journey with two or three semantic chapters and a layered photograph. Map local ScrollTrigger progress to transforms. Keep text, anchors and reading order in normal flow. Consider selective pinning only if it improves the reading sequence, with a direct skip and a fully readable unpinned path. Use a native scroll container with visible controls and a vertical fallback if a horizontal sequence earns its place. Preserve Five Treasures selection semantics as its image transitions evolve. Compare desktop, touch and reduced-motion readings before extending the pattern to destinations.

## Switzer requirements for Phase 7C choreography

Phase 7B.1 establishes upright Switzer as the display and reading typeface. Keep the two semantic hero lines as separate `data-hero-line` targets and keep the weight contrast between them. Use rendered Switzer metrics when setting masks and responsive type. Check glyph clearance for ascenders and descenders, the longest line at 320 px, and narrow tablet layouts before introducing a new sequence. Preserve readable content when the font loads slowly, after the temporary transforms and masks clear, and in reduced-motion and no-script modes. Unbounded is reserved for the existing wordmark.

The Switzer review uses the existing entrance, scroll and plate timelines. [Local font setup and approval](DZONGA_PROJECT_CONTEXT.md)

## Phase 7C.3 route transitions

1. Start with ordinary `Link` navigation. Use `onNavigate` for eligible same-origin soft navigations and a route-scoped effect for committed pathname/search state. A short entrance on committed content uses the existing GSAP layer and accommodates streaming. Leave navigation, modified clicks and scroll handling to Next.js. [Next.js Link](https://nextjs.org/docs/app/api-reference/components/link) · [usePathname](https://nextjs.org/docs/app/api-reference/functions/use-pathname)
2. Match shared photography by stable asset ID and validate both crops. Ladakh currently uses different card and destination hero assets. Trial native View Transitions alongside React/Next integration only if the supported commit boundary is available for the pinned version. A document-level `startViewTransition(router.push)` wrapper cannot guarantee that asynchronous content has committed. Next.js introduced the integration under an experimental flag. [MDN View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) · [React ViewTransition](https://react.dev/reference/react/ViewTransition) · [Next.js release note](https://nextjs.org/blog/next-15-2#react-view-transitions-experimental)
3. Use chapter anchors with deliberate focus targets. For a forward route transition, focus its main landmark only if focus has not moved meaningfully. Allow native Back and Forward scroll restoration and reuse a returning card only if present and visible.
4. Cancel the prior transition on newer navigation, motion opt-out, hidden page or timeout. Release temporary styles and references on errors, redirects and aborted commits. Exercise modified clicks, keyboard and reduced motion, slow navigation, redirects, hard reload and rapid Back/Forward before enabling the effect.

## Phase 8 integration

Keep semantic SVG geography and linked editorial routes as an accessibility foundation. Lazy mount future Three.js or React Three Fiber experiences after an explicit entry. Treat route-owned camera choreography and shader inputs as consumers of bounded progress. Use the renderer’s frame loop and avoid a second perpetual scroll loop. Pause offscreen and on document visibility changes, handle context loss and dispose of GPU resources and listeners on exit. Provide keyboard and touch input, a static view, quality selection and reset. Use a poster and ordinary atlas links where a renderer is unavailable. Establish texture, draw-call and frame budgets on representative devices before adding terrain or real-time effects.

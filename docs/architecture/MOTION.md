# DZÖNGA motion architecture

Phase 7C.1 extends the approved Phase 7B foundation at `4cada6b`. Knowledge, modern design, storytelling, motion and immersion carry equal creative weight. Choreography should show relationships, establish orientation or support a deliberate action. The prototype uses the approved photography, typography, overlays and editorial grid. All 24 individual quality targets in [project context](../../DZONGA_PROJECT_CONTEXT.md) remain the review criteria.

## Reference observations

| Reference | Observation and application |
| --- | --- |
| [Vita Travel](https://vita-travel.webflow.io/) | Live Chromium scrolled freely from the photographic introduction into retreats. The hero CTA points to a chapter anchor, though the automated click encountered moving geometry and a header intercept. Keep the title and CTA legible and the chapter hit area stationary. A photo mask and native anchor are low-cost ways to cue the sequence. |
| [SBS The Boat](https://www.sbs.com.au/theboat/) | Live Chromium rendered the opening text and a full-viewport canvas. The introductory scene did not advance during the isolated wheel test. The [studio case study](https://distil.im/projects/the-boat) describes reader-paced multilayer illustrations and reactive sound. Stage photographic beats around editorial moments. Trial sparse DOM layers first and defer audio or WebGL to an explicitly entered experience. |
| [Bruno Simon](https://bruno-simon.com/) | The live runtime mounted a canvas and interaction controls. The steering attempt did not establish scene movement in headless Chromium. The site documents keyboard, touch and gamepad input, a quality selector and a recovery action. Carry explicit controls and recovery into future cinematic scenes, with renderer quality chosen independently from content. |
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

[lib/motion.ts](../../lib/motion.ts) defines the typed values used by the prototype and the existing editorial hooks. Homepage CSS feedback reads the same tokens via custom properties.

| Class | Token or policy | Use |
| --- | --- | --- |
| Feedback | 180 ms, cubic-bezier(.22, 1, .36, 1), 3 px | Chapter arrows and the archive CTA respond to focus, press and pointer hover. Outlines and underlines remain. |
| Editorial | 600 ms, `power2.out`, 18 px travel, 80 ms stagger | Existing dispatch and destination reveals. The monograph uses 640 ms on desktop or 460 ms on mobile, an 8% photo aperture and 8 px type travel on desktop. |
| Cinematic | 720 ms desktop or 460 ms mobile, `power3.out`, 80 ms title offset | Hero photo aperture of 7% or 4% and type travel of 7 or 4 px. The wide fine-pointer photo layer travels up to 1.5% with 1.04× overscan. Credits, coordinates and navigation stay on the original grid. |
| Route | Candidate budget of 180–320 ms after commit | Add separate tokens in Phase 7C.3 when the transition prototype establishes durations and easing. |

[Scene effects](../../components/motion/useMotionEffects.ts) pair a fixed crop boundary with an independently moving photo layer. The helpers add a type mask or a photo clip to a caller-owned timeline. Use the existing stagger where sequence aids scanning. Keep imagery and text visible in server HTML, and clear temporary inline properties at completion. The hero skips the introduction on a deep link or when initialization occurs after 1.5 seconds. Desktop pairs the monograph heading and photo. Mobile leaves the heading static and reveals the photo when it enters the viewport.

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

## Phase 7C.2 signature motion

The horizon sets the rhythm. Pangong Tso opens from a tighter field of view, the two headline lines enter in separate beats, and the index and credit register as the image settles. The monograph and the lead field dispatch use the same visual idea at a slower pace. The photographic frame stays on the grid while the photograph approaches and settles as the reader scrolls. In Five Treasures the direction of travel comes from the selected chapter and the input, including the direction of a wrapped arrow-key selection.

| Beat | Purpose and implementation |
| --- | --- |
| Pangong Tso | One GSAP timeline controls the aperture, scale, per-line masks, index and metadata. The aperture accelerates through the middle of the gesture, and the copy settles in successive beats. Desktop runs 1.28 s and touch runs .96 s. Draw the meaningful hero immediately; run the entrance only if the photo is ready within the opening window. Focus and scroll can complete the entrance early. |
| Monograph and dispatch | Use local ScrollTrigger progress to move the photograph inside a stationary aperture. Two title masks and the monograph plate introduce the chapter. The dispatch starts a new title beat, then settles the Nubra plate as it approaches the reading line. Scale and travel are lower on touch. Copy, galleries and links stay in the approved flow. |
| Five Treasures | The on-screen plate stays in view during a pending image decode. The new photograph cuts across on a diagonal in the direction of travel while the old plate moves away beneath it. Plate numbers stay attached to their photographs. The chapter label and description follow the cut. Current selection and archive navigation update immediately. Rapid selection replaces the pending turn, and reduced motion settles to the latest selection. |
| Link feedback | Use stable hit areas and directional arrow movement for featured destinations and archives. Image depth runs on a wrapper so it can coexist with the existing hover response. Keep equivalent press and focus feedback, and keep standard controls on touch. |

The first cut was recorded and reviewed at 1440 × 900 and 390 × 844. The horizon cleared too quickly and the chapter number could identify the outgoing photograph incorrectly. The second cut eased the aperture through a longer middle beat, increased photographed depth on the approach, and moved plate numbers inside their own image masks. It also removed a duplicate hero request uncovered in the first-cut network trace. The first-cut and final recordings are under `playwright/.artifacts/phase7c2/`.

The OS and session motion overrides retain the current reading path and focus. The hero, monograph and dispatch remain in the initial HTML. Without JavaScript, an expandable index presents all five dispatch summaries, credited photo links and archive links alongside the static Places preview. The homepage uses native anchors, native touch scrolling and the existing desktop wheel smoothing. The existing sticky Treasures stage remains local to its section.

### Phase 7C.2 references

| Reference | Live observation and applied principle |
| --- | --- |
| [Vita Travel](https://vita-travel.webflow.io/) | A wheel gesture moved freely into the retreats. The separation between initial landscape and the next editorial action informed the monograph handoff. Sampled heading and image transforms did not establish a scroll transform. |
| [Awwwards](https://www.awwwards.com/) | The featured site and listings followed native page scroll. Keep the chapter index readable and independent of the motion applied to the photographs. |
| [SBS The Boat](https://www.sbs.com.au/theboat/) | Chromium rendered the opening text and full-viewport canvas. The wheel test did not advance the scene. The studio describes layered illustrations and reader-paced storytelling. Apply different depths at distinct narrative beats. [Distil case study](https://distil.im/projects/the-boat) |
| [Bruno Simon](https://bruno-simon.com/) | The live canvas mounted. Steering remained unverified in headless Chromium. The documented controls, quality settings and recovery establish a useful precedent for explicit input and clear ways to exit immersive scenes. |
| [Studio Freight](https://studiofreight.com/) | The landing rendered a stable navigation edge against a distinct opening frame. Wheel input did not displace that frame. Keep nav and credits registered while the hero image moves. |
| [Active Theory](https://activetheory.net/) | The supplied domain redirected to a parked page. The studio's canonical portfolio reached its unsupported-browser screen in the test environment. The published portfolio interview supplied the context for preserving orientation while moving between scenes. [Studio interview](https://www.commarts.com/webpicks/active-theory-2) |
| [Locomotive](https://locomotive.ca/en) | Chromium received an HTTP 403 challenge on the supplied hostname. The site text and official Scroll documentation were available through public research. Use bounded local progress with explicit speed differences. [Locomotive Scroll documentation](https://scroll.locomotive.ca/docs) |

### Phase 7C.2 performance and validation

Phase 7C.1 checkpoint `ce8e956` was profiled from build `uW91sbaOTSR65WbL_9gVW`. Phase 7C.2 uses build `czVgatxgu4Wjn4Gv94t9a`. The comparison uses three fresh headless Chromium contexts per build and profile on the same local host with warmed optimizer variants. Desktop uses 1440 × 900. Mobile uses 390 × 844, coarse input, DPR 2.625, 4× CPU slowdown, 125 ms latency and 1.6/0.75 Mbps down/up. Timing includes the same scroll through the monograph, dispatch and Five Treasures, then three Ladakh round trips.

| Measure | Desktop 7C.1 → 7C.2 | Throttled mobile 7C.1 → 7C.2 |
| --- | ---: | ---: |
| Median LCP | 140 → 144 ms | 7,540 → 3,864 ms |
| Median CLS | 0.000354 → 0.000354 | 0.000645 → 0.000645 |
| Median scroll p95 frame interval | 16.7 → 16.7 ms | 16.8 → 16.8 ms |
| Median script transfer | 213,205 → 214,912 B | 209,056 → 210,751 B |
| Median script execution at startup checkpoint | 86 → 95 ms | 382 → 434 ms |
| Startup long tasks per sample | 0–1 → 0 | 1 → 2 |
| Homepage ScrollTriggers at settled top | 3 → 5 | 2 → 4 |
| Post-GC median JS heap before and after three route cycles | 4.93 / 6.08 → 5.11 / 6.14 MiB | 4.71 / 6.03 → 4.88 / 6.07 MiB |

On the 1.6 Mbps profile, the hero photograph was LCP. Its median TTFB, discovery delay, request duration and render delay changed from approximately 126 / 64 / 7,275 / 69 ms to 127 / 59 / 3,614 / 71 ms. The request interval includes time queued or sharing bandwidth. The baseline requested an extra 3840 px hero variant (323,538 B) and preloaded three dispatch photographs. The final pictures keep the approved mobile 1920 px / 209,087 B candidate at high priority, with no oversized startup request in the tested profile. Dispatch images use native lazy loading. The lower-priority 1080 px Pangong image serves the later Treasures plate. The median motion-provider readiness marker moved from 6,115 to 2,903 ms. It marks preference initialization; the raw measurements separately record script execution and observed effect starts.

The separate 4 Mbps down / 1 Mbps up, 85 ms latency, 4× CPU mobile profile reached a median LCP of 1.60 s across three runs (1.41–1.64 s). The 1.6 Mbps profile remains above 2.5 s. Both throttled profiles initialized after the hero's early entrance window, so the static opening stays available and the scroll- and user-driven chapters carry the motion on those visits. Desktop LCP was heading text in both builds. Device, cache, browser and field effects still require measurement.

No homepage triggers survived on the destination during the tested round trips. The measured scrolls recorded no intervals over 50 ms and the reduced-motion recordings used zero homepage triggers. The post-GC heap samples cover short cycles with warmed routes, and leave long-session memory behavior open. The slow-mobile runs still recorded a 277–323 ms startup task, which warrants physical-device profiling before adding additional effects.

TypeScript, ESLint, the automated suite, and the image, fact and publish audits passed. The production build generated 48/48 static pages. All 24 Playwright tests passed, including the original 19 across nine viewports and five additions for directional plates, interruption, scroll cleanup, the no-JavaScript index and hero request sizing. The audits confirmed 108 cleared photographs, 173 verified facts, three published destinations and 33 drafts. The Git diff leaves the registry, audited content and production assets untouched.

Sampled hero, monograph and Treasures boxes matched in desktop and mobile comparisons. The dispatch frames kept their horizontal edges and dimensions. Their initial viewport rectangles sit 18 px above Phase 7C.1 because the earlier cards started translated down by 18 px. The new sequence moves the photo inside the frame. Existing gallery geometry passed the viewport sweep.

Raw evidence is under `playwright/.artifacts/phase7c2/` in `baseline`, `final`, `fast-mobile`, `first-cut` and `films`. The local profiling harness is `.cache/phase7c2-profile.cjs`. The full Playwright report is `playwright/.artifacts/report/index.html`.

## Switzer requirements for Phase 7C choreography

Phase 7B.1 establishes upright Switzer as the display and reading typeface. Keep the two semantic hero lines as separate `data-hero-line` targets and keep the weight contrast between them. Use rendered Switzer metrics when setting masks and responsive type. Check glyph clearance for ascenders and descenders, the longest line at 320 px, and narrow tablet layouts before introducing a new sequence. Preserve readable content when the font loads slowly, after the temporary transforms and masks clear, and in reduced-motion and no-script modes. Unbounded is reserved for the existing wordmark.

The Switzer review uses the existing entrance, scroll and plate timelines. [Local font setup and approval](../../DZONGA_PROJECT_CONTEXT.md)

## Phase 7C.2P The Living Atlas

The arrival uses Switzer and two scroll-linked planes. On wider screens, the Pangong photograph and the map separate during the cover’s exit using a CSS view timeline. The map-to-record cut opens the photograph along a horizontal aperture over 520 ms. It runs only after a place or lens choice. The active cut is canceled on the next choice, focus movement, history traversal, a motion-preference change or unmount. The record text, image box and image credit occupy stable positions throughout.

The route uses the existing motion preference provider. Reduced motion and `?motion=off` keep the composition and suppress movement. Small screens keep the scroll sequence in normal flow with direct map and index links. CSS selection by fragment gives readers access to both lenses and return links with JavaScript disabled. See the [prototype review](../reviews/PHASE_7C_2P_REVIEW.md) for Chromium verification and platform limits.

## Phase 7C.3 route transitions

1. Start with ordinary `Link` navigation. Use `onNavigate` for eligible same-origin soft navigations and a route-scoped effect for committed pathname/search state. A short entrance on committed content uses the existing GSAP layer and accommodates streaming. Leave navigation, modified clicks and scroll handling to Next.js. [Next.js Link](https://nextjs.org/docs/app/api-reference/components/link) · [usePathname](https://nextjs.org/docs/app/api-reference/functions/use-pathname)
2. Match shared photography by stable asset ID and validate both crops. Ladakh currently uses different card and destination hero assets. Trial native View Transitions alongside React/Next integration only if the supported commit boundary is available for the pinned version. A document-level `startViewTransition(router.push)` wrapper cannot guarantee that asynchronous content has committed. Next.js introduced the integration under an experimental flag. [MDN View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) · [React ViewTransition](https://react.dev/reference/react/ViewTransition) · [Next.js release note](https://nextjs.org/blog/next-15-2#react-view-transitions-experimental)
3. Use chapter anchors with deliberate focus targets. For a forward route transition, focus its main landmark only if focus has not moved meaningfully. Allow native Back and Forward scroll restoration and reuse a returning card only if present and visible.
4. Cancel the prior transition on newer navigation, motion opt-out, hidden page or timeout. Release temporary styles and references on errors, redirects and aborted commits. Exercise modified clicks, keyboard and reduced motion, slow navigation, redirects, hard reload and rapid Back/Forward before enabling the effect.

## Phase 8 integration

Keep semantic SVG geography and linked editorial routes as an accessibility foundation. Lazy mount future Three.js or React Three Fiber experiences after an explicit entry. Treat route-owned camera choreography and shader inputs as consumers of bounded progress. Use the renderer’s frame loop and avoid a second perpetual scroll loop. Pause offscreen and on document visibility changes, handle context loss and dispose of GPU resources and listeners on exit. Provide keyboard and touch input, a static view, quality selection and reset. Use a poster and ordinary atlas links where a renderer is unavailable. Establish texture, draw-call and frame budgets on representative devices before adding real-time effects.

### Historical sequence at the Phase 7C.2P checkpoint

The owner accepted The Living Atlas as the creative foundation. All 24 individual 10/10 quality targets remain in force. Preserve the interactive 2D SVG map and equivalent text index. Future 3D is for cinematic spatial experiences across photography, typography, scrolling, storytelling, galleries and transitions.

1. Phase 8A — Cinematic 3D architecture and feasibility.
2. Phase 8B — WebGL photography and spatial experience prototype.
3. Phase 8C — Experimental typography and immersive scroll choreography.
4. Phase 8D — Cinematic 3D integration across approved website experiences.
5. Phase 7C.2F — Creative excellence refinement.
6. Phase 7C.3 — Seamless cinematic page transitions.
7. Phase 7C.4 — Immersive destination storytelling.
8. Phase 7C.5 — Performance and accessibility.
9. Phase 7C.6 — Final motion validation.

Keep semantic text and native scrolling, with static fallbacks, on-demand rendering and disposal on exit. This checkpoint contains the validated homepage and atlas motion.

## Phase 8B cinematic lab

The isolated loopback lab uses a bounded native-scroll camera over independent documentary planes, directional CSS and WebGL photographic hinges, FLIP for Explore rearrangement, and shared progress for the three narrative chapters. Framebuffer handoff preserves the visible composite on rapid selection. Native scrolling and semantics retain input, with direct selection for reduced motion, two-plane CSS fallback on WebGL failure and resource disposal on page exit.

Five Treasures keeps the existing typography, geometry, colours, interactions and choreography. The 2D Atlas keeps its production navigation and lens behavior. Phase 8C concerns kinetic type and connected scrolling. Approved integration proceeds through 8D.1 homepage, 8D.2 Explore, 8D.3 Living Atlas, 8D.4 States and 8D.5 destinations. Shared-route transitions remain Phase 7C.3. [Approved roadmap](../../DZONGA_PROJECT_CONTEXT.md#owner-approved-cinematic-and-editorial-execution-order) · [Phase 8B review](../reviews/PHASE_8B_CINEMATIC_REVIEW.md)

## Phase 8C typography, scroll and navigation lab

The lab scores title and photo movement from native scroll with one intersection-aware RAF. The arrival has a short bounded hold, and the three water chapters have independent layouts, native anchors and a shared editorial throughline. Production Lenis, ScrollTrigger and the shared menu and gallery locks retain their existing ownership.

The paired photo names in pageswap and pagereveal are attached only to matching cards and heroes. Native navigation restores history and scroll and handles supersession. An unready hero skips the shared-picture effect and uses a small attributed poster. Loading controls have immediate feedback, menus use a native dialog, and preference changes and page exit release effects. Cross-route rollout stays in Phase 7C.3. [Phase 8C browser evidence](../reviews/PHASE_8C_CINEMATIC_NAVIGATION_REVIEW.md)

## Phase 8D.1 production homepage

The homepage adapts the Phase 8C arrival and continuous narrative to the production ScrollTrigger context. A single scrubbed score starts when the top of the hero reaches the top of the viewport and ends when its bottom reaches 46 percent of the viewport. The camera has a shorter translation and push on handheld screens. Separate spans own the arrival masks so first scroll or focus can finish the entrance without disturbing the scroll score. The monograph and lead dispatch ease into their frames with a shallow desktop yaw. Controls, credits and section geometry retain their layout boxes.

Lenis, native handheld scrolling and the shared overlay lock retain ownership. The home menu uses a short CSS aperture and releases its lock on dismissal or browser history changes. Fragment anchors use the shared editorial anchor scroll described below. Responsive and motion-preference teardown revert inline transforms. Dispatch photo and destination attributes support a later transition experiment when Phase 7C.3 is approved. [Phase 8D.1 implementation and browser review](../reviews/PHASE_8D_1_HOMEPAGE_REVIEW.md)

## Phase 8D.2 production Explore

The preview uses two bounded image planes during a selection. Only the incoming decoded photograph moves through the perspective aperture. The caption, credit and destination link advance when the cut commits. A cancelled choice restores the last committed plate. Explore’s results use keyed FLIP motions after real search and filter updates. CSS ties the preview frame’s final angle to native scroll. The browser owns the matched destination snapshot, and native history owns scroll restoration.

On route exit, revert GSAP in layout-effect cleanup while responsive images are still attached. A native media query listener owns each breakpoint and is removed with its scene. Scope and cancel preview and result animations on rerender and exit. Use the committed image to warm one destination after decode, and preserve immediate ordinary links when a named snapshot is unavailable. [Phase 8D.2 implementation and browser review](../reviews/PHASE_8D_2_EXPLORE_REVIEW.md)

## Phase 8D.2R global smooth anchor navigation

The 8D.2R performance follow-up uses the History API for same-route fragment commits so the controlled Lenis/native-tween scroll owns the movement without a competing synchronous browser jump. Lenis uses a restrained `lerp: 0.16` and `smoothWheel: true` configuration to keep wheel response connected to input while shortening the default interpolation tail. Fresh browser profiling and owner creative review remain required before claiming the performance targets.

`components/motion/smoothScroll.ts` owns one anchor score for the whole site. `MotionProvider` installs capture and bubble document click listeners; capture handles ordinary hash links on the current route, bubble handles Living Atlas choices that opt out of the capture path. A link whose fragment is unknown is left to native behaviour. A link to another route's fragment is remembered and resolved by `resolveCrossPageHashArrival` after the route commits, with a ten-second expiry.

Same-route activation writes the fragment through `syncHashWithoutJump`, so CSS `:target` updates without a second synchronous jump, then scrolls with `scrollToTarget`. Fine pointers delegate to the bound Lenis instance using `editorialEase` (cubic-bezier 0.32, 0.08, 0.16, 1) and a 0.42-1.12 s distance-scaled duration. Touch devices run the same curve as an interruptible frame tween over native scrolling. Reduced motion, `?motion=off`, distances under 3 px and the `#main-content` arrival use instant scrolling.

Targets are framed by `resolveTargetScrollY`: `scroll-margin-top` is the floor and a measured fixed or sticky `nav.nav` bottom plus 16 px raises it when the header is actually on screen. The clamp never exceeds the document's maximum scroll. `tabindex` targets receive focus with `preventScroll`; Living Atlas choices keep their own focus ownership. Lenis `virtual-scroll`, wheel, touchstart, pointerdown and page navigation keys cancel the active tween, and history changes clear pending cross-page state and stop interpolation so the browser owns Back and Forward restoration.

Verified through `playwright/phase8d2r-smooth-anchor.spec.ts` (8 tests, desktop and Pixel 7, interruption, header clearance, fragment, focus, history, reduced motion, destination chapters and cross-page `/#top`). Measurements, recovery context and environment caveats are recorded in section 39 of the project context.

## Phase 8D.1R final homepage approval (2026-12-14)

The owner approved the finalized Phase 8D.1R homepage (`HomeClient.tsx`, `IdeaSection.tsx`, `SiteHeader.tsx`, `useMotionEffects.ts`, `editorial-home.css`): full-bleed Pangong Tso arrival with finite reverse-safe ScrollTrigger depth, Nongriat monograph plate, field dispatches, unchanged Five Treasures choreography (`tabIndex={-1}` on `#treasures-heading` only), and a static 3/2/1-column Regional Atlas directory (`20 px` desktop / `18 px` mobile forest-green headings, zero interactive disclosure toggles). Repeated Pixel 7 throttled mobile LCP measured `2,296–2,488 ms` (median `2,312 ms`), and all 52 Playwright tests pass.

## Phase 7C.5 + 7C.6 motion validation (2026-12-14)

Approved choreography remains frozen. The final production suite passed the homepage top-boundary, scroll interruption, history restoration, reduced-motion and Five Treasures tests. The 32-cycle Chrome soak observed one or two pending animation frames on sampled returns and an active Lenis document class. The production bundle did not expose GSAP or ScrollTrigger counters to that probe. Repeated mobile lab measurements and remaining frame pacing and physical-device checks are in the [technical validation report](../reviews/PHASE_7C_5_6_TECHNICAL_VALIDATION_REVIEW.md).

The closure updates Five Treasures accessibility semantics while retaining the existing keyboard direction, plate turn and reduced-motion paths. Explore only changes preview-label wrapping when space runs out. The geometry comparison and enlarged-text regression are recorded in the same report.

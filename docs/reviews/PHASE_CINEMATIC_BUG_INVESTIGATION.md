# DZÖNGA cinematic bug investigation

The website-wide rollout awaits owner approval. This audit used the existing local production build QTK84nTMO2V_MAClYYsuY on [port 3196](http://127.0.0.1:3196/). Production source and deployment settings were held fixed. Browser artifacts are under .cache/bug-investigation.

## Confirmed issues

### CIN-001 · Blank plate on first gallery opening

- **Severity and scope** P2. Published destination gallery and fullscreen viewer. Confirmed on Cherrapunji at 1440 × 900 and 390 × 844.
- **Reproduction** Load the first inline photograph, delay the separate fullscreen optimizer request by 2.2 seconds, then open the already decoded thumbnail.
- **Expected and actual** The viewer should carry the visible photo into fullscreen or expose a loading state. Instead, it immediately locks and dims the page and shows controls and attribution around an empty plate. The image still had zero intrinsic width after 600 ms. The plate appeared after 2.30 s desktop and 2.28 s mobile in the controlled test. Escape and focus restoration worked.
- **Evidence** [Desktop recording](../../.cache/bug-investigation/cold-gallery-desktop.webm), [mobile recording](../../.cache/bug-investigation/cold-gallery-mobile.webm), [mobile screenshot](../../.cache/bug-investigation/cold-gallery-mobile.png) and [request timings](../../.cache/bug-investigation/interactions.json).
- **Cause** The opener immediately sets the current image and mounts a different responsive fullscreen candidate. The decode gate in DestinationGallery handles only subsequent selections.
- **Correction, effort and risk** Medium. Carry the decoded thumbnail until the high-resolution candidate is ready, with a clear loading state if needed. Preserve the opening cue, crop, attribution and Escape handling. Medium regression risk to rapid next/previous and focus restoration.

### CIN-002 · Failed first fullscreen image has no recoverable state

- **Severity and scope** P2. Published destinations. Confirmed on Cherrapunji.
- **Reproduction** Keep the first inline photo loaded, abort the separate fullscreen optimizer request for it, and open its viewer.
- **Expected and actual** The viewer should retain the inline photo or present failure and retry. The viewer stays open with a broken image icon, alt text and the caption. Chromium reports a complete image with zero intrinsic width. No error status is announced. Close and next-photo controls remain available.
- **Evidence** [Screenshot](../../.cache/bug-investigation/gallery-first-request-error.png) and [recording](../../.cache/bug-investigation/gallery-first-request-error.webm).
- **Cause** The viewer sets its failure state inside the effect for a pending selection. The initial current image bypasses that state.
- **Correction, effort and risk** Medium. Bring initial decode failures into the viewer’s existing status and retry flow and keep dismissal available. Low to medium regression risk. Cover initial failure, later failure and Escape in the same test group as CIN-001.

### CIN-003 · Same-page Back leaves the global menu locking the restored history entry

- **Severity and scope** P2. SiteHeader on Explore and Living Atlas. Confirmed on desktop and emulated mobile.
- **Reproduction** On Explore, sort by Name, open Menu, then use browser Back. On mobile Living Atlas, select Alleppey, switch to Nature, open Menu, then go Back to Places.
- **Expected and actual** Back should reveal the restored results or record and return focus to the restored context. The URL changes but the menu remains open and the main content stays inert. On Atlas the page scrolls behind the dialog and focus moves to the body. Escape or Close releases the lock.
- **Evidence** [Explore recording](../../.cache/bug-investigation/menu-sort-back.webm), [Atlas screenshot](../../.cache/bug-investigation/menu-atlas-hash-back.png) and [history and focus samples](../../.cache/bug-investigation/followup.json).
- **Cause** SiteHeader registers the popstate close handler only when homeCinema is enabled. The non-home header remains mounted through query and fragment history.
- **Correction, effort and risk** Medium. Close and release the overlay on browser history across page variants, then coordinate focus with restoration. Medium risk to homepage intro focus, anchored navigation and scroll locking.

### CIN-004 · Mobile primary menu is inactive with JavaScript disabled

- **Severity and scope** P2. SiteHeader on mobile. Reproduced on Home, Explore, States, Living Atlas and Ladakh at 390 × 844.
- **Reproduction** Disable JavaScript, load one of these routes and tap Menu.
- **Expected and actual** Primary navigation should have native mobile links or a visible fallback. The button remains visible and never expands. The wordmark is the only visible primary link at this width. Footer links are available.
- **Evidence** [Home screenshot](../../.cache/bug-investigation/home-no-js-menu.png) and [disabled-script measurements](../../.cache/bug-investigation/interactions.json).
- **Cause** Mobile CSS hides inline routes and the replacement requires a client handler and portal. No equivalent native link list is provided inside the header.
- **Correction, effort and risk** Medium. Provide native mobile navigation when scripting is unavailable and remove inactive affordances in that mode. Medium risk to narrow geometry. Preserve the hydrated menu design.

### CIN-005 · Enhanced content controls advertise actions they cannot perform without JavaScript

- **Severity and scope** P2. Explore search and filters, States reader and gallery controls in the disabled-script experience.
- **Reproduction** At 390 × 844 with scripts disabled, enter an unmatched Explore query and tap Filters, pick Kerala in the States reader, then select a Ladakh gallery thumbnail.
- **Expected and actual** Controls should provide a native action or a clear fallback. Explore leaves the URL and three results unchanged and keeps the filter panel hidden. The States preview stays on Ladakh. The gallery viewer does not open. The native direct region list still contains 36 links, and static photos and destination links are available.
- **Evidence** [Explore screenshot](../../.cache/bug-investigation/explore-no-js-menu.png) and [control results](../../.cache/bug-investigation/interactions.json).
- **Cause** These server-rendered controls require client state. Static fallbacks cover some content and links without replacing the inactive controls.
- **Correction, effort and risk** Medium for native equivalent links and hiding dead enhancements, High for complete no-script search and filtering. Medium risk to filter URL state and responsive layout.

### CIN-006 · Credits initiates 364 image requests with JavaScript disabled

- **Severity and scope** P2. Credits on constrained mobile connections in the disabled-script mode.
- **Reproduction** Open Credits in fresh 390 × 844 contexts with scripts enabled and disabled, without scrolling. Count optimizer requests and abort them at collection time to isolate scheduling.
- **Expected and actual** Attributions should remain promptly accessible without initiating the whole catalog. At DOMContentLoaded, Chromium initiated 364 distinct image candidates with scripting disabled, versus three with scripting enabled. An independent no-script probe exceeded a 6.5-second full-load wait. The 364 cards are present in the document.
- **Evidence** [Request counts](../../.cache/bug-investigation/followup.json).
- **Cause** All catalog images are server-rendered. Of those, 363 carry the lazy-loading attribute, whose scheduling is disabled by Chromium when JavaScript is unavailable. [HTML image loading behavior](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img#loading)
- **Correction, effort and risk** Medium. Keep attribution and native source links present and use an opt-in or bounded server image list for the fallback. Low to medium risk to completeness, SEO and Credits layout.

### CIN-007 · Menu section label falls below minimum contrast

- **Severity and scope** P2 accessibility. Global menu, reproduced at all nine viewports.
- **Reproduction** Open Menu and measure the 11 px Five treasures label against the dialog background.
- **Expected and actual** Ordinary text at that size should have at least 4.5:1 contrast. The observed ratio is 2.17:1, from foreground rgb(84, 80, 73) and background rgb(24, 27, 26). The measured menu buttons and links were hit-testable in each viewport. [WCAG 2.2 contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- **Evidence** [320 px screenshot](../../.cache/bug-investigation/menu-320.png) and [computed contrast and geometry](../../.cache/bug-investigation/menu-geometry.json).
- **Cause** The label inherits the general muted foreground on a dark overlay, which lacks the dark-surface eyebrow treatment.
- **Correction, effort and risk** Light. Use the existing dark-surface foreground token for the label. Low risk and no palette or layout change.

### CIN-008 · Mixed, unapproved rollout checkpoint reached the remote main branch

- **Severity and scope** P1 release integrity. Local main, GitHub origin/main and the linked Vercel status.
- **Reproduction** Compare a26b2dc with 2f7b682, inspect the reflogs, and read the exact remote ref and commit status.
- **Expected and actual** Owner review should precede a scoped rollout checkpoint and push. The exact rollout code reached GitHub together with other inherited work. The patch changes 95 files with 7,298 insertions and 656 deletions. It includes introduction changes, rollout code and tests, destination and regional content and image changes, roadmap documents, debug.log, private lab code and experimental Playwright probes. The scope extends beyond the two approvals in the commit subject.
- **Evidence and attribution** Git records both author and committer as irfanpc189 with the same configured Gmail identity and timestamps of December 18, 2026, 15:05:36 +05:30. HEAD advanced then. The remote-tracking reflog records an update by push at 15:06:37 +05:30. A read-only live git ls-remote query returned SHA 2f7b682f7791239420cd5d574cf675744b114564 for main. Local Git showed no commit signature. This records the commit and push, without identifying which person, agent or process issued the commands. [Commit](https://github.com/irfanpc189/Dzango/commit/2f7b682f7791239420cd5d574cf675744b114564)
- **Sensitive content check** The 75 changed text paths were screened for selected service-token, private-key and credential-assignment patterns. Apparent service-token matches were photograph names. No tracked environment file, key file, Switzer binary or local Vercel metadata was found in the commit tree. debug.log is a 577-line Chromium-style diagnostic artifact. The targeted scan found no URLs, email-shaped strings or absolute Windows paths in it. A pattern scan cannot exclude unrecognized formats or binary metadata. [Redacted scan](../../.cache/bug-investigation/commit-scan.json)
- **Deployment** GitHub returned an exact-SHA Vercel status of failure and no GitHub Actions push workflow run. The linked Vercel page did not expose the authenticated deployment details. The default configured hostname dzonga.in returned NXDOMAIN through public DNS. The candidate Vercel alias derived from the project slug returned HTTP 404 with DEPLOYMENT_NOT_FOUND. No public copy of this SHA was found at the checked hostnames. Other aliases, historical availability and failure reason remain unverified. [Vercel status target](https://vercel.com/technodot/dzonga-five-treasures-infinite-india/9LqHgGazb54R56sUZZj4S1VosGcP)
- **Correction, effort and risk** Medium for reviewing the deployment event and scoping the committed changes. High for altering public release state or Git history. Leave refs and deployment settings intact while the owner decides.

### CIN-009 · Mobile chapter handoff stalls under CPU throttling

- **Severity and scope** P2 in the constrained-browser profile. Explore to Ladakh via Read chapter. Physical-device severity remains unverified.
- **Reproduction** Use a fresh 390 × 844 Pixel 7 Chromium context, apply 4× CPU throttling, decode the default Explore photograph, then activate Read chapter. Record consecutive animation-frame times and main-thread long tasks.
- **Expected and actual** The handoff should remain responsive during the transition. Three throttled runs had maximum frame intervals of 200–200.1 ms and main-thread tasks of 161–162 ms. An unthrottled control at the same viewport had a 50 ms maximum interval and no recorded long task during the handoff. Navigation completed in each run.
- **Evidence** [First frame recording](../../.cache/bug-investigation/motion-frames.json) and [repeat runs and unthrottled control](../../.cache/bug-investigation/motion-frames-repeat.json).
- **Suspected cause** Main-thread work during the route update correlates with the gap. The samples do not attribute that work to snapshots, React rendering, image decode or a particular animation. They also do not establish whether the pre-rollout implementation had the same gap.
- **Correction, effort and risk** High. Capture Chromium performance traces of matched warmed and cold handoffs and compare constrained and ordinary inputs. Mitigate the dominant task before changing motion timing. Medium to high risk to shared-photo continuity, the healthy unthrottled experience and browser history.

## Suspected issues and creative observations

### CIN-S01 · Heap grows during repeated same-document navigation

P2 if future attribution confirms a leak. A 60-cycle Explore → Ladakh gallery → Explore run increased collected heap from 5.48 to 7.38 MiB. A reduced-motion gallery control grew from 4.93 to 6.47 MiB over 40 cycles. Navigation alone grew from 4.87 to 6.42 MiB over 40 cycles. At cycle 40 the motion run measured 7.22 MiB. Growth slowed in all three modes, and neither motion nor gallery opening was required to reproduce it. Each mode held one document and two detached DOM roots with stable live node and listener counts after hydration. Distinct image candidate counts stayed fixed, and no dialog, previous plate, running view transition or inert main remained at checkpoints. This is compatible with framework or browser retention. It does not identify the retaining owner or establish that growth plateaus. Image URL counts do not measure decoded or GPU allocations. Medium effort to compare retained objects across matched starts and controls. High risk if caching is altered without attribution. [Motion run](../../.cache/bug-investigation/memory-normal.json), [reduced-motion control](../../.cache/bug-investigation/memory-reduced.json) and [navigation-only control](../../.cache/bug-investigation/memory-navigation.json).

An angled cut can temporarily make a photograph read as a composite. Treat that as a creative observation unless it produces a reproducible empty frame, layout error or accessibility failure. The gallery blank state is separately confirmed under CIN-001.

## Coverage and passing observations

The audit exercised all 36 regional monographs, three published destinations, Explore, States, the Living Atlas, Credits, Home and a known 404. The nine-viewport run completed 405 page visits. Across the 81 prior-baseline comparisons it found zero settled geometry differences. No horizontal overflow, initial asset response errors or page exceptions appeared in that sweep. The deeper handheld scroll audit decoded 364 regional chapter and gallery photographs and found no failing decode, unresolved internal target or duplicate IDs in the traversed pages. External citations and Commons pages were outside the link crawl.

Rapid Five Treasures selection through a responsive breakpoint converged on Nature. Explore’s rapid and delayed selections converged on Cherrapunji. Gallery Back/Forward after resizing released the overlay. The intro released on resize and keyboard input, and the homepage returned to zero scroll after repeated reversals. These checks narrow the confirmed failures. They do not cover every timing interleaving, browser engine or physical device.

The focused regression independently passed 13/13 on the same build. It exercised delayed intro textures and fonts, Five Treasures keyboard use, Explore filtering and focus restoration, Atlas keyboard and touch behavior, navigation without View Transitions, and gallery entry. See [focused browser run](../../.cache/bug-investigation/focused-playwright.log).

## Motion and performance evidence

Twenty-one fresh 390 × 844 Pixel 7 Chromium loads used 4× CPU throttling, 150 ms simulated RTT and 1.6 Mbps download. Median LCP by route ranged from 1.06 to 1.86 s. The worst LCP was 1.99 s and the worst CLS was 0.01363. The longest recorded main-thread task was 394 ms on Explore. This is a cold-load hotspot even though the sampled LCP and CLS stayed within the project targets. [Cold-load samples](../../.cache/bug-investigation/throttled-profile.json)

On desktop, full hero exit and reverse reached 1,736 px and the regional interlude reversal stayed near 16.7 ms at the median, with no frame interval above 33.5 ms. The first desktop shared-photo handoff included one 50.1 ms interval. The first 4× mobile sample recorded a 133 ms hero interval, a 217 ms interlude interval and a 200 ms chapter-handoff interval. The handoff coincided with a 161 ms main-thread task. The mobile hero reached 750 px in that first run, so that sample alone cannot verify full exit. These are requestAnimationFrame interval measurements and cannot count frames presented by the GPU. [Raw input and frame timings](../../.cache/bug-investigation/motion-frames.json)

Two repeat 4× mobile runs exited the hero to 1,125 px and 1,141 px before reversing. Their longest hero intervals were 133 ms and 233 ms, with a 16.8 ms p95 in both runs. The unthrottled mobile control exited to 1,125 px and had a 17.9 ms maximum. The long regional interlude interval recurred in one of two throttled repeats and did not recur in the unthrottled run. These are constrained-runtime observations. No persistent resize snap or scroll-position discontinuity was established. [Repeat frame timings](../../.cache/bug-investigation/motion-frames-repeat.json)

In a separate ten-round-trip inspection of the loaded production GSAP modules, Explore returned to zero ScrollTriggers and one GSAP timeline or tween entry after each round trip. Ladakh held five ScrollTriggers and six entries when measured at the same interlude position. One active Lenis controller was visible at each desktop route checkpoint. That data and the detached-node probes show no accumulating ScrollTriggers, extra visible Lenis controllers or viewer nodes in these tests. They do not prove that a dormant object or browser image allocation is collected. [Animation lifecycle counters](../../.cache/bug-investigation/gsap-lifecycle.json)

## Correction order and release boundary

First resolve the scope and deployment questions in CIN-008 with the owner. For application fixes, pair CIN-001 and CIN-002 first, then address CIN-003 and retest native history with both types of overlay. CIN-004 through CIN-007 are scoped fallback, network and accessibility work. For CIN-009, trace the reproducible CPU bottleneck before adjusting the handoff. No P0 issue was established in the observed runs. Keep CIN-S01 open for a longer retaining-path investigation, and validate motion on physical devices before drawing conclusions about frame delivery. Leave the approved opening, Five Treasures, Explore selector, map and settled layouts intact.

## Stabilization handoff

The fixes are available on [local preview port 3200](http://127.0.0.1:3200/). This remains an owner-review build.

| Finding | Status |
| --- | --- |
| CIN-001 | Fixed. The decoded thumbnail and an announced loading state bridge the initial fullscreen image decode. |
| CIN-002 | Fixed. Initial decode failure retains the preview where available and announces the error. Escape, Close and other gallery controls stay usable. |
| CIN-003 | Fixed. Same-route Back releases both the scroll lock and the menu. Focus returns to the restored record or page without scrolling it into view again. |
| CIN-004 | Fixed. The script-disabled mobile header uses native disclosure and links. |
| CIN-005 | Corrected for closure. Script-disabled Explore provides the native destination results, States keeps the direct region directory, and gallery thumbnails open their photographs as native links. |
| CIN-006 | Corrected for closure. Script-disabled Credits retains the complete attribution catalog and offers only one network photograph candidate. |
| CIN-007 | Fixed. The menu label uses the existing dark-surface foreground token. |
| CIN-008 | Intent clarified and closed as a Git incident. The owner confirmed the push was intentional. The mixed scope remains documented. The failed Vercel status for 2f7b682 is a separate public release blocker. |
| CIN-009 | Mitigated. The shared photograph, title and arrival timing remain active. Under CPU throttling there are still frame gaps. |
| CIN-S01 | Bounded investigation complete. Stable lifecycle counts and slowing heap growth. Long-run allocation ownership remains open. |

### CIN-009 trace and correction

The baseline CPU and rendering traces isolated a forced style and layout pass during the destination snapshot update. The control with native View Transitions disabled still incurred that layout work, and the destination’s document-wide animation scan also forced layout in that control. The correction uses the already-eligible Explore photograph as the handoff signal. On narrow Ladakh handoffs it uses the browser’s offscreen layout skipping for chapters beyond the opening and progressively restores their normal layout. Tap, wheel, key, Back and resize release the temporary containment immediately. Native scroll, anchors, settled content geometry and the named photograph and title remain available.

In three matched 390 × 844 Chromium traces at 4× CPU throttling, the median largest animation-frame interval went from 250 to 150 ms. The median largest layout event went from 136 to 64 ms, and the median longest task went from 219 to 120 ms. The worst frame interval moved from 316 to 150 ms. The observation window included 1.7 seconds after arrival and all three runs retained the shared photograph and title snapshots. These are instrumented local Chrome measurements. They do not establish device frame delivery or eliminate all long frames. [Baseline traces](../../.cache/cinematic-stabilization/baseline-final-handoff.json) · [Stabilized traces](../../.cache/cinematic-stabilization/stabilization-final-handoff.json)

### Matched mobile loading

The before and after runs used three fresh 390 × 844 Chromium contexts per route, 4× CPU throttling, 150 ms latency and 1.6 Mbps download. The changes below are observed lab values and include cache and run-to-run variability.

| Route | Before median LCP | After median LCP |
| --- | ---: | ---: |
| Homepage | 1,856 ms | 1,928 ms |
| Explore | 1,340 ms | 1,344 ms |
| Ladakh | 1,320 ms | 1,140 ms |
| States | 1,360 ms | 1,384 ms |
| Kerala | 1,124 ms | 1,132 ms |
| Living Atlas | 1,060 ms | 1,008 ms |
| Credits | 1,144 ms | 1,104 ms |

The worst LCP was 2,004 ms after the change, and maximum CLS was 0.01363 in both runs. The settled nine-viewport comparison found zero differences in all 81 route and viewport comparisons. [Before measurements](../../.cache/bug-investigation/throttled-profile.json) · [After measurements](../../.cache/cinematic-stabilization/mobile-final.json) · [Baseline layout comparison](../../.cache/cinematic-stabilization/parity-summary.json)

Ladakh was checked separately at 320, 390 and 430 px. All 14 direct page children matched the direct-visit layout after the shared-photo arrival, excluding the pre-existing reveal translation from the position measurement. No layout shift was recorded during those sampled arrivals. [Ladakh arrival comparison](../../.cache/cinematic-stabilization/arrival-parity.json)

### Final validation

Both production distributions generated the same 49 routes. TypeScript, all four unit suites and the build's image, fact and publication audits passed. The audits returned 474 cleared photographs, 820 facts and three published destinations. ESLint reported zero errors and one inherited private hero-lab warning. The full Chromium suite passed 95/95, including all seven new regressions, all nine viewports and HTTP 404 isolation for all 33 drafts. [Full regression log](../../.cache/cinematic-stabilization/full.log)

### CIN-S01 controlled memory follow-up

Both 80-cycle controls made the same Explore → Ladakh gallery visits. The ordinary link-return loop grew from 5.45 to 7.41 MiB post-GC while its history reached 50 entries. The bounded Back loop went from 5.38 to 7.04 MiB with history fixed at three entries. Growth in the final 20 cycles was approximately 0.10 and 0.09 MiB respectively. Both maintained one document and two detected detached DOM roots. Live node counts stayed constant within each loop. There was no accumulating viewer, outgoing plate, route animation or scroll lock. Holding history constant still reproduced heap growth, and both resource-entry buffers reached 250 entries. Neither observation identifies the retaining owner or proves a leak. [Link-return control](../../.cache/cinematic-stabilization/memory-normal.json) · [Bounded-history control](../../.cache/cinematic-stabilization/memory-bounded.json)

## CIN-010 · Homepage return and history restoration

**P2. Fixed and owner-approved on port 3203.** The owner approved all nine homepage return checks and locked the cinematic design, choreography and interaction. Open Explore, States, Kerala, Ladakh, Living Atlas or Credits and return through the wordmark, Home breadcrumb, footer or menu. The baseline reattached the homepage scroll scenes and the hero camera moved with scroll, but the chapter treatment excluded homepage arrivals and footer links could bypass ChapterLink. A native named snapshot also skipped some sources. The homepage now reuses the existing chapter edge and headline keyframes on its live hero for explicit returns. Wheel, touch, keyboard, pointer input, resize or new history navigation release the effect. The signature introduction retains its once-per-tab rule and reduced motion omits the return effect.

Quick Back exposed a separate timing defect. After leaving the homepage for States, Chromium restored 1,721 px instead of 4,334 px on desktop and 1,439 px instead of 4,694 px on mobile. The restored offsets matched the outgoing States scroll limits. Living Atlas demonstrated the same failure. A delayed Back control recovered the original offsets. The correction records the homepage position per history entry and reconciles it after the homepage has its own scroll range. It leaves global Lenis configuration and the existing scroll-driven choreography in place. [Fast Back trace](../../.cache/home-return/fixed/history-matrix.json) · [Delayed control](../../.cache/home-return/history-diagnostic/history-matrix.json)

The approved review used port 3203. The five focused regressions passed and include both viewports, all six source routes, camera response, reduced motion, immediate scroll input and history without entrance replay. Desktop and mobile comparisons use isolated Chrome. Physical-device review remains open. [Before desktop](../../.cache/home-return/before/desktop.webm) · [After desktop](../../.cache/home-return/review/desktop.webm) · [Before mobile](../../.cache/home-return/before/mobile.webm) · [After mobile](../../.cache/home-return/review/mobile.webm) · [Regression log](../../.cache/home-return/owner-regression.log)

All 12 explicit return captures played one live hero arrival and had zero recorded browser faults. A separate six-route matrix at each viewport restored the saved Back position exactly and returned to 470 px on Forward without replay. A trusted desktop wheel and emulated mobile touch gesture moved the document 206 px and 324 px during interruption checks. Each then completed another navigation through the menu and returned without a scroll lock. [Return capture measurements](../../.cache/home-return/review/evidence.json) · [Back and Forward matrix](../../.cache/home-return/review/scrolled-forward-matrix.json) · [Input interruption measurements](../../.cache/home-return/review/rapid-input.json)

The final local distribution generated 49/49 routes. Playwright passed 100/100 against that build, including the nine responsive route sweeps and all 33 draft destination isolation checks. TypeScript and all four unit suites passed. ESLint reported zero errors and one existing warning in the private hero lab. The build audits passed with 474 cleared photographs, 820 facts and three published destinations. [Production build](../../.cache/home-return/owner-build.log)

## Final cinematic closure

The owner approved the creative baseline and all nine CIN-010 return checks on port 3203. The closure preview on port 3204 serves local build `d-zhQp5joFBvp7Q2UY-Sw` and includes the technical corrections below.

### CIN-010 retained stylesheet case

The screenshot defect reproduced in the same tab after Living Atlas → Credits → Home. The App Router retained Living Atlas's global stylesheet after leaving that route. Its `.atlas-arrival` rules applied `display: grid`, `align-content: center` and a negative photo overlay stacking position to the identically named homepage section. The Atlas padding shorthand also referenced an Atlas-scoped custom property that is unavailable on Home. At 1888 × 902 the headline x moved from 244 px to 627.9375 px and the sidebar right edge reached 1887.984375 px. At 390 × 844 the headline x moved from 21.4375 px to 70.8125 px. The headline and container had no computed transform and no native view transition remained active at the measured point. Disabling only the retained stylesheet restored the direct-load rectangles in both cases. The older port 3200 build also reproduced the displacement and had no Home arrival. Port 3203 played its return animation even while the stylesheet contaminated its geometry. [Before geometry and stylesheet control](../../.cache/home-return-layout/reproduced-3203/summary.json)

The Living Atlas arrival selectors now require a Living Atlas ancestor with zero added specificity. That removes the competing layout, overlay and scroll timeline rules from the homepage while preserving their original cascade on the Atlas itself. The correction leaves the underlying hero transition and the once-per-tab introduction in place.

The final 1888 px return restored the headline and photo credit x positions to 244 px and the sidebar's right edge to 1643.984375 px. At 390 px the headline and photo credit aligned at 21.4375 px. Both recorded returns matched direct-load geometry and played one live return without replaying the introduction. An independent same-tab sweep covered all six route families at all nine viewports. All 54 arrivals matched their direct-load baseline exactly for the measured hero boxes, overlay stacking and scroll geometry. [54-return parity](../../.cache/cinematic-closure/home-parity.json) · [Final geometry](../../.cache/home-return-layout/closure/summary.json) · [Desktop before](../../.cache/home-return-layout/reproduced-3203/1888-atlas-credits-logo.png) · [Desktop after](../../.cache/home-return-layout/closure/1888-atlas-credits-logo.png) · [Mobile before](../../.cache/home-return-layout/reproduced-3203/390-atlas-credits-logo.png) · [Mobile after](../../.cache/home-return-layout/closure/390-atlas-credits-logo.png) · [Desktop recording](../../.cache/home-return-layout/closure/1888-atlas-credits-logo.webm) · [Mobile recording](../../.cache/home-return-layout/closure/390-atlas-credits-logo.webm)

### Script-disabled fallback and release boundary

- CIN-005 uses the existing Explore results links and States directory, with the inactive controls suppressed in script-disabled documents. Search, sorting, filtering and changing the preview still require JavaScript. Gallery links open the native photograph without JavaScript and keep their keyboard-operable viewer behavior after hydration.
- CIN-006 keeps all 364 Credits cards and their source links in server HTML. The 390 px script-disabled test observed one optimizer request, including after scrolling to the last card. The script-enabled test verified a later card decodes its responsive image after scrolling. The comparison baseline initiated 364 distinct candidates before scrolling. [Focused fallback tests](../../.cache/cinematic-closure/fallback-final.log)
- CIN-008 has no remaining Git authorship action. The exact-SHA Vercel failure is documented above. Public deployment remains on hold pending release investigation and security clearance.

### CIN-009 throttled handoff

Three final Chrome runs at 390 × 844 and 4× CPU throttle recorded maximum frame gaps of 133.4, 116.8 and 133.4 ms and longest post-click main-thread tasks of 98, 91 and 95 ms. The shared photo and title snapshots were present in every run. The handoff remains functional and the gaps remain measurable under CPU throttling. No further timing change was made. Frame callback intervals do not measure compositor presentation on a physical phone. [Final traces and measurements](../../.cache/cinematic-closure/final-handoff.json)

### CIN-S01 bounded memory investigation

The final build completed 40 Explore → Ladakh gallery → Back cycles with browser history held at three entries. Collected JavaScript heap went from 5.57 to 6.86 MiB. The increase was 0.24 MiB over the final 20 cycles. Each checkpoint showed one document, 447 live DOM nodes, 548 listeners, two detected detached roots, and zero open dialogs, previous plates or active view transitions. The route released inert state. Resource timing entries rose from 33 to 143. The investigation confirms slowing heap growth and stable lifecycle counts. It leaves allocation ownership, long-run behavior and decoded-image or GPU memory unresolved. No memory leak is established. [Final bounded control](../../.cache/cinematic-closure/memory-bounded.json)

### Checkpoint scope

Proposed commit subject `fix: close cinematic stabilization and no-script fallbacks`. The scope includes the pending cinematic stabilization and homepage return CSS and components, the Atlas selector scope, the Explore, States, gallery and Credits fallbacks, the three affected browser regression files and the four updated handoff documents. Stage explicit paths on approval. Keep ignored browser artifacts, diagnostic scripts, logs, generated distributions, environment files and restricted font binaries outside it. The working tree has 20 modified tracked paths and four untracked source, test and documentation paths, with an empty index. The candidate filenames include none of the excluded artifact kinds, and the added text produced zero matches in the targeted credential-pattern screen. Preserve the intentional remote history.

The default and local production manifests each contain the same 49 routes. The final Chromium suite passed 112/112, including nine dedicated Credits return geometry tests and HTTP 404 isolation for all 33 destination drafts. The full run used the corrected Explore no-script assertion, which checks the native result link in place of the inactive search field while retaining the static arrival, attribution and publication assertions. Space activation of the enhanced gallery and Escape focus restoration also passed in a separate keyboard check. TypeScript and all four unit suites passed. ESLint reported zero errors and the existing private hero lab image warning. The image, fact and publication audits passed with 474 cleared photographs, 820 registered facts and three published destinations. Physical-device testing, manual accessibility review and launch clearance remain outstanding. [Final Playwright run](../../.cache/cinematic-closure/final-full.log) · [Default build](../../.cache/cinematic-closure/build-default-final.log) · [Local build](../../.cache/cinematic-closure/build-local-final.log) · [Unit tests](../../.cache/cinematic-closure/unit-final.log) · [Lint](../../.cache/cinematic-closure/lint-final.log)

To restart the final local build from PowerShell:

```powershell
Set-Location 'C:\dev\DZONGA'
$env:DZONGA_LOCAL_DIST = '1'
npm run start -- --hostname 127.0.0.1 --port 3204
```

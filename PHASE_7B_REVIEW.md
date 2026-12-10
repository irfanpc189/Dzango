# Phase 7B prototype review

Main started at 22a300c62c87912860c8ee91b2d54dea1ebdca02 on Next.js 16.5.1. Its Phase 6D ancestor e5b4fe8d287c6f2974688095376543573d6da65e remains the rollback point. The independently verified baseline Git bundle, binary diff, and hash-matched copies of working files are in .cache/phase7b-backup-c1dd375228e84ef895f96130b418ed4f.

## Reference decisions

| Reference | Observed principle | Application |
|---|---|---|
| [National Geographic](https://www.nationalgeographic.com/) | Story openings use a clear subject and immediate editorial context | Preserve real place names, captions, and distinct story entry points |
| [Google Arts & Culture](https://artsandculture.google.com/) | Themes, places, and collections provide multiple routes into material | Give readers equivalent thematic, regional, and dispatch entry points |
| [Visit Faroe Islands](https://visitfaroeislands.com/en) | Discovery and practical planning have distinct navigation pathways | Give Ladakh separate story, plates, and verified logistics links |
| [Sahapedia](https://www.sahapedia.org/) | Cultural topics and formats remain discoverable through direct links | Keep regional index links usable without a map or animation |
| [Bruno Simon](https://bruno-simon.com/) | A spatial experience benefits from visible controls, quality options and recovery paths | Future terrain should offer explicit entry, input help, reset, and a low-cost alternative |
| [The Boat](https://www.sbs.com.au/theboat/) | The public page exposed only legal and acknowledgement text through this research surface | Treat its motion as a research lead rather than verified interaction evidence |
| [Awwwards](https://www.awwwards.com/) | Scrolling, photography, and WebGL can be studied as distinct design disciplines | Evaluate each technique against the story and its accessibility and cost |
| Vita Travel and Indian Culture Portal | Direct fetch failed | No visual or behavioral claims based on either reference |

The research used accessible rendered page content where available. Timing, accessibility conformance and performance of the reference sites were not independently benchmarked.

## Design and motion

The baseline already had an asymmetric front page, but the two-second intro delayed its entry, a featured waterfall photo had a large blurred foreground obstruction, and Ladakh lacked direct access from the opening to the plates or logistics. Five Treasures arrow selection also lacked corresponding focus movement. Priority acceptance criteria were immediate content, stable 390 px gallery alignment, focus and active chapter agreement, preservation of the verified credits, and zero unintended document overflow across all nine sizes.

The editorial direction is Modern Cinematic Editorial × Experimental Interactive Design × Immersive Digital Atlas. The homepage uses the existing palette and font families with shared editorial gaps, display scale, and reading measure. Its chapter nav, split masthead, asymmetric dispatches, thematic stage, regional links, and footer provide a consistent entry and exit. The featured Sohra plate uses the existing cleared Nohkalikai photograph. Dispatch credits sit outside the destination links and remain independently clickable.

Ladakh pairs a larger title and compact italic deck with its landscape cover. A three-link chapter index connects the essay, gallery and verified logistics. The reading measure and full-width interlude separate narrative and practical text. The gallery retains its mobile figure gutters, 4:3 plates, direct credit links, keyboard navigation and lightbox focus return. The remaining destination templates retain the foundation.

The storyboard moves from immediate text and controls, through a short photo reveal, to chapter selection with the existing photo wipe, then into Ladakh's opening plate, essay, gallery, interlude and logistics. Reduced motion and the explicit motion-off setting preserve the same routes and controls. Phase 7C can prototype shared image identity from dispatch to destination, route focus handoff, and contextual travel between adjacent chapters. Phase 8 can pair a semantic regional index with optional terrain, source-labelled layers, camera presets and a native HTML fallback. Three.js, React Three Fiber, Drei, shaders and WebGL remain implementation options for that prototype.

The existing verified collection supports these landscape prototypes. Cultural, craft and culinary chapters will need commissioned or verified region-specific plates as briefs develop.

## Individual acceptance assessment

Each target remains 10/10 and requires separate owner review.

| Category | Evidence and verified change | Remaining review |
|---|---|---|
| Margins | Browser geometry records shared page insets | Optical margins on large displays |
| Padding | Chapter index and footer links use explicit vertical spacing | Touch reach on physical devices |
| Alignment | Gallery heading, first plate and caption share a 390 px left edge | Optical alignment of cursive glyphs |
| Spacing | Gallery retains its 36 px item rhythm | Visual pacing between editorial chapters |
| Typography | Established font system with differentiated masthead and Ladakh scale | Wider device and script samples |
| Colour system | Existing charcoal, ivory and saffron roles | Full contrast matrix |
| Visual hierarchy | Distinct cover, chapter index, essay, plates and facts | Editorial emphasis with longer articles |
| Photography | Existing cleared imagery, visible dispatch source and license links | Future cultural and food shot lists |
| Image composition | Alternate Sohra photograph removes the blurred obstruction | Device crop reviews beyond captured sizes |
| Caption readability | Source and license are separate links with visible underline | Caption contrast and long credit names |
| Component consistency | Reusable chapter index and editorial footer across both routes | Wider system review before adoption |
| Modern appearance | Current split cover and asymmetric story spread | Owner assessment of freshness |
| Originality | Thematic and regional entry points reflect the atlas | Independent evaluation of distinctiveness |
| Brand identity | Existing wordmark, palette and editorial voice retained | Owner assessment of artistic direction |
| Navigation | Native fragments and keyboard-driven chapter focus | Screen reader and physical touch sessions |
| Responsiveness | Nine viewport sizes with measured overflow | Real-device browser and orientation testing |
| User experience | Direct path to stories or verified logistics | Task testing with readers |
| Microinteractions | Focus follows arrow, Home and End chapter selection | Pointer and touch feedback review |
| Animation | Short opening reveal and preserved reduced-motion paths | Frame pacing and lifecycle profiling |
| Cinematic transitions | Photo plate reveal and recorded chapter image change | Shared-element and route transitions are Phase 7C |
| Scroll-driven storytelling | Story sequence and existing GSAP parallax | Advanced choreography and pinning remain open |
| Immersive 3D | Terrain integration concept with accessible alternate entry | No functional 3D prototype in Phase 7B |
| Accessibility | Keyboard navigation, focus return, semantics, reduced-motion tests | Manual screen reader and contrast testing |
| Performance | Comparable script-size measurements and local geometry capture | Field LCP, INP, CLS and animation and memory budgets |

## Performance method

Count each unique script referenced by the served homepage HTML once and gzip scripts independently. The prior framework comparison was 202,319 to 242,222 bytes. This comparison cannot attribute all delta to framework code because script and hydration boundaries changed. The local Chromium capture records early paint candidates, layout shifts and resource counts. It uses loopback and reduced motion, so these samples are diagnostic and are not field Core Web Vitals. Interaction latency, JS execution breakdown, memory, and animation frame stability require controlled profiling. Use paired device traces for the next phase. Keep the current homepage gzip footprint as a ceiling until a justified exception, with future terrain loaded on explicit entry.

## Recorded verification

- ESLint, TypeScript, npm test, audited production build, both npm audit scopes and all 15 Playwright tests passed. The fifteenth test verifies mobile treasure focus and the Ladakh plate anchor.
- Chromium measured eight routes at nine widths in each capture, 72 combinations before and 72 after. Every captured route returned 200 and no document overflow was measured. The 48 prerender manifest keys exactly match the migrated baseline. The earlier framework reported 49 generated pages using a different counter.
- At 390 px, Ladakh's heading, plate and caption each start at 21.4375 px. The first plate is 347.125 × 260.34375 px. At 1440 px, the first plate remains 544.969 × 408.719 px at x=119.188 px. The vertical position changes with the new cover and chapter index.
- The homepage now references 14 scripts totalling 242,701 independently gzipped bytes, 479 bytes above the migrated framework checkpoint. The pre-migration reference remains 202,319 bytes. One local desktop homepage sample moved from an early LCP candidate of 44 ms and CLS of .00027 to 132 ms and .08738. At 390 px, it moved from 152 ms / .00145 to 156 ms / .00056. These are single cold-context samples, not a claim of improved real-user performance. Investigate desktop shifts before scaling the design.
- Baseline and prototype PNGs, geometry JSON and WebM recordings are under playwright/.artifacts/7b-before and playwright/.artifacts/7b-after. Recordings cover homepage arrival, choosing Culture, opening Ladakh, advancing its gallery, and closing with Escape.
- GSAP lifecycle behavior was exercised through browser navigation and existing Lenis initialization and reduced-motion checks. Trigger counts, hardware frame pacing, screen reader behavior, and deployment image optimization remain unmeasured.
- Security remains gated on the pending upstream Next.js advisories. Phase 7C and Phase 8 remain future scope.

# Phase 8B · Cinematic experiences

## Repository and protected design

Work started on `main` at `428b451d316a4d07c34f98cec949a94a4f50ec21`, the Phase 7C.2P recovery checkpoint. The verified Git bundle, worktree and index diffs, and 16 hash-checked working-file copies are in `.cache/phase8b/backup/`. The unrelated configuration and diagnostic files remain in place. Phase 8A source and captures were preserved.

All four prototypes are served by a separate loopback lab. The production source, dependency manifest, image registry, publication policies, 2D SVG map and navigation are unchanged. Twelve before-and-after PNGs at 1440 × 900 and 390 × 844 matched exactly, including Places, Culture and Nature in Five Treasures. The comparison also covers the homepage, Living Atlas arrival and Explore. The before-and-after recordings exercise the original Five Treasures transitions. [Pixel comparison](../../playwright/.artifacts/phase8b/protected-sections/comparison.json) · [Before captures and recordings](../../playwright/.artifacts/phase8b/protected-sections/before) · [After captures and recordings](../../playwright/.artifacts/phase8b/protected-sections/after)

## Creative experiments

| Experience | What changed from Phase 8A | Desktop and mobile review |
| --- | --- | --- |
| **Beyond the Frame** | Pangong, Nubra and Thiksey occupy independently positioned planes. Scroll moves and yaws one perspective camera through views of shoreline, valley floor and built ridge. Switzer and the editorial index remain readable. These are three separate photographs with source credit and place captions. | Desktop gives the title a forest-green margin and arranges the three planes at different distances. The mobile canvas follows the title and uses a shorter, closer camera path with its own crop and plate layout. |
| **Cinematic Passage** | Two WebGL image planes hinge through perspective with an edge highlight. Each passage can run in reverse, and a new choice can carry the visible in-flight composite directly into the next cut. The CSS alternative uses the same editorial transition and selection controls. The incoming Switzer headline and source credit follow the committed choice. | The stage uses a wider landscape aperture on desktop and a taller crop on phones. Arrow, Home and End navigation, focus feedback and named touch buttons share the same selection state. |
| **Discover India** | Explore’s empty masthead becomes a dimensional photographic stack. Explicit choices, focus and fine-pointer hover bring a published location forward. Search, regional and treasure filters, month and ordering update the list immediately. FLIP animation follows the committed layout. | The editorial headline and search vocabulary follow production Explore. The preview stack sits alongside the headline on desktop and between the introduction and filter toolbar on mobile. Shareable query parameters and browser history retain filter selection. |
| **The Living Narrative** | Three chapters follow the visual line of water from the Pangong shore to Nohkalikai’s drop and Kuttanad’s canal. Photo insets introduce a second scale, while chapter-specific camera positions and type movement change the relationship between the photographs. | Desktop uses alternating large and inset plates. Mobile keeps the reading order, places the smaller photograph below the related primary plate, and uses shorter motion distances. Native chapter links remain available. |

This lab demonstrates stronger spatial separation and a reversible passage effect. The frame composition is a gallery of three documentary photographs. The experience depicts editorial relationships between places and viewpoints while preserving the source photographs.

## Architecture and lifecycle

- The local Node server accepts an allowlist of four routes and explicit generated assets. It binds to IPv4 loopback, sets `noindex`, and only forwards published destination IDs to a configured loopback production preview.
- `prepare.ts` consumes the existing published dataset and image registry. The seven local WebP derivatives retain aspect ratios and source and license information. The HTML keeps selectable Switzer text, named landmarks and real links. The Unbounded wordmark uses the existing local font.
- The controller mounts route-scoped effects after entry, releases them on page hide, and remounts on Back or Forward where the browser restored the document. Native scroll drives one queued update when a camera scene intersects. State changes and network requests stay separate from animation completion.
- The passage lazily imports a native WebGL renderer on explicit opt-in. It uses two perspective plates and an optional GPU copy of the in-flight framebuffer instead of CPU readback. Images decode before committing selection, the newest request wins, and rejected requests retain the last readable photograph. The renderer bounds DPR, canvas pixel area, source texture size and texture cache. Visibility changes or leaving the passage stop frame requests. Disabling WebGL and page exit delete the textures, vertex buffer and program. Context loss keeps the chosen photograph and returns control to CSS.
- No packages, lockfile changes, global scroll effects or production routes were introduced. Existing Sharp creates responsive files locally. Native WebGL gives this lab the precise framebuffer handoff and geometry it needs. CSS 3D serves the camera, typography and fallback, and Web Animations serves local transitions. Three.js is a candidate for larger photographic scenes with reusable lighting or camera paths. Revisit React Three Fiber for React-owned scene assembly and Drei for a demonstrated helper. GSAP, ScrollTrigger and Lenis remain available in the production architecture.

## Validation and security

TypeScript, ESLint, the automated project suite, the audited production build and all 30 production Playwright tests passed. The production build generated 49/49 static pages. Audits confirmed 108 cleared photographs, 173 verified facts and three published destinations with zero errors. Draft visibility regressions passed, and 33 drafts remain restricted. The lab returned 404 for a draft destination and a loopback redirect for a published destination.

Both npm audit scopes returned zero known findings for the current tree. Production deployment still requires separate Next.js security clearance under Phase 6.5. The lab and the existing production preview are loopback-only. Switzer provisioning still requires the publisher-provided local binary. [Next.js support policy](https://nextjs.org/support-policy)

## Lab performance and resource checks

Phase 8A and Beyond the Frame use medians of three fresh browser contexts each. The other Phase 8B pages use two samples per viewport, with the midpoint reported. Both phases ran on the same loopback host with the same Chromium build. Desktop was 1440 × 900. Mobile used Pixel 7 emulation at 390 × 844, 4× CPU slowdown, 125 ms latency and 1.6 Mbps down / 0.75 Mbps up. The comparison changes both composition and photo assets. It measures the experience as a whole. Startup bytes are uncompressed resource body sizes observed in the sampling window.

| Experience | Desktop LCP | Mobile LCP | CLS, desktop / mobile | Startup JS, desktop / mobile | Mobile image transfer |
| --- | ---: | ---: | ---: | ---: | ---: |
| Phase 8A lab | 0.072 s | 3.288 s | 0.000989 / 0.000210 | 3.79 / 3.79 KiB | 290.90 KiB |
| Beyond the Frame | 0.072 s | 1.276 s | 0.001502 / 0.001491 | 4.80 / 4.80 KiB | 122.12 KiB |
| Cinematic Passage | 0.062 s | 0.694 s | 0.001570 / 0.001611 | 8.26 / 8.26 KiB | 39.96 KiB |
| Discover India | 0.116 s | 0.832 s | 0.001767 / 0.002104 | 7.28 / 7.28 KiB | 356.65 KiB |
| The Living Narrative | 0.064 s | 0.808 s | 0.000755 / 0.001448 | 4.80 / 4.80 KiB | 192.71 KiB |

The matched opening comparison moved from 3.288 s in Phase 8A to 1.276 s in Beyond the Frame. The opening now uses a 75.30 KiB Pangong WebP at the mobile profile width. The existing production homepage still has a previously measured 3.484 s throttled LCP. The lab adds no production bundle bytes. The optional native shader module is 8.15 KiB and loads only when explicitly requested.

Cinematic Passage render measurements sample three sequential selections using SwiftShader. Click-to-visible includes decode, upload and Playwright observation delay. Texture estimates cover cached RGBA levels, with the canvas and driver storage additional. Long tasks include the complete session up to the final selection. Interval counts are browser-frame timing indicators.

| Profile | First cold click to canvas | Cached click to canvas | Cached texture estimate | Intervals >34 ms | Largest observed long task | Texture count after disabling |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| desktop | 88 ms | 5 ms | 7.06 MiB | 1 / 246 | 0 ms | 0 |
| mobile | 835 ms | 10 ms | 0.55 MiB | 1 / 204 | 73 ms | 0 |

The viewport sweep passed all 36 route-and-viewport combinations with zero horizontal overflow and no console or request errors. Replay tests covered instant URL filters, sorting, empty and reset states, keyboard passage reversal, touch, slow-image supersession, reduced motion, no-script content and WebGL disabled. An interrupted WebGL frame passed the visible-photo pixel check. Context-loss simulation released the texture cache and restored CSS selection. The sustained desktop run completed 120 cuts over 106.6 seconds across all three textures. After warm-up the estimated cache held 11.76 MiB and stayed level. Three subsequent back-navigation cycles restored usable DOM controls with the canvas hidden. Real-device GPU frame pacing, thermal behaviour and longer human reading sessions remain unverified.

[Startup samples](../../playwright/.artifacts/phase8b/performance/startup.json) · [Rendering samples](../../playwright/.artifacts/phase8b/performance/rendering.json) · [Viewport results](../../playwright/.artifacts/phase8b/performance/viewports.json) · [Interaction and stability results](../../playwright/.artifacts/phase8b/performance/interactions.json)

## Local launch and visual evidence

Run from `C:\dev\DZONGA` using the existing dependencies and local Switzer file.

```powershell
npx --no-install tsx .cache/phase8b/prepare.ts
node .cache/phase8b/server.cjs
```

Open [the four-experience lab](http://127.0.0.1:3089/). Use the top navigation or the next-experience link at the foot of each experience. Scroll the frame and narrative, choose a landscape before and after enabling WebGL in Passage, and use touch or focus on Discover to bring a photograph forward. Discovery cards link to the published destination in an existing production preview at `127.0.0.1:3070`. Set `DZONGA_PRODUCTION_PREVIEW` before starting the lab to use another loopback preview port. Ctrl+C stops the manual lab.

To reproduce the browser recordings and matched Phase 8A/8B profiles, stop the manual lab and run `powershell -NoProfile -File .cache/phase8b/run.ps1 all`. The Phase 8A server takes its configuration from the preserved Phase 8A lab.

| Review | Evidence |
| --- | --- |
| Beyond the Frame | [Desktop](../../playwright/.artifacts/phase8b/01-beyond-the-frame/desktop-opening.png) · [Mobile](../../playwright/.artifacts/phase8b/01-beyond-the-frame/mobile-opening.png) · [Camera advance](../../playwright/.artifacts/phase8b/01-beyond-the-frame/desktop-camera.png) |
| Cinematic Passage | [Desktop hinge](../../playwright/.artifacts/phase8b/02-cinematic-passage/desktop-hinge.png) · [Mobile hinge](../../playwright/.artifacts/phase8b/02-cinematic-passage/mobile-hinge.png) · [Interrupted cut](../../playwright/.artifacts/phase8b/02-cinematic-passage/desktop-interrupted.png) |
| Discover India | [Desktop](../../playwright/.artifacts/phase8b/03-discover-india/desktop-masthead.png) · [Mobile](../../playwright/.artifacts/phase8b/03-discover-india/mobile-masthead.png) · [Filtered mobile](../../playwright/.artifacts/phase8b/03-discover-india/mobile-filtered.png) |
| The Living Narrative | [Shore](../../playwright/.artifacts/phase8b/04-living-narrative/desktop-shore.png) · [Drop](../../playwright/.artifacts/phase8b/04-living-narrative/mobile-drop.png) · [Current](../../playwright/.artifacts/phase8b/04-living-narrative/desktop-current.png) |
| Full recordings | [Desktop](../../playwright/.artifacts/phase8b/desktop/complete-interactions.webm) · [Mobile](../../playwright/.artifacts/phase8b/mobile/complete-interactions.webm) |
| Alternatives | [Reduced motion](../../playwright/.artifacts/phase8b/accessibility/reduced-motion.webm) · [WebGL disabled](../../playwright/.artifacts/phase8b/accessibility/webgl-disabled.webm) · [Context loss](../../playwright/.artifacts/phase8b/accessibility/context-loss.webm) |

## Review decisions and next phase

The owner should assess the camera pacing, the photographic hinge, Discover’s preview and the narrative’s editorial clarity. All 24 quality targets still require individual approval. Physical iOS and Android hardware, Safari, VoiceOver, TalkBack and deployment security remain open. Chromium’s software-rendered benchmarks do not establish physical GPU or field performance.

Phase 8C should refine semantic Switzer choreography and the connection between scene boundaries. Use the narrative for the first editorial motion study and keep the CSS passage as the default while testing a bounded image warm-up for WebGL on real phones. Keep the shader opt-in through that review. Under the approved sequence, homepage integration comes first with Five Treasures protected, followed by Explore, Living Atlas, States and destinations. The local Phase 8B lab and its evidence remain available for review. Phase 8C and production integration have not started.

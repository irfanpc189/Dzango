# Phase 8A · Cinematic 3D architecture

The lab starts from recovery checkpoint `428b451`. The approved homepage and Living Atlas production routes, interactive 2D SVG map, image registry, attribution and publication rules remain in place. The experiments use local, cleared photographs and semantic Switzer text. They are development previews awaiting creative review.

## Current limits and experiments

The production atlas uses scroll-linked planes and a short aperture cut. Those effects retain orientation but have limited changes in viewpoint or interplay between text and image. The existing homepage's throttled-mobile LCP was 3.484 s against a 2.5 s target.

| Experiment | Working behavior | Creative findings |
| --- | --- | --- |
| Enter the Landscape | Native scroll drives a perspective camera stack over a bounded sticky chapter. The Nubra photograph, contrast plane and semantic headline occupy separate Z positions. The image approaches while the title moves out of the reading zone. A chapter link leads to the field note. | Viewpoint and title scale can signal a change of observation distance. A single documentary photograph remains intact as one plane. Segmented scenery and camera occlusion are future studies. |
| Worlds in Motion | Three cleared photographs load on demand. The default CSS transition uses a directional perspective rotation and aperture. Explicit shader mode compares a GLSL displacement cut on the same plates. New selections cancel an active cut and decode before revealing the next plate. | The CSS edit preserves photo geometry and reads clearly. The shader better connects moving edges, with visible warping risk on narrow details. A rapid second choice restarts from the selected plate instead of blending from the exact in-flight frame. |
| The Spatial Editorial | Nohkalikai and Alleppey contrast a vertical drop with a horizontal shore. Asymmetric editorial spreads retain real headings, source captions and body text. Scroll advances the photo depth in perspective; narrow screens stack the reading order. | Stable text gives moving photography a reference point. The comparison works as a short editorial sequence. Mobile art direction and a more distinct second camera beat deserve refinement. |

## Technology and dependency decision

| Option | Assessment |
| --- | --- |
| CSS 3D | Preferred for DOM typography, aperture and photo planes. No additional production JS or texture upload. Test layer count, clipping, focus and Safari before expanding the effect. |
| Direct WebGL and GLSL | Selected for one optional two-texture cut. Explicit control over UVs, render timing and disposal. A larger scene would make capability checks, shader coordination and debugging costly. |
| Direct Three.js | Candidate for a future photographic environment with several cards, a camera, render targets and shared materials. Fits the Next.js client boundary and offers explicit ownership. Geometry, material and texture disposal still require lifecycle code. No framework bundle was measured because no package was installed. [Three.js disposal](https://threejs.org/manual/pages/how-to-dispose-of-objects.html) |
| React Three Fiber | Candidate if several React-owned compositions need shared scene components and demand rendering. Its React renderer adds integration and scheduling decisions. Compare cold async bytes, frame pacing, React/Next peer compatibility and disposal on one identical scene before adopting. [R3F introduction](https://r3f.docs.pmnd.rs/getting-started/introduction) · [R3F performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance) |
| Drei | Consider a specific helper only if a later camera or loader genuinely benefits. It adds an additional dependency surface. |
| GSAP and ScrollTrigger | Existing tools for future bounded timelines in production. The lab uses native scroll, requestAnimationFrame and Web Animations to isolate rendering cost from the framework. |
| Lenis, React and Next.js | Keep current production ownership of scroll and motion preferences. A future dynamic client mount can consume progress from that owner. Keep editorial metadata, text and credit in server-rendered HTML. |

No packages were installed and the production startup bundle is unchanged. Texture and tooling estimates here concern the isolated native implementation. Verify versions, peers, licenses and advisories at any future installation decision.

## Local launch and evidence

From the repository root, run `node .cache/phase8a/server.cjs` and open [the loopback lab](http://127.0.0.1:3088/). Use **Landscape** and scroll to advance the camera. Use **Worlds** to compare CSS with **Enable shader comparison**, then select the three places by keyboard or touch. Use **Editorial** and scroll through the two observations. Press Ctrl+C in the lab terminal to stop it.

Run `powershell -NoProfile -File .cache/phase8a/qa.ps1` with the manual lab server stopped. It records desktop, mobile, reduced-motion and WebGL-disabled sessions.

- [Landscape captures](../../playwright/.artifacts/phase8a/enter-the-landscape) · [Worlds captures](../../playwright/.artifacts/phase8a/worlds-in-motion) · [Spatial Editorial captures](../../playwright/.artifacts/phase8a/spatial-editorial)
- [Desktop recording](../../playwright/.artifacts/phase8a/comparison/desktop-experiments.webm) · [Mobile recording](../../playwright/.artifacts/phase8a/comparison/mobile-experiments.webm) · [Reduced-motion recording](../../playwright/.artifacts/phase8a/comparison/reduced-experiments.webm) · [WebGL-disabled recording](../../playwright/.artifacts/phase8a/comparison/disabled-experiments.webm)
- [Approved Atlas desktop](../../playwright/.artifacts/phase8a/comparison/approved-atlas-desktop.png) · [Approved Atlas mobile](../../playwright/.artifacts/phase8a/comparison/approved-atlas-mobile.png)
- [Raw viewport and performance results](../../playwright/.artifacts/phase8a/performance/results.json)

## Accessibility, lifecycle and review boundaries

The HTML carries headlines, photos, alt text and licenses. CSS and WebGL share the same native selection buttons. Reduced motion uses direct image selection and resolves an in-flight cut; WebGL disabled uses CSS; a context-loss event releases the active renderer and falls back to CSS. The canvas renders only during the requested cut, with a capped DPR and downsized textures. Visibility loss, scrolling the cut offscreen and page exit cancel queued frames. Disabling the shader or leaving deletes textures, the program and the vertex buffer. This bounds allocations per effect. Three reload and activation cycles check the lazy path and visible scene teardown, while long-session and real GPU memory remain unmeasured.

All nine approved viewport sizes passed the lab sweep. Production Chromium regression passed 30/30 tests. The audits confirmed 108 cleared photos, 173 facts and three published destinations with zero errors. The existing 33 drafts and visibility controls remain in place. Physical phones, Safari, real GPU thermals and assistive-technology review are pending. The prototypes establish feasibility evidence only; all 24 creative quality targets remain in force.

## Proposed Phase 8B scope

On owner approval, prototype one photograph-to-photograph spatial edit with responsive image delivery and independently authored camera framing. Compare CSS, the native two-texture shader and direct Three.js on the same storyboard. Evaluate R3F only if the same scene demonstrates a need for React-owned composition. Define caps for startup bytes, upload time and frame pacing on real phones before proposing a production entry. Preserve the 2D map and its HTML index.


## Measured final run

Single loopback Chromium run per mode. Desktop used 1440 × 900. Mobile used Pixel 7 emulation at 390 × 844, 4× CPU slowdown, 125 ms latency and 1.6/0.75 Mbps bandwidth. WebGL used Chromium's software renderer. Frame intervals include browser capture and interaction overhead.

| Lab sample | Desktop | Throttled mobile |
| --- | ---: | ---: |
| LCP | 172 ms | 3,256 ms |
| CLS | 0.000989 | 0.000210 |
| Two uploaded RGBA textures | 11.35 MiB | 5.04 MiB |
| Sampled frame intervals above 34 ms | 3 of 65 | 1 of 90 |
| Long tasks observed | 54 ms | 177 ms |

Startup controller was 3,883 B uncompressed. The optional shader module was 3,839 B and transferred on explicit activation. Original JPEG transfers were 297,878 B for Nubra, 1,042,808 B for Nohkalikai and 469,777 B for Alleppey. The texture estimate excludes the canvas framebuffer, decode surfaces and driver overhead. This sample establishes neither real-device frame rates nor field Core Web Vitals. The lab's mobile image transfer and interaction stall warrant responsive derivatives and a separate upload-timing benchmark before any production proposal.

The desktop test simulated WebGL context loss and validated CSS fallback. Three subsequent reload cycles verified that the shader stayed unloaded until requested and that stopping the renderer hid the canvas. Reduced-motion and WebGL-disabled samples allocated no shader textures. [Raw results](../../playwright/.artifacts/phase8a/performance/results.json)

## Phase 8B follow-up

Phase 8B kept the isolated lab model and tested a perspective camera through three authentic planes, a two-plane WebGL hinge with a capturable in-flight frame, a stateful Explore preview and a connected editorial narrative. The implementation uses matching CSS and WebGL passages, caps the native texture cache and preserves named HTML controls. Responsive WebP derivatives keep their original licensing. Direct Three.js and React Three Fiber remain candidates for larger reviewed scenes. [Implementation and benchmarks](../reviews/PHASE_8B_CINEMATIC_REVIEW.md)

## Phase 8C follow-up

Cold passage motion uses CSS once the photo decodes. The explicitly enabled renderer warms a bounded set of textures after opt-in and handles the next prepared selections. The outgoing photograph now fills the background of the hinge, and its caption, description and credit remain committed until the incoming image has settled. Native route transitions form a separate progressive enhancement. [Phase 8C implementation and measurements](../reviews/PHASE_8C_CINEMATIC_NAVIGATION_REVIEW.md)

## Phase 8D.1 production integration

The production homepage uses document photography, CSS perspective and scoped GSAP transforms. The Pangong photograph arrives as an optimized responsive image in the HTML. Camera work and masks begin after the document renders, and reduced motion uses the same static composition. Leaving the homepage, changing the relevant breakpoint or opting out reverts the effect through its GSAP context. The lab renderer remains opt-in within the local lab. Require physical-device upload, thermal, context-loss and memory evidence before evaluating a production shader. The Living Atlas keeps its SVG geography. [Phase 8D.1 production review](../reviews/PHASE_8D_1_HOMEPAGE_REVIEW.md)

## Phase 8D.2 production Explore

Explore uses responsive HTML photographs in a CSS perspective frame, a cancellable directional WAAPI aperture and an approved App Router View Transition when the selected photo matches the destination hero. JavaScript is only needed to change the preview or filter the archive. The initial photo, link and credit have a static HTML representation. CSS and native scroll share the existing site coordinator. WebGL and 3D terrain stay outside the production route. [Explore production review](../reviews/PHASE_8D_2_EXPLORE_REVIEW.md)

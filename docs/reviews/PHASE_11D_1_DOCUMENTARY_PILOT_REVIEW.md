# Phase 11D.1 documentary pilot review

Two documentary records are published in the local production catalogue. Three editorial placements use the existing screening dialog. The owner verified all eight candidate-specific playback checks on the two exact uploads in DZÖNGA: playback with sound, seeking, usable English captions or translation, and immediate audio stop on close. These are manual results from the owner's browser. Caption delivery mechanism and universal device compatibility were not established. The isolated Chrome media clock issue from earlier work remains unresolved.

| Local placement | Editorial treatment and release |
| --- | --- |
| [Lakshadweep](http://127.0.0.1:3364/states/lakshadweep#documentary-choora-ncf) | *Choora* follows the tuna fishery chapter's sourced text and Kavaratti plate. The attributed Agatti jetty photograph connects the regional overview to the fishers featured in the film. |
| [Agatti](http://127.0.0.1:3364/destinations/agatti-island#documentary-choora-ncf) | *Choora* follows field encounters, which already describe the tuna boats returning to the jetty. The desktop composition puts the invitation first and the wider Agatti frame alongside it. Mobile follows the existing picture-first reading order. |
| [Kerala](http://127.0.0.1:3364/states/kerala#documentary-sewn-boats-kerala) | *The Sewn Boats of Kerala* follows the coastal livelihoods chapter. Its screening plate echoes the chapter's credited Kovalam photograph at a different scale. The film remains unassociated with Alleppey, and the Kovalam cover caption identifies it as a separate editorial photograph. |

The same film ID and independently attributed still serve both Choora placements. The regional chapter count and existing claim text, sources and photos are preserved. A shallow photographic aperture opens as the reader approaches and reverses with scroll. GSAP ScrollTrigger follows the existing Lenis integration, with no pinning or extra scroll distance. It affects the plate only, reverts on route changes and opt-out, and leaves the photograph visible without JavaScript. The player, its control layout, provider URL validation and cleanup remain in place.

The aperture uses a shift in photographic framing inspired by Obys' documented approach to proportion. The image-led invitation takes a cue from the design-gallery record of the owner-specified Vita Travel site. The live Vita page was inaccessible. [Obys FORMAT interview](https://www.commarts.com/webpicks/format) · [Vita Travel gallery reference](https://asi.co.jp/gallery/sites/?slug=vita-travel)

## Publication and rights

- **Choora**, 16:42, official Oceans NCF upload `9zp16uMcqfU`. Directed and filmed by Anand Rama Krishnan, produced with Nature Conservation Foundation. Malayalam and Jasari with owner-verified English translation. The Agatti shore cover is by Mdraghunath, CC BY-SA 4.0. [Official upload](https://www.youtube.com/watch?v=9zp16uMcqfU) · [Production credits](https://www.alteff.in/films/choora) · [Cover](https://commons.wikimedia.org/wiki/File:Agatti_Island_Lakshadweep.jpg)
- **The Sewn Boats of Kerala**, 26:00, official CEAlexandrie upload `xtpZPvpRMr4`. Directed by Raymond Collet, written by Patrice Pomey, narrated and translated by Colin Clement. © 2012 CNRS / Centre d’Études Alexandrines. English narration and owner-verified usable captions. The Kovalam photograph is by Ishtihaar, CC BY-SA 4.0. [Official upload](https://www.youtube.com/watch?v=xtpZPvpRMr4) · [Production credits](https://1001images.com/catalogue_des_films/pages/afriqueinde/AI06b_bateaux_cousus_EN.html) · [Cover](https://commons.wikimedia.org/wiki/File:Fishermen_repairing_their_fishing_net.jpg)

Both uploads are eligible for the official provider embed according to public metadata and the owner’s candidate-specific playback checks. The user-activated privacy-enhanced player can still contact YouTube. The source links remain available without JavaScript and alongside the open dialog. No third-party media, soundtrack or frames were acquired or rehosted. Production-origin availability and applicable consent settings remain release checks. [YouTube embed guidance](https://support.google.com/youtube/answer/171780) · [Rights policy](../operations/DOCUMENTARY_RIGHTS_POLICY.md)

Local documentary coverage is two regions and one destination. Thirty leads remain deferred and four rejected. The Hampi credit and cut check, Sankirtana viewing, and Ladakh chanting translation check remain outside this pilot. No archive or nationwide rollout was begun.

## Local evidence

Evidence is stored in `.cache/phase11d1/` and excluded from Git. The before/after context captures use the same viewport and editorial landmark. The three placement captures show the full film module. Recordings exercise a mocked provider in the approved dialog. They do not show documentary footage or establish live playback.

| Placement | Desktop | Mobile |
| --- | --- | --- |
| Lakshadweep | [Screening](../../.cache/phase11d1/final-lakshadweep-film-1440.png) | [Screening](../../.cache/phase11d1/final-lakshadweep-film-390.png) |
| Agatti | [Screening](../../.cache/phase11d1/final-agatti-film-1440.png) | [Screening](../../.cache/phase11d1/final-agatti-film-390.png) |
| Kerala | [Screening](../../.cache/phase11d1/final-kerala-film-1440.png) | [Screening](../../.cache/phase11d1/final-kerala-film-390.png) |

[Desktop opening and closing](../../.cache/phase11d1/pilot-screening-1440.webm) · [Mobile opening and closing](../../.cache/phase11d1/pilot-screening-390.webm)

The 12 scoped axe checks found zero WCAG A/AA violations in the chapter and open modal states at desktop and mobile widths. The browser verified reversibility, reduced motion, keyboard dismissal and focus restoration, route cleanup, no-JavaScript source access and the nine responsive sizes. The mock iframe became interactive 158–409 ms after triggering across the six visual checks. Live startup time and manual screen-reader testing were not measured. [Accessibility and mock timing](../../.cache/phase11d1/accessibility.json)

## Regression results

TypeScript, ESLint, unit tests, the film/image/fact/publication audits and Credits dry-run passed. Both production distributions generated 82/82 static routes. The catalogue retains 36 published destinations, 36 regional monographs, 404 editorial chapters, 936 facts, 530 cleared photographs and 76 sitemap URLs. The default review route returns 404.

The final production run passed 121 tests, comprising the 114 existing checks and seven new pilot checks. Four opt-in mock tests were skipped on ordinary production and passed on the separate review listener. The existing Kerala and island photo assertions still require the original chapter photo counts, with documentary covers tested separately. The standalone Node SSR test shim skips the film stylesheet import because the browser, not the standalone markup renderer, checks those styles. [Production regression](../../.cache/phase11d1/final-e2e.log) · [Opt-in mock regression](../../.cache/phase11d1/final-mock.log)

## Throttled mobile performance

Three fresh browser contexts per route and build, using Pixel 7 emulation at 390 × 844, 4× CPU slowdown, 150 ms latency and a 1.6 Mbps downlink. Browser cache was disabled. Home measures the resting hero after the one-time opening, with the opening covered separately in regression. These are lab observations on loopback. No provider requests were recorded before Play in any of the samples.

| Route | Baseline median LCP | Pilot median LCP | Maximum CLS, before → after |
| --- | ---: | ---: | ---: |
| Home | 1.824 s | 1.908 s | 0.000176 → 0.000176 |
| Lakshadweep | 1.192 s | 1.192 s | 0.000254 → 0.000254 |
| Agatti | 1.204 s | 1.344 s | 0.000006 → 0.000006 |
| Kerala | 1.120 s | 1.176 s | 0.013628 → 0.013628 |

All medians remained below 2.5 seconds. Agatti showed the largest observed increase, 140 ms. With three runs per build, the result does not isolate a causal change. No sample exceeded the 0.1 CLS ceiling. [Baseline samples](../../.cache/phase11d1/before-perf.json) · [Final samples](../../.cache/phase11d1/final-perf.json)

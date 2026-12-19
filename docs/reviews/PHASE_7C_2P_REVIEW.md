# Phase 7C.2P · The Living Atlas

The owner approved The Living Atlas as the primary direction on December 11, 2026. This review covers the isolated prototype at `/living-atlas` on `main`, based on `c555101`. The homepage’s regional atlas links to the prototype. The route is set to `noindex` and is absent from the sitemap.

## Creative implementation

- **Arrival.** A full-bleed Pangong Tso photograph carries an ivory Switzer title and a forest-green locator. The shoreline and map move at different rates during the exit on supported desktop browsers. The cover, attribution and three entry points are present on the first render.
- **Field index.** The same three points carry into a paper-and-sand composition. A text index leads to the same records as the map. The map is sticky within the field section on tall desktop viewports. On phones, the index, record, caption and story follow the reading order in a single column.
- **One place, two observations.** Places and Nature keep the same regional locator while switching evidence. Thiksey and Nubra represent Ladakh; the Nongriat root bridge and Nohkalikai Falls represent Cherrapunji; houseboats and Kuttanad represent Alleppey. The aperture cut borrows the horizon framing from Direction A. The large heading, offset image and two-column annotation borrow the reading rhythm from Direction C. One continuation per record leads to the existing published destination.
- **Geography and credit.** The SVG uses Natural Earth 1:110m v5.1.2 public-domain coastline geometry in the approved storyboard’s WGS84 plate carrée crop. Pins are representative locations near Leh, Sohra and Alappuzha. Their captions explain that the photographs can show nearby sites. The map depicts land and coast, and the plates use the existing registry’s descriptive alt text and individual source and license links. [Natural Earth geometry](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_110m_land.geojson) · [Terms of use](https://www.naturalearthdata.com/about/terms-of-use/)

## Behavior and scope

`app/living-atlas/records.ts` restricts the comparison to published destinations and cleared photographs. `page.tsx` renders both lenses and the text navigation on the server. The fragment is the place-and-lens state, so deep links, Back, reload and the return action restore the same record. With script enabled, a place choice focuses the field record, a lens choice focuses the active lens and a return focuses the selected index link. With script disabled, native fragments still expose both lenses and the return path.

`AtlasScene.tsx` enhances focus and opens the photograph over 520 ms after it decodes. Another choice, focus movement, history traversal, a preference change or route exit cancels or invalidates a pending cut. `atlas.css` supplies image geometry, the scroll-linked arrival, responsive composition and focus indicators. Reduced motion and `?motion=off` preserve the scene and select the record directly. The atlas uses the existing motion provider and adds no dependency, global scroll handler, renderer or route transition.

The only homepage changes are the prototype entry link and spacing between the two atlas links. Gallery and Five Treasures source, existing destination routes, draft controls, photography files, the registry and the 173 fact records were preserved. New screenshots and profiling output live under ignored `playwright/.artifacts/phase7c2p/`. The starting diff and copies of overlapping files are under `.cache/phase7c2p-backup/`.

## Browser verification

Playwright exercised map and list selection, all six atlas plates and their individual credit and license links, keyboard focus rings and restoration, Back, reload, continuation to a published story, touch, JavaScript disabled and reduced motion. It also verified that changed motion preferences cancel a cut while a photograph request is pending, and that leaving the route removes the scene. The viewport sweep checked horizontal overflow, map and gutter geometry, minimum 44 px map targets, heading fit and photograph loading. It covered 1920 × 1080, 1440 × 900, 1280 × 800, 1024 × 768, 768 × 1024, 430 × 932, 390 × 844, 360 × 800 and 320 × 640.

- All 30 tests passed, including 24 existing regressions and six atlas tests. The atlas sweeps recorded zero horizontal overflow, console errors or network failures. The image frame retained the same dimensions between lenses in the touch test.
- Pixel samples beneath rendered hero glyphs showed that some mobile body and CTA text initially fell below a 4.5:1 ratio. I strengthened the photographic overlay behind the copy. At 390 px the lowest sampled body-text ratio rose from 3.09:1 to 6.07:1, and the CTA rose from 3.49:1 to 6.53:1. The final desktop, 390 px and 320 px samples cleared their large- and small-text thresholds. [Before](../../playwright/.artifacts/phase7c2p/contrast-before.json) · [After](../../playwright/.artifacts/phase7c2p/contrast.json)
- TypeScript, ESLint and `npm test` passed. The release-mode build `3b8ueKNU369-eLuv6fPs2` generated 49/49 static pages. The audits found 108 cleared photographs, 173 verified facts and three published destinations with zero errors. The browser and automated regressions exercised existing draft visibility controls.

| Evidence | Desktop 1440 × 900 | Mobile 390 × 844 |
| --- | --- | --- |
| Arrival | [Cover and locator](../../playwright/.artifacts/phase7c2p/desktop-arrival.png) | [Cover and locator](../../playwright/.artifacts/phase7c2p/mobile-arrival.png) |
| Scroll | [Arrival exit](../../playwright/.artifacts/phase7c2p/desktop-handoff.png) | [Native scroll](../../playwright/.artifacts/phase7c2p/mobile-handoff.png) |
| Field record | [Places · Nongriat](../../playwright/.artifacts/phase7c2p/desktop-record.png) | [Places · Nongriat](../../playwright/.artifacts/phase7c2p/mobile-record.png) |
| Lens comparison | [Nature · Nohkalikai](../../playwright/.artifacts/phase7c2p/desktop-nature.png) | [Nature · Nohkalikai](../../playwright/.artifacts/phase7c2p/mobile-nature.png) |
| Return | [Selected map](../../playwright/.artifacts/phase7c2p/desktop-map-return.png) | [Selected map](../../playwright/.artifacts/phase7c2p/mobile-map-return.png) |

[Reduced-motion field record](../../playwright/.artifacts/phase7c2p/reduced-mobile-nature.png) · [Playwright suite report](../../playwright/.artifacts/report/index.html) · [Atlas interaction specs](../../playwright/phase7c2p-atlas.spec.ts)

## Performance

The comparison uses medians of three fresh Chromium contexts per route and profile, with warmed optimizer variants on the same loopback host. Desktop used 1440 × 900. Mobile used 390 × 844, DPR 2.625, 4× CPU slowdown, 125 ms added network latency, and 1.6 Mbps down / 0.75 Mbps up. Startup JavaScript sums the gzip sizes of distinct script responses observed on the initial page load.

| Page | Desktop LCP | Throttled mobile LCP | Desktop CLS | Mobile CLS | Startup JS, desktop / mobile |
| --- | ---: | ---: | ---: | ---: | ---: |
| Before · homepage | 0.200 s | 3.500 s | 0.000089 | 0.000215 | 207.18 / 203.41 KiB |
| After · homepage | 0.160 s | 3.484 s | 0.000075 | 0.000215 | 208.06 / 203.97 KiB |
| Prototype · Living Atlas | 0.120 s | 0.944 s | 0.000122 | 0.000519 | 210.49 / 204.81 KiB |

The atlas added 3.31 KiB desktop and 1.40 KiB mobile against the baseline homepage, inside the 10 KiB gate. On the atlas, Chromium reported the map image as the LCP element. The Pangong cover finished decoding at a 2.135 s median on throttled mobile, with a single 1080 px optimized response of 71,713 B. Profiling caught a duplicate 1200 px mobile request in the first pass, which was eliminated by aligning the handheld source and fallback. The existing slow-mobile homepage still exceeds the longer-term 2.5 s LCP target. [Baseline samples](../../playwright/.artifacts/phase7c2p/baseline-profile.json) · [Final samples](../../playwright/.artifacts/phase7c2p/profile-profile.json)

## Review boundaries

- Review the experience on real iOS and Android devices and with VoiceOver and TalkBack before expanding the prototype. This review uses Playwright Chromium, including touch emulation. Browsers without CSS scroll timelines receive the same static composition and navigation. Long-session memory and thermal performance remain unmeasured.
- The map is a three-place editorial index. The owner approved keeping this interactive 2D map. Future cinematic camera movement belongs in spatial experiences across the site. The currently approved crop derives from a generalized coastline.
- The review covers technical and visual behavior. The five creative pillars and all 24 individual 10/10 criteria remain the owner’s quality targets.
- The owner accepted the atlas as the creative foundation and approved a local recovery checkpoint. Phase 8A, Phase 7C.3 and public deployment remain on hold.

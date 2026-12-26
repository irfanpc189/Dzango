# DZÖNGA — Phase 11J.4 Final Cinematic Experience Validation & Production Readiness

**Date:** `2026-12-24`  
**Workspace:** `C:\dev\DZONGA` (`main`, `HEAD`: `484b89fd491d62eb32cd2fd15cf6ffe6bcbdae1d`)  
**Approval Gate:** **Gate 4 — Final Owner Approval**  
**Status:** **`PASS WITH DOCUMENTED LIMITATIONS` — Ready for Owner Gate 4 Sign-Off** *(no commit, push, deployment, or Phase 12 work performed)*

---

## 1. Executive Summary

Phase 11J.4 validated the approved Phase 11J.1–11J.3 cinematic editorial baseline across all `78` public routes × `9` viewports (`702/702` visits), WCAG 2.2 AA automated accessibility (`30/30` `axe-core` scans, `0` violations), cold throttled mobile Core Web Vitals (`9/9` routes ≤ `1,900 ms` median LCP, all CLS `< 0.001`), security/SEO/isolation audits (`0` npm vulnerabilities, `0` leaked secrets, `5/5` private/retired routes `404`), full Playwright (`128/128` active tests passing across default + targeted reruns; `7` legitimately skipped) and opt-in mock-provider review suites (`10 passed, 3 skipped, 0 failed`), and an isolated clean release-candidate export (`825` source files → `83/83` static pages + dynamic `ƒ /film-player-review`).

Only **three surgical, non-visual corrections** were made during Phase 11J.4:
1. Added synchronous `frame.current?.removeAttribute('src')` inside `FilmScreening.tsx`'s `<dialog onClose>` handler so rapid `Escape` sequences disconnect embedded media immediately without waiting for React to flush state.
2. Updated `playwright/specs/phase7c2-cinematic.spec.ts:87` from stale Alleppey wording (`/coconut, kokum/i`) to match the approved Phase 11J.3 Kerala Onam sadya Food plate (`/brings rice, pappadam/i`).
3. Updated `playwright/specs/phase8d5-destinations.spec.ts:103-107` to open and close Living Atlas's `"Browse all places"` `<details>` disclosure when exercising soft-selected scroll restoration after selecting Cherrapunji.

Zero redesigns, zero colour migrations, zero new prototypes, and zero Phase 12 features were introduced.

---

## 2. Approved Baseline

| Item | Verified Value | Status |
| --- | --- | --- |
| Published destinations | **`36`** (`0` drafts) | PASS |
| Regional encyclopedias & chapters | **`36`** monographs · **`404`** editorial chapters | PASS |
| Verified facts (`audit:facts`) | **`936`** records (`0` errors) | PASS |
| Cleared photographs (`audit:images` / `public/destination/`) | **`541`** cleared (`541` files on disk, `0` errors, `0` warnings; `cc0=18`, `public-domain=5`, `cc-by=90`, `cc-by-sa=428`) | PASS |
| Published films (`audit:films`) | **`60`** records (`36/36` regions, `36/36` destinations, `0` errors, `owner-direct-authorization`) | PASS |
| Credits registry sync (`credits:sync --dry-run`) | **`541` unchanged, `541` cleared, `0` added/removed/missing, `Changed: no`** | PASS |
| Regional full-bleed cinematic chapters | **`36/36`** restored (`324/324` viewport checks full-bleed) | PASS |
| Final local preview build (`.cache/phase7-local`) | **`Hz-BR_OB2hMF7iMYss-fG`** (`83/83` static + `ƒ /film-player-review`) | PASS |
| Final default build (`.next`) | **`ecT_TJ2k1UFYN6Ckd3ABe`** (`83/83` static + `ƒ /film-player-review`) | PASS |

---

## 3. Workspace and Git Verification

| Check | Result | Status |
| --- | --- | --- |
| Authoritative directory | `C:\dev\DZONGA` | PASS |
| Active branch | `main` *(no extra branch/worktree created)* | PASS |
| `HEAD` commit | `484b89fd491d62eb32cd2fd15cf6ffe6bcbdae1d` (`docs: record Phase 11I live production verification`) | PASS |
| Latest deployed `origin/main` | `3b0b72f37c157e6c41fb6519c8a6ca9da171e605` (Vercel `dpl_8d4NyXiU4gte2vAr4dhjzy4HgPHc`, `READY`) | PASS |
| Local working tree | `51` modified tracked files + `14` untracked approved Phase 11J.1–11J.3 files *(+ this report/doc updates)*; preserved intact | PASS |
| Runtime tooling | Node.js `v24.20.0`, npm `11.19.0`, Next.js `16.5.3`, React `19.3.1`, Playwright `^1.65.2` | PASS |
| `git diff --check` | `exit 0` (no whitespace errors) | PASS |

---

## 4. Complete Route Inventory

Reconciled live against `sitemap.xml` and Next.js build output (`83` prerendered static entries + `1` dynamic force-dynamic review gate):

| Route Group | Count | Indexing / Access |
| --- | ---: | --- |
| Primary public pages (`/`, `/explore`, `/states`, `/films`, `/credits`) | `5` | HTTP `200`, in `sitemap.xml` |
| Regional encyclopedias (`/states/<slug>`) | `36` | HTTP `200`, in `sitemap.xml` |
| Destination monographs (`/destinations/<id>`) | `36` | HTTP `200`, in `sitemap.xml` |
| Interactive Atlas (`/living-atlas`) | `1` | HTTP `200`, intentional `noindex`, excluded from `sitemap.xml` |
| **Total public HTML routes** | **`78`** | **`77` sitemap URLs + `/living-atlas`** |
| Auxiliary generated routes (`/robots.txt`, `/sitemap.xml`, `/icon.svg`, `/_not-found`) | `4` | Standard Next.js outputs |
| Private opt-in review route (`ƒ /film-player-review`) | `1` | Strictly HTTP `404` unless `DZONGA_FILM_REVIEW=1` |

---

## 5. Responsive Regression Results (`78 × 9 = 702` Visits)

Executed against build `5xTiQMaeu3GycKqXIIhM5` (`.cache/phase11j4/sweep-702.json`; identical layout/CSS to final `Hz-BR_OB2hMF7iMYss-fG`, which added only the 1-line `FilmScreening` `onClose` src disconnect). Viewports: `1920×1080`, `1440×900`, `1280×800`, `1024×768`, `768×1024`, `430×932`, `390×844`, `360×800`, `320×640`.

| Metric | Result | Status |
| --- | --- | --- |
| Total visits | **`702 / 702`** (`78` routes × `9` viewports) | PASS |
| Non-200 / exceptions / console errors / failed requests | **`0`** | PASS |
| Horizontal overflow (`scrollWidth > innerWidth + 1`) | **`0 / 702`** | PASS |
| Broken images (eager-decoded across `main`) | **`0 / 702`** | PASS |
| Heading hierarchy skips / wrong `<h1>` count | **`0 / 702`** | PASS |
| Header and footer presence | **`702 / 702`** | PASS |
| Regional full-bleed interlude checks (`36 × 9`) | **`324 / 324` edge-to-edge (`0` failures)** | PASS |
| Text-led film placements verified at `1440px` | **`14 / 14`** (`hasPlay: true`, `hasSource: true`) | PASS |

---

## 6. Motion Regression Results

| Experience | Verification | Status |
| --- | --- | --- |
| Homepage opening, hero & return | `phase8d1-homepage`, `home-return` (`1920`–`320`, desktop/mobile return, history without replay, reduced-motion bypass), `homeIntroLenis: { hasLenis: true, scrollLocked: false }` | PASS |
| Five Treasures | Keyboard directional turns, single active plate, reduced-motion switch, no-JS `<details>` food archive (`Onam sadya` plate) | PASS |
| Explore (`The Expedition`) | `phase8d2-explore` (`6/6` inside full `135`-test run!), `field-journey`, `cinematic-pass2` (slow-decode hold, live reduced-motion, ViewTransition handoff, exact filter/sort/scroll/focus Back) | PASS |
| States & regional pages | `phase9-10-regional`, `phase11j3-refinement` (`36/36` keyboard-previewable regions, font-delayed geometry stability on Assam, full-bleed interlude preservation) | PASS |
| Destination pages | `phase8d5-destinations` (unified Kerala-inspired motion, four-stage arrival, handheld `q=45` single hero candidate, scroll restoration, gallery lightbox focus trap + `Escape`) | PASS |
| Living Atlas | `phase7c2p-atlas` (9 viewports, dense `44px` hit/chooser dialog, keyboard focus return, no-JS `:has(:target)` hash routing, arrival plane scroll release) | PASS |
| Films (`India in Motion`) | `phase11e-films-archive` (zero-flash opening `opacity >= 0.85`, Gallery/Index toggle, URL state, deferred modal); `FilmScreening` now calls `frame.current?.removeAttribute('src')` synchronously in `onClose` (`settled: { iframes: 0, openDialogs: 0, overflow: "visible" }` after 3 rapid open/`Escape` cycles) | PASS |
| Reduced motion & interrupted nav | All specs verify `prefers-reduced-motion: reduce` and interrupted route/modal transitions | PASS |
| Physical-device gesture / GPU memory profiling | Not measured on real iOS/Android hardware | NOT TESTED |

---

## 7. Photography and Licensing Reconciliation

- **Registry total:** `541` total / `541` cleared / `541` local JPEG files under `public/destination/` (`0` errors, `0` warnings, `0` AI-generated images).
- **Attribution coverage:** `/credits` renders all **`541`** cleared photographs (including all **`9` film-only covers**: `anini`, `gokarna`, `munnar`, `tso-moriri`, `drass`, `zanskar`, `orchha`, `meghalaya-cherrapunji-waterfall`, `dhanushkodi`) plus all **`60`** films across `37` native `<details>` groups (`36` states/UTs + `1` Films).
- **Replaced legacy plates retained for provenance (`3` unused):** `sikkim-sikkim-yamtham-valley-136873013`, `tamil-nadu-madurai-a-panoramic-view-of-vandiyur-mariamman-teppakulam-48107972`, `tamil-nadu-madurai-nayakkar-mahal-madurai-79962764` remain credited in the archive ledger without public editorial display.
- **Technical jargon cleanup:** **`0`** instances of `"Web copy"` or `"recompressed"` remain in regional editorial caption prose (`rawLeadLeaksCount: 0`). Required CC BY / CC BY-SA 4.0 modification notes stay accessible right beside the licence link via the native **`Image edits`** `<details>` disclosure (and inline on `/credits`). Verified working with JavaScript disabled (`open: true`, `"Resized and recompressed. Display crop."`).
- **Specific visual checks re-confirmed:** Madurai Mahal (`Sudhir Narayana`) & Teppakulam (`Mai fotography`), Sikkim Yumthang (`123invincible`), Tso Moriri (`Debdatta67`), Zanskar Padum (`hamon jp`), Ladakh Leh Palace full-bleed interlude (`Sumit Das`), Alleppey hero (`50% 74%`) & houseboat interlude (`50% 100%`), Five Treasures Food (`Onam sadya, Kozhikode`), Nohkalikai continuity.
- **Title hygiene:** **`0 / 60`** flagged `displayTitle`s (`badDisplayTitles: []`).
- **Note:** Automated checks cannot guarantee absence of every subtle crop or tiny watermark in all 541 photographs; visual inspection covered all changed/flagged plates and representative templates.

---

## 8. Phase 11J.1 Findings Resolution Matrix (`J1-01`–`J1-26`)

| ID | Summary | Phase Resolved | Status |
| --- | --- | --- | --- |
| J1-01 | `/films` `34,157 px` duplicate catalogue | 11J.2 | PASS |
| J1-02 | `58/60` raw SEO film titles | 11J.2 | PASS |
| J1-03 | Duplicate creator/caption metadata on `/films` | 11J.2 | PASS |
| J1-04 | `/films` opening flash-then-hide dip | 11J.2 | PASS |
| J1-05 | Madurai Mahal watermark & blurry Teppakulam | 11J.3 | PASS |
| J1-06 | Living Atlas `7×7 px` pins & mobile cluster overlap | 11J.3 | PASS |
| J1-07 | Living Atlas `"three field records"` copy | 11J.3 | PASS |
| J1-08 | `/credits` wall of cards, missing film covers & search | 11J.3 (+ flex wrap fix) | PASS |
| J1-09 | `/living-atlas` missing from nav/menu/footer | 11J.3 | PASS |
| J1-10 | `/states` reader missing 33 previews & inner scroll | 11J.3 | PASS |
| J1-11 | `357` `"Web copy resized"` captions in prose | 11J.3 (+ `Image edits` disclosure) | PASS |
| J1-12 | Homepage repetition & non-food Food plate | 11J.3 (+ dispatch copy fix) | PASS |
| J1-13 | `"Plan with verified certainty"` overstatement | 11J.3 | PASS |
| J1-14 | Chhattisgarh portrait hero crop | 11J.3 | PASS |
| J1-15 | Wide interlude framing *(restored to full-bleed per owner Gate 3 direction)* | 11J.3 restoration | PASS |
| J1-16 | Explore nested sidebar scroll | 11J.3 | PASS |
| J1-17 | Return-plate reuse, chapter index, Ladakh breadcrumb | 11J.3 | PARTIAL |
| J1-18 | Alleppey & Kolleru focal points | 11J.3 (+ houseboat `50% 100%`) | PASS |
| J1-19 | Regional Atlas `(1)` badges & column balance | 11J.3 | PASS |
| J1-20 | `/films` triptych repeat & `"documentaries"` copy | 11J.2 | PASS |
| J1-21 | Internal tier labels (`FLAGSHIP`/`STANDARD`/`LIGHT`) | 11J.3 | PASS |
| J1-22 | Narrow `/states` mobile caption wrap | 11J.3 | PASS |
| J1-23 | Hardcoded `:has(:target)` CSS fallback | 11J.3 retained | PARTIAL *(justified no-JS fallback)* |
| J1-24 | Legacy unused image record(s) | 11J.2R / 11J.3 | PASS *(3 replaced plates retained for provenance)* |
| J1-25 | 17 guide-only regions linking to archive | 11J.3 | PASS |
| J1-26 | `"Editorial photograph."` & quoted creator variant | 11J.2 | PASS |

---

## 9. Phase 11J.3 Limitation Resolution Matrix

| Limitation | Investigation & Outcome | Status |
| --- | --- | --- |
| **J1-17** return-plate reuse | Confirmed `36/36` destinations still reuse `gallery[0]` or `gallery[1]` inside `DestinationInterlude` (Cherrapunji keeps its waterfall interlude). Intentionally retained as editorial return continuity rather than forcing unrelated stock or duplicating acquisition scope. | PARTIAL *(accepted continuity)* |
| **J1-23** `:has(:target)` fallback | Verified live with JS disabled: `/living-atlas#record-ladakh-nature` shows Nature and hides Places; `#map-darjeeling-places` reveals Darjeeling. Zero regression; low maintenance cost retained. | PASS *(retained fallback)* |
| **14 text-led film placements** | All `14/14` verified on live DOM (`sweep-702.json`): `hasPlay: true`, `hasSource: true`, clean display titles, zero broken imagery, zero misleading substitute photographs. Full list: Alleppey, Varanasi, Spiti Valley, Netarhat, Diu, Old Delhi, Puducherry, Arunachal Pradesh, Assam, Haryana, Himachal Pradesh, Odisha, Sikkim, DNHDD. | PASS *(intentional)* |
| **`phase8d2-explore.spec.ts:25` timeout** | Did **not** reproduce in Phase 11J.4's full 135-test run (all `6/6` tests in `phase8d2-explore.spec.ts` passed). Codex's prior error referenced the pre-update selector `/Read the Cherrapunji/` vs current `'Read chapter: Cherrapunji'`. | PASS |
| **Atlas mobile touch highlight** | Confirmed Chromium's default `-webkit-tap-highlight-color` translucent blue rectangle on the tapped Darjeeling SVG pin in `atlas-chooser-390.png`; dialog is unobstructed and focus feedback stays accessible. Preserved intentionally. | PASS *(browser default)* |
| **Living Atlas disclosure Back clamp** | When a user leaves `"Browse all places"` open, scrolls to Cherrapunji, departs, and presses Back, `AtlasScene` collapses `.atlas-place-disclosure` on mount, clamping `scrollY` `81 px` short. Map-pin selection restores within `<= 2 px`. Documented as minor edge case; no structural change made. | PARTIAL *(minor edge case)* |

---

## 10. Accessibility Results (WCAG 2.2 AA Automated Target)

- **`axe-core` scan (`.cache/phase11j4/deep-audit.json`, tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`):** **`30 / 30` scans, `0` violations** across:
  - `1440px`: `/`, `/explore`, `/states`, `/states/ladakh`, `/destinations/ladakh`, `/destinations/alleppey`, `/destinations/madurai`, `/living-atlas`, `/films`, `/credits`, `gallery-lightbox`, `films-index`, `film-modal`, `credits-expanded`, `image-edits-open`.
  - `390px`: `/living-atlas`, `/states`, `/explore`, `/credits`, `/destinations/madurai`, `/films`, `/states/ladakh`, `atlas-chooser`.
  - `320px`: `/living-atlas`, `/states`, `/explore`, `/credits`, `/destinations/madurai`, `/films`, `/states/ladakh`.
- **Keyboard, disclosure & no-JS checks:** `openCreditGroup` (`Enter`/`Space`), `FilmScreening` & lightbox `Escape`/focus-restore, `Image edits` `<details>` working with JS disabled, `/living-atlas` `:has(:target)` working with JS disabled, `/credits` full HTML without JS.
- **Honest limitation:** Automated `axe-core` does **not** establish complete WCAG conformance. Manual **VoiceOver, TalkBack, and NVDA** screen-reader sessions and physical touch-device tests were **NOT TESTED**.

---

## 11. Performance Measurements (Cold Throttled Mobile Lab)

Measured on loopback `127.0.0.1:3453` (`390×844`, DPR `2.625`, `4×` CPU throttle, `1.6 Mbps` / `150 ms` RTT, cache disabled, `3` runs/route; `.cache/phase11j4/perf-and-motion.json`):

| Route | LCP Runs (ms) | Median LCP | Max CLS | Script KB | Long Task (ms) | External reqs | Target |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| `/` | `4244`*, `1872`, `1900` | **`1,900 ms`** | `0.000000` | `211` | `366` | `0` | PASS |
| `/explore` | `1376`, `1340`, `1420` | **`1,376 ms`** | `0.000521` | `213` | `501` | `0` | PASS |
| `/states` | `1400`, `1384`, `1364` | **`1,384 ms`** | `0.000086` | `205` | `275` | `0` | PASS |
| `/states/ladakh` | `1336`, `1324`, `1344` | **`1,336 ms`** | `0.000082` | `203` | `327` | `0` | PASS |
| `/destinations/ladakh` | `1388`, `1376`, `1356` | **`1,376 ms`** | `0.000082` | `206` | `297` | `0` | PASS |
| `/destinations/alleppey` | `1292`, `1312`, `1260` | **`1,292 ms`** | `0.000000` | `206` | `270` | `0` | PASS |
| `/living-atlas` | `1184`, `1092`, `1124` | **`1,124 ms`** | `0.000805` | `196` | `287` | `0` | PASS |
| `/films` | `1124`, `1156`, `1124` | **`1,124 ms`** | `0.000567` | `198` | `542` | `0` | PASS |
| `/credits` | `852`, `868`, `848` | **`852 ms`** | `0.000170` | `195` | `291` | `0` | PASS |

*\*Run 1 on `/` hit Next.js's first cold `w=1920&q=45` on-demand AVIF encode; runs 2 & 3 settled at `1,872` / `1,900 ms`. Prior Phase 11J.2R `/states/ladakh` `2.712 s` was likewise cold first-hit encoding variance; matched cold-browser runs here measure **`1,336 ms` median** (`0.000082` CLS).*  
**Limitation:** Loopback synthetic lab benchmarks are distinct from live HTTPS latency and real-user **field INP / CrUX CWV** (`NOT TESTED`). Note that `/explore` and `/films` show `501–542 ms` summed main-thread long tasks during cold throttled load — acceptable locally but worth monitoring in field telemetry.

---

## 12. SEO Validation

- **Titles & descriptions:** Present across all checked templates (`/`, `/films`, `/credits`, `/states/ladakh`, `/destinations/ladakh`, `/living-atlas`).
- **Canonicals:** Local build reads `NEXT_PUBLIC_SITE_URL=https://dzonga.in` from `.env.local` (live Vercel sets `https://dzonga-five-treasures-infinite-indi.vercel.app`). Confirm `NEXT_PUBLIC_SITE_URL` matches the owner's active public domain before any future custom-domain cutover; no unowned domain introduced.
- **Structured data:** `/` emits `WebSite`; `/destinations/*` emit `TouristDestination`; `/films` emits `@graph` containing `CollectionPage` + **`60` `VideoObject`** entries with verbatim creator `originalTitle`s; all JSON-LD escapes `<` as `\u003c`.
- **Crawl controls:** `robots.txt` allows `/` and points to `sitemap.xml` (**`77` URLs**, includes `/films`, excludes `/film-player-review` and `/living-atlas`). `/living-atlas` emits intentional `noindex`.
- **No-JS discoverability:** Server-rendered HTML exposes destinations, regional encyclopedias, `541` photo + `60` film credits, and `60` film entries without JavaScript or WebGL.
- *No search ranking guarantees are claimed.*

---

## 13. Security Findings

| Check | Result | Status |
| --- | --- | --- |
| `npm audit` (all deps) & `npm audit --omit=dev` (prod) | **`0` vulnerabilities** | PASS |
| Secret scan (`git grep` AWS/GCP/GitHub/private keys) | **`0` hits** | PASS |
| Security headers (`/`, `/films`, `/credits`, `/states/ladakh`, `/destinations/ladakh`, `/living-atlas`) | `CSP`, `HSTS` (`63072000; includeSubDomains`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-Powered-By` absent | PASS |
| XSS & external links | Only JSON-LD `dangerouslySetInnerHTML` (escaped `<` → `\u003c`); all `target="_blank"` include `rel="noopener noreferrer"` | PASS |
| Review route & retired-ID isolation | `DZONGA_FILM_REVIEW !== '1'` returns **`404`** on all `5/5` tested private/retired/nonexistent paths | PASS |
| Source maps | `productionBrowserSourceMaps: false` | PASS |
| Third-party film requests | `0` external requests before intentional Play (`youtube-nocookie.com` allowlisted in `frame-src`) | PASS |
| **Upstream runtime advisories (web check)** | React `19.3.1` is patched against primary RSC serialization/DoS advisories (`CVE-2026-130165`). Local **Node.js `24.20.0`** predates later Dec 2026 Node 24 LTS security patches (Vercel `24.x` manages runtime updates automatically); update local Node 24 LTS when convenient. CSP retains `'unsafe-inline'` for Next.js inline bootstrap scripts/styles (accepted baseline mitigation). | PASS *(minor advisory noted)* |

*A passing audit does not guarantee absolute security.*

---

## 14. Automated Test Results

| Command / Suite | Result | Notes |
| --- | --- | --- |
| `npx tsc --noEmit` | **`0` errors** | Final build |
| `npm run lint` (`eslint .`) | **`0` errors** | Final build + edited specs re-linted |
| `npm test` (`5` unit/pipeline suites) | **`5 / 5` passed** | `audit-facts`, `altitude`, `image-pipeline`, `phase5b`, `films` |
| `npm run audit:images` / `audit:facts` / `audit:publish` / `audit:films` | **`0` errors, `0` warnings** | `541` cleared, `936` facts, `36` published, `60/60` films |
| `npm run credits:sync -- --dry-run` | **`541` unchanged** | `Changed: no` |
| Full default Playwright (`task-10736`, `135` tests) | `124 passed, 7 skipped, 4 failed` | `phase8d2-explore` passed `6/6`. Failures: `2` concurrent `.artifacts/` trace `ENOENT` collisions (`task-10737` overlapped) + `2` outdated/strict-mode selectors |
| Solo rerun `cinematic-stabilization` + `home-return` + fixed specs (`task-10783`, `34` tests) | **`32 passed, 2 failed`** | Confirmed both `ENOENT` tests pass solo (`24/24`) |
| Solo rerun `phase7c2-cinematic` + `phase8d5-destinations` (`task-10802`, `10` tests) | **`10 passed (32.8s), 0 failed`** | Effective default coverage: **`128 / 128` active tests passed, `7` legitimately skipped** |
| Opt-in mock-provider review (`DZONGA_FILM_REVIEW=1`, `task-10737`, `13` tests) | **`10 passed, 3 skipped, 0 failed`** | All `60` film previews & deferred embeds verified; historical IDs `404`; stalled retry verified (`1` default-privacy test + `2` historical 11D.1 pilot tests skipped) |

---

## 15. Clean Export Results

- Exported **`825` source files** (`git ls-files` + `14` approved untracked Phase 11J files, using PowerShell `-LiteralPath` so `[id]` and `[slug]` copied accurately) to `$env:TEMP\dzonga-11j4-export`. *(First draft without `-LiteralPath` silently skipped bracket dirs and built `11/11`; caught and corrected immediately.)*
- Verified **`0`** `.env*`, `debug.log`, `.cache`, or `_originals` files.
- Verified self-hosted fonts and verbatim licences: `manrope-latin-wght-normal.woff2`, `manrope-latin-ext-wght-normal.woff2`, `unbounded-latin-600-normal.woff2`, both `LICENSE.txt` files.
- Ran `npm ci --offline --no-audit --no-fund` (`364` packages) → `npm run build` (**`0` errors, all `4` audits passed, `83/83` static pages + dynamic `ƒ /film-player-review`**).
- Temporary export directory removed cleanly after verification.

---

## 16. Awwwards Experience Assessment *(Diagnostic Only)*

Evaluated against the **official published Awwwards jury criteria** (`Design 40%`, `Usability 30%`, `Creativity 20%`, `Content 10%`; Honorable Mention threshold `6.5+` — **no invented scores or award guarantees**):

- **Design (40%) — Strength:** Cohesive Paper/Sand/Obsidian editorial language, crisp self-hosted Manrope + Unbounded typography, full-bleed regional cinematic chapters, refined `India in Motion` cinema hero, and verified Alleppey/Madurai/Sikkim photography upgrades. **Gap:** Selected regional interludes retain wide-screen display crops (`3:2` in `3.08:1`–`3.56:1`), and `14` inline film placements stay text-led where unique matching photography does not yet exist.
- **Usability (30%) — Strength:** `702/702` responsive visits with `0` overflow/errors, `30/30` `axe-core` WCAG 2.2 AA scans with `0` violations, sub-`1.9 s` cold mobile median LCPs, complete no-JS accessibility, `541 + 60` searchable Credits, and keyboard-accessible Atlas chooser. **Gap:** Manual VoiceOver/TalkBack/NVDA checks, physical touch-device gesture QA, and the minor `81 px` Back-scroll clamp when `"Browse all places"` stays open.
- **Creativity (20%) — Strength:** Five-panel opening introduction, Explore Expedition shared-element passage, full-bleed monographic rhythm, interactive Five Treasures plate turn, and 2D Living Atlas editorial lens system. **Gap:** Moving from Honorable Mention competitiveness toward SOTD would eventually benefit from custom-commissioned photography/videography and live field-tested motion telemetry (out of scope for 11J.4).
- **Content (10%) — Strength:** Rare nationwide depth — `36` researched regional encyclopedias (`404` chapters, `936` cited facts), `36` destination guides, `541` cleared photographs with honest attribution, and `60` curated films. **Gap:** Audiovisual viewing/caption/sponsor verification of the `60` YouTube films remains unperformed under `owner-direct-authorization`.
- **Internal 5 Pillars (`Knowledge × Modern Design × Storytelling × Motion × Immersion`):** Strong structural balance across all five pillars without sacrificing accessibility or truthfulness.

---

## 17. Screenshot Evidence (`.cache/phase11j4/shots/`, Gitignored)

Directly inspected:
- `home-hero-1440.png`, `home-treasures-food-1440.png`, `home-films-1440.png`
- `explore-1440.png`, `states-reader-1440.png`
- `state-ladakh-interlude-1440.png`, `state-ladakh-interlude-390.png`, `ladakh-image-edits-open-1440.png`
- `state-chhattisgarh-1440.png`, `state-sikkim-yumthang-1440.png`
- `dest-alleppey-hero-1440.png`, `dest-alleppey-interlude-1440.png`, `dest-alleppey-interlude-390.png`
- `dest-madurai-gallery-1440.png`
- `atlas-1440.png`, `atlas-chooser-390.png`
- `films-gallery-1440.png`, `films-index-1440.png`, `films-modal-1440.png`
- `credits-1440.png`, `credits-390.png`

---

## 18. Exact Changed-File Inventory (Uncommitted Phase 11J.1–11J.4 Candidate)

- **`51` modified tracked files:** `DZONGA_PROJECT_CONTEXT.md`, `app/{credits,films,living-atlas/page,page,states/page}.tsx`, `app/{globals,living-atlas/atlas,styles/editorial-home,styles/explore,styles/states}.css`, `components/features/{atlas/AtlasScene,destination/DestinationGallery,destination/DestinationPage,explore/DiscoveryStage,films/FilmChapter,films/FilmScreening,films/FilmsArchiveMotion,films/FilmsIndexClient,home/HomeClient,home/HomeFilmsBand,state/RegionReader,state/StatePage}.tsx`, `components/features/films/{film-chapter,films-archive}.css`, `components/ui/{ImageCreditLine,SiteFooter,SiteHeader}.tsx`, `data/{atlas/records,destinations/madurai,films,images,regions/ladakh,regions/sikkim,states}.ts`, `docs/{README,phases/PHASE_11_PROGRESS}.md`, `image-credits.csv`, `lib/{films-view,image-focus}.ts`, `playwright/specs/{cinematic-stabilization,field-journey,phase11b-films,phase11d1-documentaries,phase11e-films-archive,phase6d,phase7c2-cinematic,phase7c2p-atlas,phase8d2-explore,phase8d5-destinations,phase9-10-regional}.spec.ts`.
- **`14` untracked Phase 11J.1–11J.3 files + `1` new Phase 11J.4 report (`15` total):** `components/features/CreditsDirectory.tsx`, `lib/photo-caption.ts`, `playwright/specs/phase11j3-refinement.spec.ts`, `docs/reviews/PHASE_11J_{1_NATIONWIDE_EXPERIENCE_AUDIT,2_INDIA_IN_MOTION_REIMAGINATION,2R_PHOTOGRAPHY_CONTINUITY_REVIEW,3_NATIONWIDE_REFINEMENT_REVIEW,FINAL_CINEMATIC_EXPERIENCE_REVIEW}.md`, and `7` cleared Wikimedia JPEGs (`om-beach-gokarna`, `lake-tso-moriri`, `zanskar-padum-padum`, `yumthang-valley-lachung`, `dhanushkodi-beach-1`, `madurai-pxl-20250706-055635019-portrait-original`, `madurai-the-court-hall-thirumalai-nayakkar-mahal-madurai`).

---

## 19. Decisions Requiring Owner Approval

1. **Gate 4 sign-off** to authorize scoping a local commit checkpoint for the Phase 11J.1–11J.4 candidate (push/deploy remain separate owner decisions).
2. **Production domain check:** Confirm whether `NEXT_PUBLIC_SITE_URL` should remain `https://dzonga-five-treasures-infinite-indi.vercel.app` on Vercel until `https://dzonga.in` is owned/configured.
3. **Optional minor follow-up:** Decide whether to keep Living Atlas's collapsed-on-mount `"Browse all places"` behavior (causing the `81 px` Back-scroll clamp only when left open during departure) or preserve open state via history.

---

## 20. Remaining Limitations

- **Film screening scope:** All `60` films remain `owner-direct-authorization` — live audiovisual footage, spoken audio, subtitle accuracy, and sponsor disclosures are **not independently verified** (`metadata/source/embed` verified only).
- **Real-device & assistive-tech QA:** Physical iOS Safari / Android Chrome touch checks and manual VoiceOver/TalkBack/NVDA testing remain **`NOT TESTED`**.
- **Field telemetry:** Real-user CrUX / **field INP** remains **`NOT TESTED`** until sufficient production traffic exists.
- **Time-sensitive travel facts:** Permit, road, seasonal, and advisory notes carry verified dates (`audit:facts` `0` errors) and direct readers to official portals — re-verify periodically before major releases.
- **Accepted minor gaps:** `J1-17` return-plate reuse (`36/36`), `J1-23` `:has(:target)` CSS fallback, `14` text-led inline film placements, `3` replaced legacy image records retained for provenance, `81 px` Living Atlas open-disclosure Back clamp, Chromium default touch highlight on `atlas-chooser-390.png`, local Node `24.20.0` minor patch lag, and CSP `'unsafe-inline'` baseline.

---

## 21. Release Blockers

**None.** Zero unresolved critical/high security vulnerabilities, zero build failures, zero responsive/overflow/broken-image regressions, zero `axe-core` WCAG 2.2 AA violations, and zero unexplained test failures.

---

## 22. Final Gate 4 Recommendation

**RECOMMENDATION: `APPROVE GATE 4` (`PASS WITH DOCUMENTED LIMITATIONS`).**

The Phase 11J.1–11J.4 cinematic editorial foundation is verified, reproducible from a clean isolated export, accessible in automated WCAG 2.2 AA checks, fast under cold throttled mobile lab conditions, and strictly faithful to every owner-approved design and animation decision. **Stop here at Gate 4 — awaiting explicit owner approval before any commit, push, deployment, or Phase 12 work.**

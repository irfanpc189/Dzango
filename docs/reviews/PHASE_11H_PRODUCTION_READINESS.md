# Phase 11H — Final Production Readiness

Consolidated pre-deployment review and implementation report on `main` (`C:\dev\DZONGA`), advancing from Phase 11G.3 (`73a14400697c31f1e706745b6ab86fef9bc959f0`).

> **Deployment Recommendation: CONDITIONAL GO (Prebuilt Vercel CLI Workflow)**
>
> Application quality, culinary photography, **36/36 regional + 36/36 destination film coverage (`60` published)**, performance, accessibility, security headers, dependency hygiene (`0` vulnerabilities), and clean Git export builds all pass. **Do not enable automatic Vercel Git source builds**: the ITF Free Font License 2.0 restricts committing `Switzer-Variable.woff2` to Git, so production builds must run on a licensee-controlled runner via `npm run font:provision`, `vercel build`, and `vercel deploy --prebuilt`. See [Switzer provisioning](SWITZER_PRODUCTION_BUILD.md) and **Section 8** below.

---

## 1. Mandatory 36/36 Destination Film Coverage

Completed all **15 previously uncovered destination guides** (`21/36 → 36/36`) with verified, zero-overlap official YouTube uploads (`0` matches in `docs/research/PHASE_11G_HISTORICAL_FILM_RECORDS.json`), cleared existing destination hero covers, and `cinematicReview.mode: 'owner-direct-authorization'`. No new screening queue was created.

| # | Film ID | Destination / Region | Creator | Date | Runtime | Video ID | Metadata captions | Disclosures / notes |
| ---: | --- | --- | --- | --- | ---: | --- | --- | --- |
| 46 | `jaipur-pink-city-amazing-places` | `jaipur` / `rajasthan` | Amazing Places on Our Planet | 2018-07-06 | 8:42 | `sWMnfd4Cras` | none advertised | Zero sponsor signal |
| 47 | `hampi-forgotten-kingdom-alemari` | `hampi` / `karnataka` | Alemari Ganesha | 2025-07-31 | 30:25 | `pbXTCmslqBM` | `kn` (manual; unreviewed) | Zero sponsor signal |
| 48 | `kaziranga-golden-tiger-wildline` | `kaziranga` / `assam` | WILDLINE FILMS | 2025-04-27 | 9:36 | `hwIAFdVoP98` | `en` (auto; unreviewed) | Commercial/affiliate keyword signal in description; unviewed |
| 49 | `bodh-gaya-mahabodhi-amazing-places` | `bodh-gaya` / `bihar` | Amazing Places on Our Planet | 2024-06-07 | 6:51 | `pREjiyeDZl8` | none advertised | Zero sponsor signal |
| 50 | `chitrakote-falls-bastar-go-uttam` | `chitrakote-falls` / `chhattisgarh` | Go Uttam | 2023-10-27 | 11:32 | `qTO84GectLs` | `hi` (auto; unreviewed) | Zero sponsor signal |
| 51 | `old-goa-bom-jesus-chiku` | `old-goa` / `goa` | Chiku The Explorer | 2023-06-19 | 5:08 | `phgy6pFZVF8` | `en-IN` (manual; unreviewed) | Zero sponsor signal |
| 52 | `kurukshetra-heritage-ota-expert` | `kurukshetra` / `haryana` | Travel With OTA EXPERT | 2022-02-08 | 22:45 | `Jiu-TykVv4I` | `en-IN` (manual; unreviewed) | Zero sponsor signal |
| 53 | `khajuraho-whispering-walls-six-sigma` | `khajuraho` / `madhya-pradesh` | Six Sigma Films | 2018-06-16 | 17:50 | `AMWIpknFtNU` | `hi` (auto; unreviewed) | Distinct from retired 1956 upload; zero sponsor signal |
| 54 | `ajanta-ellora-infinity-stream` | `ajanta-ellora` / `maharashtra` | Infinity Stream | 2024-11-18 | 33:26 | `6SbRU946uF0` | `bn`, `en-US`, `hi` (auto; unreviewed) | Description notes creator digital art shop; unviewed |
| 55 | `kohima-hornbill-beyond-frames` | `kohima` / `nagaland` | "Beyond Frames Travel" | 2026-08-13 | 9:11 | `X8xysdvb-Io` | `bn`, `en-US`, `hi` (auto; unreviewed) | Zero sponsor signal; dedicated Kohima + Hornbill coverage |
| 56 | `konark-sun-temple-daily-decoding` | `konark` / `odisha` | Daily Decoding | 2024-12-21 | 27:38 | `D2dFx4tiLBc` | `hi` (auto; unreviewed) | Zero sponsor signal |
| 57 | `madurai-temple-city-gabriel-vasanth` | `madurai` / `tamil-nadu` | Gabriel Vasanth YT | 2025-10-30 | 4:17 | `spnm9yId1co` | none advertised | Zero sponsor signal |
| 58 | `agartala-tripura-rustic-traveller` | `agartala` / `tripura` | Rustic Indian Traveller | 2026-02-04 | 18:12 | `VtleZgJaSNU` | `hi` (auto; unreviewed) | Zero sponsor signal |
| 59 | `rishikesh-ganga-tushar-chauhan` | `rishikesh` / `uttarakhand` | Tushar Chauhan | 2024-09-26 | 12:31 | `A-Zcjg1_y5U` | `hi` (auto; unreviewed) | Creator LUT store link in description; unviewed |
| 60 | `srinagar-dal-lake-gupta` | `srinagar` / `jammu-and-kashmir` | Kanishk Gupta | 2023-03-24 | 18:09 | `eXM-RBTtAsI` | `en-US` (manual; unreviewed) | Artlist referral link in description; unviewed |

- **Totals:** **`60` published films**, **`0` drafts**, **`36 / 36` regions**, **`36 / 36` destinations**, **`0` audit errors**, **`60 / 60` live endpoint checks** (`npm run films:check`: `source=200 oembed=200`, `0` issues).
- **Evidence boundary:** `oEmbed` and watch-page checks verify public metadata and embedding eligibility only. All `60` entries carry `mode: 'owner-direct-authorization'` — **live footage, spoken audio, subtitle accuracy, and sponsor segments remain unviewed/unreviewed.** Owner authorization is not a substitute for third-party copyright clearance.

---

## 2. Culinary Photography Refinement

Visually audited all **40** actual culinary/food/cuisine photographs across `data/regions/`, `data/destinations/`, and `data/films.ts` (`37` explicit regional `cuisine`-category photographs + `3` destination/food extra plates) via 4 high-resolution contact sheets (`.cache/phase11h/culinary-sheets/before-sheet-1..4.png`).

- **Replaced: `17` weak culinary photographs** (harsh flash, muddy colours, messy/half-eaten plates, school-paper background, dim steel reflections, soft focus, distracting props) with authentic, high-resolution (`2256×1504` to `7360×4912` originals archived in `_originals/phase11h/`), commercially usable **CC BY 4.0 / CC BY-SA 4.0** Wikimedia Commons upgrades (`1800px` max side, mozjpeg Q80, `189–502 KB`):
  - **Kerala** (`Onam sadya`): `152057756` → `kerala-onam-sadhya-calicut-152672279` (`Irvin calicut`, `CC BY-SA 4.0`, `1800×930`, `197 KB`)
  - **Karnataka** (`Masala dosa`): `15816843` → `karnataka-rava-masala-dosa-bengaluru-176159338` (`Contrapunctus-1`, `CC BY-SA 4.0`, `1800×1350`, `324 KB`)
  - **Punjab** (`Sarson ka saag`): `12688941` → `punjab-makki-ki-roti-sarson-ka-saag-126749259` (`Garvit arya`, `CC BY-SA 4.0`, `1800×1350`, `502 KB`)
  - **Punjab** (`Amritsari kulcha`): `40675992` → `punjab-amritsari-kulcha-chole-103141756` (`Vipul7229`, `CC BY-SA 4.0`, `1800×1342`, `428 KB`)
  - **Delhi** (`Chole bhature`): `203813529` → `delhi-chole-bhature-ncr-103622851` (`Sutapa Pal`, `CC BY-SA 4.0`, `1800×1200`, `204 KB`)
  - **Rajasthan** (`Dal baati churma`): `1072308` → `rajasthan-dal-baati-churma-103571588` (`Mahi Tatavarty`, `CC BY-SA 4.0`, `1800×1492`, `446 KB`)
  - **Gujarat** (`Gujarati thali`): `40968717` → `gujarat-gujarati-thali-ahmedabad-203613311` (`Nittu Gogoi`, `CC BY-SA 4.0`, `1800×1304`, `468 KB`)
  - **Maharashtra** (`Vada pav`): `57979278` → `maharashtra-mumbai-vada-pav-plate-103571580` (`Mahi Tatavarty`, `CC BY-SA 4.0`, `1800×1019`, `217 KB`; alt corrected to white ceramic plate over dark slate)
  - **Goa** (`Fish thali`): `129122937` → `goa-goan-special-fish-thali-197915040` (`Sujel Patil`, `CC BY 4.0`, `1800×1350`, `453 KB`)
  - **Madhya Pradesh** (`Poha & jalebi`): `183400865` → `madhya-pradesh-indori-poha-jalebi-40761441` (`Rhundet`, `CC BY-SA 4.0`, `1800×1350`, `231 KB`; removed exam-paper photo)
  - **Odisha** (`Pakhala bhata`): `101901618` → `odisha-pakhala-bhata-odia-spread-101901620` (`Sangram Keshari Senapati`, `CC BY-SA 4.0`, `1800×1200`, `282 KB`)
  - **Odisha** (`Chhena poda`): `101255983` → `odisha-chhena-poda-caramelized-101255981` (`Subhransuphotography`, `CC BY-SA 4.0`, `1800×1200`, `189 KB`)
  - **West Bengal** (`Bengali feast`): `118555664` → `west-bengal-bengali-feast-platter-101735399` (`SuvranilDebnath`, `CC BY-SA 4.0`, `1800×1350`, `412 KB`)
  - **Jharkhand** (`Dhuska & pataal jhojho`): `87350111` → `jharkhand-dhuska-pataal-jhojho-40853286` (`Kisalay kumar daddu gopal`, `CC BY-SA 4.0`, `1350×1800`, `287 KB`)
  - **Manipur** (`Manipuri thali`): `40586419` → `manipur-manipuri-thali-side-dishes-40954061` (`Goumisao`, `CC BY-SA 4.0`, `1800×1200`, `240 KB`)
  - **Mizoram** (`Sawhchiar`): `200900450` → `mizoram-sawhchiar-reiek-mizoram-63222740` (`Bodhisattwa`, `CC BY-SA 4.0`, `1800×1350`, `233 KB`)
  - **Hyderabad / Telangana** (`Dum biryani`): `39875216` → `telangana-hyderabad-nawabi-dum-biryani-40708678` (`Ravichouhan208`, `CC BY-SA 4.0`, `1800×1201`, `248 KB`)
- **Retained: `23` culinary/chapter plates**, including editorial standouts (`bihar-litti-chokha-145326538`, `assam-assamese-bihu-pitha-cuisine-from-assam-143943778`, `jammu-and-kashmir-kashmiri-kahwa-2-124954823`, `nagaland-naga-smoked-pork...`, `tripura-a-women-serving-tripuri-traditional-dishes-146115976`, `lakshadweep-drying-the-octopus-49469160`, `delhi-old-delhi-shop-selling-spices-at-khari-baoli-old-delhi-16471940`), plus non-dish images legitimately illustrating multi-category chapters.
- **Documented rare-subject gaps:** `lakshadweep-dweep-halva-20478946` was retained honestly (no superior authentic licensed Lakshadweep dish photo found on Commons/Openverse; mainland sweets were rejected to preserve regional accuracy). `andhra-pradesh` `#andhra-food-and-new-year` remains text-only (`photo: null`).
- **Recropped:** `0` manual file recrops required; all 17 replacement aspect ratios were verified inside live layouts (`jharkhand` portrait `3:4` renders uncropped inside `StatePage`).
- **Contact sheets (gitignored local review artifacts):**
  - Before (`40` photos): `.cache/phase11h/culinary-sheets/before-sheet-1.png` through `before-sheet-4.png`
  - Before vs After (`17` replaced pairs): `.cache/phase11h/culinary-sheets/before-after-sheet-1.png` through `before-after-sheet-3.png`
  - Candidate review sheets: `.cache/phase11h/cand-sheets/`
- **Final image totals:** **`534` total, `534` cleared, `0` errors, `0` warnings** (`cc0=18`, `public-domain=5`, `cc-by=89`, `cc-by-sa=422`, `ai-generated=0`).

---

## 3. Website-Wide Visual QA

Verified rendered desktop (`1440×900`) and mobile (`390×844`) captures across `/`, `/films`, `/explore`, `/states/punjab`, `/states/west-bengal`, `/states/odisha`, `/states/madhya-pradesh`, `/states/jharkhand`, `/destinations/hyderabad`, and `/credits` (`.cache/phase11h/qa-shots/`).

- **Overflow routes:** `[]` (`0` horizontal overflow on every tested route).
- **Protected creative experiences preserved untouched:** Homepage Pangong Tso opening, Five Treasures, Living Atlas, Explore cinematic passage, Switzer typography, Unbounded wordmark, palette, and motion language.
- **Targeted fixes applied:** Updated `app/page.tsx` canonical (`/`), updated `app/living-atlas/page.tsx` description (`all 36 Indian states and union territories`, keeping `robots: { index: false }`), and aligned Maharashtra vada pav alt phrasing.
- **Note on QA script `films-390` `brokenImgs`:** Flipping `loading="eager"` across all `120+` offscreen `content-visibility: auto` images simultaneously with a `1500 ms` timeout left offscreen images pending in that script snapshot; live Playwright image-decode verification passed `123/123` + `60/60` covers decoded.

---

## 4. Performance Optimization

Optimizations applied **without altering the approved visual design**:
1. Added lean `FilmsIndexItem` prop in [lib/films-view.ts](../../lib/films-view.ts) & [app/films/page.tsx](../../app/films/page.tsx) — removed server-serialized `searchText` and duplicate card-level metadata from the `<FilmsIndexClient>` RSC payload; computed search haystack once inside `useMemo`.
2. Added `loading="lazy"` and `fetchPriority="low"` on below-the-fold collection/ledger images and secondary triptych plates (`priority` + `fetchPriority="high"` strictly on triptych plate `0`).
3. Reused `w=640` mobile candidate on the `/films` featured cover (`sizes="(max-width: 1023px) 62vw, 56vw"`) to eliminate the competing duplicate `w=1080` download on cold mobile load.
4. Added `content-visibility: auto` + `contain-intrinsic-size` on `.films-collection-card` and `.films-ledger-row`.

**Throttled Mobile Lab Results (`390×844` Pixel 7, `4×` CPU, `1.6 Mbps`, `150 ms` RTT, `3` browser-cache-cleared runs/route):**

| Route | Before (11G.3, `45` films) | Phase 11H Runs (ms) | Median LCP (ms) | Max CLS | HTML Decoded / Transfer |
| --- | --- | --- | ---: | ---: | --- |
| `/films` (`60` films) | `3,848–3,920 ms` cold | `4148, 1160, 1144` | **`1,160 ms`** | `0.000895` | `885 KB / 126 KB` |
| `/` | — | `1728, 1712, 1684` | **`1,712 ms`** | `0.000176` | `62 KB / 13 KB` |
| `/explore` | — | `1264, 1244, 1276` | **`1,264 ms`** | `0.000520` | `190 KB / 38 KB` |
| `/states/kerala` | — | `1228, 1300, 1200` | **`1,228 ms`** | `0.013628` | `148 KB / 26 KB` |
| `/destinations/ladakh` | — | `1288, 1304, 1288` | **`1,288 ms`** | `0.000085` | `89 KB / 19 KB` |

- Run `1` of `/films` (`4,148 ms`) reflects the one-time local Next.js server-side image-optimizer transcode on disk; runs `2` and `3` had browser cache cleared and completed in **`1,160 ms` / `1,144 ms`** (on Vercel CDN, optimized assets are edge-cached).
- **`externalRequests`: `0`**, **`providerRequestsBeforePlay`: `0`**.
- **Lab vs field CWV:** Values above are controlled laboratory measurements, not real-user Core Web Vitals. Target field INP (`<= 200 ms`) should be tracked after public launch with real-user telemetry.

---

## 5. Security Audit

| Area | Result | Evidence / Remediation |
| --- | --- | --- |
| Dependency vulnerabilities | **PASS (`0`)** | `npm audit --audit-level=low` (`0`) & `npm audit --omit=dev --audit-level=low` (`0`); `next@16.5.3`, `react@19.3.1`, `Node v24.20.0` |
| Secret exposure (Git history) | **PASS (`0`)** | Scanned all **`91` reachable commits** for API keys, tokens, private keys, and `COMMONS_CONTACT_EMAIL=` — **`0` hits** |
| Tracked sensitive files | **PASS** | No `.env*`, `.pem`, `.key`, `image-sources.csv`, `_originals/`, `_quarantine/`, `.cache/`, `debug.log`, or `Switzer-Variable.woff2` tracked |
| HTTP security headers | **PASS** | Added in [next.config.mjs](../../next.config.mjs) and verified live: `CSP`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `HSTS (max-age=63072000; includeSubDomains)`, `poweredByHeader: false`, `productionBrowserSourceMaps: false` |
| CSP & console errors | **PASS (`0`)** | **`0` CSP violations**, **`0` console errors** across tested routes |
| Static CSP trade-off (Low) | **Documented** | `script-src 'self' 'unsafe-inline'` & `style-src 'self' 'unsafe-inline'` remain required for static App Router hydration, `openingGuardScript`, and GSAP inline styles without per-request middleware nonces |
| XSS / JSON-LD escaping | **PASS** | Escaped `<` as `\u003c` across all 3 JSON-LD blocks (`app/page.tsx`, `app/films/page.tsx`, `app/destinations/[id]/page.tsx`). All `target="_blank"` anchors include `rel="noopener noreferrer"` |
| Film iframe & URL validation | **PASS** | `lib/film-providers.ts` allows only strict 11-char YouTube IDs (`youtube-nocookie.com`) and numeric Vimeo IDs (`player.vimeo.com`). `FilmScreening.tsx` defers iframe mount until Play and unmounts on close/`pagehide` |
| Private route & retired ID isolation | **PASS** | `/film-player-review` returns HTTP `404` when `DZONGA_FILM_REVIEW !== '1'`; all **`44` retired historical IDs** return HTTP `404` even in opt-in mode |
| `app/_hero-lab` | **Info** | Empty directory (`0` files); no public route emitted |
| Image source allowlist | **PASS** | `next.config.mjs` defines no remote `images.remotePatterns`; all `534` displayed images are local cleared assets under `public/destination/` |

---

## 6. Rights, Attribution & SEO

- **Image rights:** `534/534` cleared (`0` non-cleared, `0` non-HTTPS URLs, `0` AI-generated/illustrative, `0` short/missing alts).
- **Film rights:** `60/60` `https://` official YouTube URLs, `embedding: 'allowed'`, `60/60` `source=200 oembed=200`, sponsor/affiliate disclosures preserved on flagged entries (`gokarna-honnavar-aniruddha-patil`, `kaziranga-golden-tiger-wildline`, `ajanta-ellora-infinity-stream`, `rishikesh-ganga-tushar-chauhan`, `srinagar-dal-lake-gupta`, and earlier Phase 11G.2 disclosures).
- **SEO & metadata:** `sitemap.xml` emits **`77` URLs** (`hasFilms: true`, `hasReview: false`); `robots.txt` allows `/` with `Sitemap: https://dzonga.in/sitemap.xml` in production (disallows `/` in preview/dev); canonical links set on `/`, `/explore`, `/films`, `/states`, `/credits`, all `36` destinations, and all `36` states; `/living-atlas` intentionally carries `robots: { index: false }`.

---

## 7. Functional, Accessibility & Responsive Validation

- **Static checks:** `tsc=0`, `eslint=0`, `npm test` (`5/5` suites), `audit:images` (`534/534`, `0` warnings), `audit:facts` (`936`, `0` errors), `audit:publish` (`36`, `0` errors), `audit:films` (`60/60`, `0` errors), `credits:sync -- --dry-run` (`534` unchanged).
- **Dual production builds:** `BUILD_DEFAULT=0` (`.next`) & `BUILD_LOCAL=0` (`.cache/phase7-local`), **`83/83` static routes + dynamic `ƒ /film-player-review`**.
- **Fresh consolidated Playwright suite (`DZONGA_FILM_REVIEW=0`, port `3082`):** **`123 passed, 7 skipped, 0 failed (6.1m)`**.
- **Opt-in film review mock (`DZONGA_FILM_REVIEW=1`, port `3083`):** **`5 passed, 1 skipped (42.8s)`** (confirms `44/44` retired IDs return `404` and all `60/60` active films decode covers and mount exact deferred embeds).
- **Accessibility (`axe-core` WCAG A/AA):** **`0` violations** across all **`10/10` scans** (`/`, `/films`, `/explore`, `/states/punjab`, `/destinations/hyderabad` at `1440×900` & `390×844`).

---

## 8. Vercel & Switzer Deployment Readiness

- **Root cause confirmed:** Vercel Git builds fail with `ENOENT` on the ignored `app/fonts/switzer/Switzer-Variable.woff2` binary, which **must remain excluded from Git** under ITF Free Font License 2.0.
- **Clean Git export validation (`.cache/phase11h/clean-export-test`, deleted after test):**
  - `fontPresentInExport: false`, `envPresentInExport: false`, `vercelPresentInExport: false`
  - Missing font check fails closed (`exit 1`, `ENOENT`)
  - Wrong-hash WOFF2 rejected (`exit 1`)
  - Provisioning local authorized Switzer succeeds (`exit 0`, SHA-256 `d1bf801ffb1a6096def70a7c532255722ad87d948b13a8a586e342f7091f8ee4`)
  - Clean `npm run build` succeeds (`exit 0`, `83/83` routes, `534` images, `60` films, `936` facts)
  - Emits exact pinned webfont: `5c309f01fb81f005.p.woff2` (`emittedPinnedSwitzerCount: 1`)
- **Reproducible owner deployment procedure (NOT executed in Phase 11H):**
  1. Disable automatic Git source deployments in Vercel Project Settings (`dzonga-five-treasures-infinite-india`).
  2. Set `NEXT_PUBLIC_SITE_URL` (`https://dzonga.in` or final domain) and ensure `DZONGA_FILM_REVIEW` is unset (`0`) in Production.
  3. On a licensee-controlled machine with a clean checkout: `npm ci`, `npm run font:provision -- 'C:\path\to\Switzer-Variable.woff2'`, `vercel build --prod`, inspect `.vercel/output/`, then `vercel deploy --prebuilt --prod`.

---

## 9. Remaining Limitations

- All `60` films are published under `owner-direct-authorization`; full-film viewing, live audio/video playback, subtitle quality, and commercial segments remain unreviewed.
- `lakshadweep-dweep-halva-20478946` kept honestly due to lack of a superior licensed authentic Lakshadweep dish photograph; `andhra-pradesh` `#andhra-food-and-new-year` remains text-only.
- Static App Router CSP retains `'unsafe-inline'` for hydration/inline JSON-LD/GSAP styles.
- Field INP / real-user Core Web Vitals require post-launch telemetry.
- Local `debug.log` (gitignored, `4,140 B`) and empty `app/_hero-lab/` remain untracked and excluded from Git/deployment.
- No push to GitHub, Vercel deployment, or Phase 12 work performed.

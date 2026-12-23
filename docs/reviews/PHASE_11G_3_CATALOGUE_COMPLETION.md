# Phase 11G.3 — Cinematic travel catalogue completion & publication

Completion report for publishing DZÖNGA’s nationwide cinematic travel-film catalogue across all **28 states and 8 union territories** on `main` (`C:\dev\DZONGA`), building directly on the Phase 11G.2 checkpoint (`fba999182d0480ea62457448bd8fe3c280bc9405`).

> **Publication authority & evidence boundary:** Per explicit owner instruction to skip a separate manual screening queue and publish eligible releases directly, `scripts/audits/audit-films.ts` now distinguishes **`mode: 'owner-direct-authorization'`** from **`mode: 'full-screening'`**. All **45** published entries carry `mode: 'owner-direct-authorization'`. **No live footage viewing, spoken-audio verification, subtitle accuracy review, or live YouTube playback result was fabricated.** Caption labels reflect public YouTube metadata (`(advertised track; unreviewed)` or `(auto-generated; unreviewed)`, and `status: 'absent'` for `spiti-valley-ahoy-cinema`).

## Executive totals

| Metric | Count | Notes |
| --- | ---: | --- |
| Active registry records (`data/films.ts`) | **45** | **`45` published**, **`0` drafts** |
| Regions covered | **36 / 36** | All 28 states and 8 union territories |
| Destination guides covered | **21 / 36** | Direct geographic matches only |
| Unique filmmakers / channels | **28** | Expanded beyond Kanishk Gupta & Ronnie & Barty |
| Categories | **6** | `landscape=16`, `communities=12`, `journeys=11`, `heritage=4`, `craft=1`, `food=1` |
| Featured release | **1** | `cherrapunji-meghalaya-gupta` (*Kanishk Gupta*, 2023, `19:05`, `CsBmy8oJiLM`) |
| Retired Phase 11G historical IDs | **44** | Retained strictly in `docs/research/PHASE_11G_HISTORICAL_FILM_RECORDS.json`; all return HTTP `404` |
| Cleared Wikimedia Commons photos | **534** | `+4` new covers; `cc0=18`, `public-domain=6`, `cc-by=89`, `cc-by-sa=421`, `0` errors / `0` warnings |
| Verified `VideoObject` entries (`/films`) | **45** | Zero provider/iframe requests before intentional Play |
| Production routes & sitemap | **83 + 1 / 77** | `83/83` static + dynamic `ƒ /film-player-review`; `77` sitemap URLs incl. `/films` |

### Destination guides with published films (21 / 36)

`agatti-island`, `aizawl`, `alleppey`, `amritsar`, `araku-valley`, `cherrapunji`, `darjeeling`, `diu`, `gangtok`, `havelock-island`, `hyderabad`, `kutch`, `ladakh`, `loktak-lake`, `netarhat`, `old-delhi`, `puducherry`, `rock-garden`, `spiti-valley`, `tawang`, `varanasi`.

## Ten additions completing the remaining 9 regions

All ten uploads returned `oEmbed 200`, watch page `200`, and `playableInEmbed: true` on `2026-12-23`.

| # | Film ID | Title | Creator | Year | Runtime | Region / Destination | Category | Metadata captions | Notes / disclosures |
| ---: | --- | --- | --- | ---: | ---: | --- | --- | --- | --- |
| 36 | `unfolding-chandni-chowk-morab` | Unfolding Chandni Chowk \| Documentary \| Morab Productions \| #puranidilli #chandnichowk #documentary | Morab Productions | 2024 | 11:35 | `delhi` / `old-delhi` | `communities` | `hi` (auto; unreviewed) | No sponsor signal in metadata |
| 37 | `amritsar-streets-shubham-dave` | STREETS OF AMRITSAR \| CINEMATIC TRAVEL FILM \| SHOT ON CANON \| 2024 | Shubham Dave | 2025 | 4:25 | `punjab` / `amritsar` | `journeys` | `hi` (auto; unreviewed) | Short runtime; no sponsor signal |
| 38 | `morni-hills-ishaan-babbar` | Morni Hills : India's Hidden Paradise Hill Station | Ishaan Babbar | 2025 | 27:36 | `haryana` | `landscape` | `hi` (auto; unreviewed) | No sponsor signal in metadata |
| 39 | `daman-coastal-view2wow` | DAMAN, INDIA 🇮🇳 \| Cinematic Travel Film \| Beaches, Forts,Coastal Beauty #Daman #damantourism #india | VIEW2WOW | 2026 | 6:12 | `dadra-and-nagar-haveli-and-daman-and-diu` | `landscape` | `hi` (auto; unreviewed) | No sponsor signal in metadata |
| 40 | `naida-caves-diu-globet-miles` | India’s Underground Cave City \| The Hidden Mystery of Naida Caves | Globet Miles | 2026 | 4:50 | `dadra-and-nagar-haveli-and-daman-and-diu` / `diu` | `heritage` | `hi` (auto; unreviewed) | No sponsor signal in metadata |
| 41 | `chilika-lake-explorers-edge` | CHILIKA LAKE - The Largest Lake of India \| Kalijai Island \| Asia's Largest Coastal Lagoon \| Odisha | Explorers Edge | 2026 | 13:03 | `odisha` | `landscape` | `hi` (auto; unreviewed) | No sponsor signal in metadata |
| 42 | `montang-valley-jaan-kemprai` | Montang Valley \|\| A Scenic Ride to Tranquil Beauty in Tripura | Jaan Kemprai (Daoling Films) | 2023 | 16:02 | `tripura` | `journeys` | `bn`, `en-US`, `hi` (auto; unreviewed) | No sponsor signal in metadata |
| 43 | `gokarna-honnavar-aniruddha-patil` | We Explored the Hidden Beauty of Gokarna and Honnavar | Aniruddha Patil | 2025 | 23:45 | `karnataka` | `journeys` | `en`, `hi` (advertised; unreviewed) | Sponsor/affiliate wording detected in YouTube description; ad segment unviewed |
| 44 | `dhanushkodi-mallu-drone-traveller` | ധനുഷ്‌കോടി എന്ന പ്രേത നഗരം \| The Real Life of Dhanushkodi!! | Mallu Drone Traveller | 2025 | 14:07 | `tamil-nadu` | `communities` | `en` (advertised; unreviewed) | Malayalam/English audio balance unviewed |
| 45 | `charminar-food-walk-kunal-vijayakar` | Charminar Food Walk \| Hyderabad \| Pathar Ka Gosht \| Seekh Kebab \| Haleem \| Kunal Vijayakar | Kunal Vijayakar (Khaane Mein Kya Hai) | 2024 | 19:27 | `telangana` / `hyderabad` | `food` | `en` (auto; unreviewed) | No sponsor signal in metadata |

## Cover photograph replacements (5 flagged covers resolved)

Four newly acquired Commons plates (`_originals/phase11g3/` archived, `<= 2400px` Q78 optimized) replaced mismatched covers, and the existing cleared Jodhpur plate received an explicit Mehrangarh Fort caption. One visually rejected Anini candidate (`161302544`, prominent highway guardrail) was deleted before commit.

| Film ID | Image ID | File size | Creator & license | Change |
| --- | --- | ---: | --- | --- |
| `drass-winter-ladakh-gupta` | `ladakh-old-house-drass-ladakh-85729087` | `776,940 B` | MurtazaAli1624 (`CC BY-SA 4.0`) | Replaced Nubra Valley plate with winter Drass house |
| `orchha-madhya-pradesh` | `madhya-pradesh-jahangir-mahal-orchha-4501911` | `407,040 B` | YashiWong (`CC BY-SA 3.0`) | Replaced Mandu plate with Jahangir Mahal, Orchha |
| `anini-arunachal-gupta` | `arunachal-pradesh-dibang-valley-anini-41591892` | `435,486 B` | goldentakin (`CC BY 2.0`) | Replaced Namdapha plate with misty Dibang Valley gorge |
| `munnar-kolukkumalai-gupta` | `kerala-tea-hills-kolukkumalai-munnar-193947518` | `853,970 B` | Musheer1999 (`CC BY-SA 4.0`) | Replaced Wayanad plate with sunrise tea hills near Kolukkumalai & Munnar |
| `jodhpur-blue-city-ronnie-barty` | `rajasthan-jodhpur-mehrangarh-fort-8930666` | existing | Kroisenbrunner (`CC BY-SA 3.0`) | Retained cleared Jodhpur plate; caption updated to Mehrangarh Fort |

Four fallback cover captions in `data/films.ts` (`tripura`, `karnataka`, `tamil-nadu`, `telangana`) were also corrected to match their actual cleared photographs (Neermahal, Kodagu/Coorg highlands, Pichavaram mangroves, Charminar at sunset).

## Code & test updates

- `scripts/audits/audit-films.ts` & `scripts/tests/test-audit-films.ts`: Added `FilmReviewMode = 'full-screening' | 'owner-direct-authorization'` and unit coverage for both modes plus missing `cinematicReview`.
- `components/features/destination/DestinationPage.tsx`: Fixed hardcoded `"Island livelihoods"` screening eyebrow to `FILM_CATEGORY_LABELS[film.category]` (verified live on `/destinations/cherrapunji`: `INDIA IN MOTION · LANDSCAPES & NATURE`).
- `playwright/specs/phase11b-films.spec.ts`, `phase11e-films-archive.spec.ts`, `phase11d1-documentaries.spec.ts`, `phase9-10-regional.spec.ts`: Updated film counts (`45`, `36/36` regions, `cherrapunji-meghalaya-gupta` featured), aligned index counter expectation (`Showing 45 of 45 documentaries`), scoped withdrawn-film checks to retired IDs (`[data-documentary="${item.id}"]`), and applied the repo’s existing `img:not([data-documentary] img)` regional-photo selector across the remaining 6 regional assertions.

## Validation results (`2026-12-23`)

- **Static checks & audits:** `npx tsc --noEmit` (`0`), `npm run lint` (`0` errors), `npm test` (`5/5` suites), `npm run audit:images` (`534 total, 534 cleared, 0 errors, 0 warnings`), `npm run audit:facts` (`936 facts, 0 errors`), `npm run audit:publish` (`36 published destinations, 0 errors`), `npm run audit:films` (`45 records, 45 published, 0 errors`), `npm run credits:sync -- --dry-run` (`534` unchanged).
- **Dual production builds (`.next` & `.cache/phase7-local`):** `BUILD_DEFAULT=0`, `BUILD_LOCAL=0` — **`83/83` static pages + dynamic `ƒ /film-player-review`**, **`77` sitemap URLs** (incl. `/films`).
- **Default production Playwright (`DZONGA_FILM_REVIEW=0`, port `3082`):** Initial full run `114 passed, 9 failed, 7 skipped (5.1m)` (all 9 were stale zero-film/copy test assertions); after updating those 3 spec files, targeted retest passed **`27 passed, 2 skipped (3.6m)`** (effective full default suite: **`123 passed, 7 skipped, 0 failed`**).
- **Opt-in screening Playwright (`DZONGA_FILM_REVIEW=1`, port `3083`):** **`5 passed, 1 skipped (33.0s)`** — confirms all **`44` retired historical IDs return HTTP `404`**, all **`45` active films** decode cleared covers and mount exact deferred `youtube-nocookie.com/embed/<videoId>` embeds (`15.2s`), desktop/mobile modal lifecycle, and stalled-provider retry/dismissal under reduced motion.
- **Accessibility, zero-preload & mobile performance (`/films`, `390×844` Pixel 7, `4×` CPU, `1.6 Mbps` / `150 ms` RTT):** `errors: []`, `providerRequestsBeforePlay: []`, `axe-core` WCAG A/AA **`0` violations** (`4/4` scans: `1440` & `390` resting + modal), `CLS 0.000895`. Cold uncached LCP was **`3,848–3,920 ms`** (caused by `106 KB` transferred / `719 KB` decoded HTML across 45 cards + cold `next/image` optimization of the competing `w=1080` featured cover); warm throttled runs measured **`488, 612, 612 ms`** (median `612 ms`).
- **Visual inspection:** Reviewed `1440×900` and `390×844` captures of `/films` opening triptych, featured screening, collections, ledger index, `/` `HomeFilmsBand`, and `/destinations/cherrapunji` screening band.

## Known limitations & follow-ups

- Live video/audio playback, spoken language balance, caption accuracy, and sponsor segments (incl. `gokarna-honnavar-aniruddha-patil` and earlier Phase 11G.2 description disclosures) remain unviewed under `owner-direct-authorization`.
- `/films` renders all 45 published releases in one HTML document (`719 KB` decoded, `106 KB` transferred); future optimization (e.g., paginating/reducing duplicate RSC `searchText` payload or tuning featured image `sizes`) can trim cold throttled mobile LCP below `2.5s` without altering the approved design.
- Default-mode local loopback preview server: `http://127.0.0.1:3397` (`DZONGA_LOCAL_DIST=1`, `DZONGA_FILM_REVIEW=0`; `/film-player-review` returns HTTP `404`). No push or deployment performed.

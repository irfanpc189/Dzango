# Phase 11I — Live Production Deployment Verification

Live verification of **DZÖNGA** on Vercel production (`2026-12-23`) following the [Phase 11I.1 Manrope typography migration](PHASE_11I_1_MANROPE_MIGRATION.md) and [Phase 11H production readiness](PHASE_11H_PRODUCTION_READINESS.md) checkpoints.

> **Final Verdict: `PASS` (Production Verified — with minor documented follow-ups)**
>
> All core routes, published editorial catalogues, self-hosted Manrope + Unbounded typography, security headers, SEO controls, isolation gates, zero-preload iframe guards, and browser navigation flows passed on the live HTTPS deployment at `https://dzonga-five-treasures-infinite-indi.vercel.app/`. Minor non-blocking items (`/credits` omitting 4 film-only covers, synthetic cold HTTPS mobile `/` LCP `2,652 ms`, and mid-entrance screenshot timing on desktop `/films`) are logged in Section 8.

## 1. Deployment Identity & Git Synchronization

| Field | Verified Value |
| --- | --- |
| Authoritative workspace / branch | `C:\dev\DZONGA` · `main` |
| Local `HEAD` | `3b0b72f37c157e6c41fb6519c8a6ca9da171e605` |
| `origin/main` / remote `refs/heads/main` | `3b0b72f37c157e6c41fb6519c8a6ca9da171e605` |
| Vercel account / project | `irfanpc189` · `technodot/dzonga-five-treasures-infinite-india` |
| Linked GitHub repository | `irfanpc189/Dzango` (`main`) |
| Vercel Node.js runtime | `24.x` |
| Production deployment ID | `dpl_8d4NyXiU4gte2vAr4dhjzy4HgPHc` |
| Deployment status / duration | `READY` (`Production (Current)`) · `1m` |
| Deployment created | `2026-12-23T11:42:02.021Z` |
| Deployment URL | `https://dzonga-five-treasures-infinite-india-o6fm7lbw8-technodot.vercel.app` |
| Public production URL | `https://dzonga-five-treasures-infinite-indi.vercel.app/` |
| Configured production env names | `NEXT_PUBLIC_SITE_URL` (`Production`; `DZONGA_FILM_REVIEW` unset) |

- **No secret values inspected or logged.**
- **Local recovery bundle verified:** `.cache/phase11i-backup/dzonga-0392bbe.bundle` passed `git bundle verify` (`0392bbe2b5b401df88840e880828742ff25ff246 refs/heads/main`).

## 2. Typography & Licensing (Live Verification)

- **Manrope (`SIL Open Font License 1.1`):** Tracked directly under `app/fonts/manrope/` with `LICENSE.txt` (`@fontsource-variable/manrope@5.3.2`). Zero manual provisioning and zero Google Fonts / Fontshare / Switzer requests on production.
- **Unbounded wordmark:** Preserved unchanged (`unbounded` `600`).
- **Live `document.fonts` check on `/`:**
  - Loaded families: `["manrope", "manropeExt", "unbounded", "Manrope Fallback"]`
  - `h1` computed font / weight: `manrope, manropeExt, "Manrope Fallback", Arial, sans-serif` · `800`
  - Wordmark computed font: `unbounded, "unbounded Fallback", Unbounded, sans-serif`
  - Raw SSR HTML string check returned `homeHasManrope: false` / `homeHasSwitzer: false`, which is expected because `next/font/local` hashes `@font-face` names in generated CSS.

## 3. Live Routes, Catalogue & Attribution Verification

Measured against `https://dzonga-five-treasures-infinite-indi.vercel.app` (evidence in gitignored `.cache/phase11i-live/http-report.json`):

- **Regional monographs (`/states/<slug>`):** **`36/36` HTTP `200`**. Inline `[data-documentary]` chapter placements render on **`19/36`** regional pages (`bihar`, `goa`, `gujarat`, `jharkhand`, `kerala`, `madhya-pradesh`, `maharashtra`, `manipur`, `meghalaya`, `mizoram`, `nagaland`, `rajasthan`, `uttar-pradesh`, `uttarakhand`, `west-bengal`, `andaman-and-nicobar-islands`, and `chandigarh` carry coverage via `/films?region=<slug>` and destination guides rather than a pinned inline regional chapter).
- **Destination guides (`/destinations/<id>`):** **`36/36` HTTP `200`**, **`36/36`** `TouristDestination` JSON-LD blocks, **`36/36`** inline `[data-documentary]` film placements (`missingFilm: []`).
- **India in Motion (`/films`):** HTTP `200`, **`60`** `VideoObject` JSON-LD items, **`60`** ledger rows, `leakedRetired: []`, `hasIframe: false`, canonical `https://dzonga-five-treasures-infinite-indi.vercel.app/films`.
- **Official film audit (`npm run audit:films`):** `60 records, 60 published, 0 errors`, all `60` using `cinematicReview.mode = 'owner-direct-authorization'`.
- **Phase 11H culinary upgrades:** **`17/17`** replacement image IDs present in live production HTML (`missing: []`).
- **Credits page (`/credits`):** **`529/534`** cleared registry images are included by `app/credits/page.tsx` (the raw substring probe in `http-report.json` matched `528` because `delhi-okhla-bird-sanctuary-okhla-noida-49600979` stores literal quotes in its `sourceUrl` that React escapes as `&quot;`). The **`5`** omitted IDs are:
  - **4 film-only Phase 11G.3 covers** (credited alongside their films on `/films`, omitted from `/credits` because `app/credits/page.tsx` aggregates `destinations` and `regionalEntries` rather than `films[].cover.imageId`):
    - `arunachal-pradesh-dibang-valley-anini-41591892`
    - `kerala-tea-hills-kolukkumalai-munnar-193947518`
    - `ladakh-old-house-drass-ladakh-85729087`
    - `madhya-pradesh-jahangir-mahal-orchha-4501911`
  - **1 unused legacy record:** `meghalaya-cherrapunji-waterfall`

## 4. Security Headers, HTTPS, Isolation & SEO

Verified identically on `/` and `/films` (`HTTP 200`, HTTPS):

| Header | Live Value |
| --- | --- |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; frame-src https://www.youtube-nocookie.com https://player.vimeo.com; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'` |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains` |
| `X-Frame-Options` | `DENY` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` |
| `X-Powered-By` | absent (`null`) |

- **Private review & retired-film isolation (`HTTP 404`):**
  - `/film-player-review` → `404`
  - `/film-player-review?film=cherrapunji-meghalaya-gupta` → `404`
  - `/film-player-review?film=choora-ncf` → `404`
  - `/destinations/nonexistent` → `404`
  - `/states/nonexistent` → `404`
- **SEO & crawl controls:**
  - `/` canonical: `https://dzonga-five-treasures-infinite-indi.vercel.app`
  - `/films` canonical: `https://dzonga-five-treasures-infinite-indi.vercel.app/films`
  - `/sitemap.xml`: **`77` URLs** (`originSample`: `https://dzonga-five-treasures-infinite-indi.vercel.app/`, `hasFilms: true`, `hasReview: false`, `hasLivingAtlas: false`)
  - `/living-atlas`: `noindex: true`
  - `/robots.txt`: `User-Agent: *` / `Allow: /` / `Sitemap: https://dzonga-five-treasures-infinite-indi.vercel.app/sitemap.xml`

## 5. Live Browser Flows & Zero-Preload Player Check

Evidence in gitignored `.cache/phase11i-live/browser-report.json`:

- `consoleErrors: []`, `cspViolations: []`
- `homeHasFiveTreasures: true`, `homeHasFilmsBand: true`
- `exploreToLadakh: true`, `backToExplore: true`
- `livingAtlasMarkers: 108` (`36 × 3` map views)
- `filmsRows: 60`, `filmsIframesBeforePlay: 0`
- `zeroProviderBeforePlay: true` — zero external video-provider requests occurred before interaction; only the intentional Play click fetched `https://www.youtube-nocookie.com/embed/CsBmy8oJiLM`, and pressing `Escape` restored iframe count to `0`.
- `mobileHomeOverflow: false`, `mobileFilmsOverflow: false`

## 6. Live Cold-Cache Throttled Mobile Performance

Fresh incognito HTTPS runs (`390×844` Pixel 7 profile, `4×` CPU throttle, `1.6 Mbps`, `150 ms` RTT, `3` runs/route):

| Route | LCP Runs (ms) | Median LCP (ms) | CLS Runs | Max CLS |
| --- | --- | ---: | --- | ---: |
| `/` | `2956, 2620, 2652` | **`2,652 ms`** | `0, 0, 0` | `0.000` |
| `/explore` | `2060, 2156, 2192` | **`2,156 ms`** | `0, 0, 0` | `0.000` |
| `/films` | `1676, 1716, 1664` | **`1,676 ms`** | `0, 0, 0` | `0.000` |
| `/states/kerala` | `1608, 1648, 1352` | **`1,608 ms`** | `0, 0, 0` | `0.000` |
| `/destinations/ladakh` | `1832, 1808, 1592` | **`1,808 ms`** | `0, 0, 0` | `0.000` |

*Note: Synthetic cold-cache HTTPS lab figures include initial TLS/connection setup and are distinct from real-user Core Web Vitals (CrUX / field INP).*

## 7. Screenshot Review

Inspected directly under `.cache/phase11i-live/shots/`:

- `live-home-1440.png` — Manrope `800` headline, Unbounded wordmark, Pangong Tso hero, navigation, and bottom credit/coordinate bar render cleanly.
- `live-explore-1440.png` — Split Explore layout, Ladakh Expedition preview, credit line, and typography render cleanly.
- `live-atlas-1440.png` — Living Atlas 2D map displays all `36` markers with legible Ladakh tooltip and Pangong Tso backdrop.
- `live-home-390.png` — Mobile hero stacks cleanly with zero clipping or overflow.
- `live-films-390.png` — Mobile `/films` displays `60 FILMS · 36 REGIONS · 36 DESTINATIONS`, crisp Manrope `800` title, navigation links, all `3` decoded triptych plates, and visible cover credits.
- `live-films-1440.png` — Captured immediately after `load` during the opening entrance transition: `"India in Motion"` appears mid-opacity fade and secondary triptych plates 1–2 show dark placeholder tiles before completing decode/fade. This is a capture-timing observation (confirmed fully rendered in `live-films-390.png` and prior local builds), not a broken image.

## 8. Scope Disclosures & Known Limitations

- **Endpoint checks vs. live audiovisual screening:** Official endpoint verification (`60/60` `source=200 oembed=200` from Phase 11H, plus deferred embed mounting check on live `/films`) does **not** constitute full live audiovisual playback, caption accuracy, or sponsor screening across all 60 `owner-direct-authorization` films.
- **`/credits` aggregation gap (minor):** Four film-only Phase 11G.3 cover images are credited on `/films` next to their films but omitted from `/credits`; `meghalaya-cherrapunji-waterfall` is an unused legacy registry record.
- **Cold mobile `/` LCP (`2,652 ms`, `CLS 0.000`):** `152 ms` above the `2,500 ms` synthetic lab target under cold throttled HTTPS (`4×` CPU / `1.6 Mbps` / `150 ms` RTT). `/explore`, `/films`, `/states/kerala`, and `/destinations/ladakh` all finish comfortably under `2,200 ms` with `CLS 0.000`.
- **Desktop `/films` opening timing:** Optional future polish could tighten the hero entrance fade delay so `load`-instant views settle faster.
- **Inherited documented constraints:** Static `Content-Security-Policy` retains `'unsafe-inline'`; `lakshadweep-dweep-halva-20478946` and the Andhra Pradesh text-only food chapter remain documented culinary gaps; real-user Core Web Vitals (including INP) require post-launch field telemetry; manual screen-reader and physical-device QA remain open.

## 9. Recovery & Rollback Procedure

- **Preferred rollback (Git-driven):** Revert the offending commit on `main` (or inspect/restore from `.cache/phase11i-backup/dzonga-0392bbe.bundle`) and redeploy through the linked `irfanpc189/Dzango` `main` workflow so production stays reproducible.
- **Immediate Vercel rollback:** In Vercel Dashboard (`technodot/dzonga-five-treasures-infinite-india` → Deployments) or via `vercel rollback`, promote a previous `READY` deployment. Note that the prior three production deployments (`dpl_Cczky8CM4aLqSMyhsts4hXQJvvsQ` / `q9c3feaoe` on `cdbda81`, `bnmfjxh7j`, and `eojl5uqeg`) all ended in `ERROR` due to the now-resolved Switzer blocker; the last prior `READY` production deployment (`https://dzonga-five-treasures-infinite-india-cldbd83xb-technodot.vercel.app`) is `41d` old and predates Phase 9–11 work. Prefer Git revert + redeploy over rolling back `41d`.

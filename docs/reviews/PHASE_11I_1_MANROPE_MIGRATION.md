# Phase 11I.1 — Manrope Typography Migration

Migration from restricted **Switzer** (`ITF Free Font License 2.0`) to open-source, self-hosted variable **Manrope** (`SIL Open Font License 1.1`) on `main` (`C:\dev\DZONGA`), advancing from `0392bbe2b5b401df88840e880828742ff25ff246`.

> **Outcome:** Restricted-font provisioning, `prebuild` hash gates, and automatic Vercel Git build blockers are **permanently removed**. A clean Git checkout now builds end-to-end (`83/83` static pages + dynamic `ƒ /film-player-review`) with **zero** manual font provisioning and **zero** runtime Google Fonts requests.

## 1. Font Source, Integrity & Licensing

- **Upstream source:** `@fontsource-variable/manrope@5.3.2` (sourced from `https://github.com/google/fonts` / `https://github.com/googlefonts/manrope`, `v23`, `wght` axis `200–800`).
- **License:** **SIL Open Font License, Version 1.1** (`Copyright 2019 The Manrope Project Authors`), permitting commercial use, bundling, embedding, self-hosting, and redistribution inside Git repositories when accompanied by the copyright notice and license text.
- **Tracked files under `app/fonts/manrope/`:**
  - `manrope-latin-wght-normal.woff2` (`24,532 B`, `SHA-256: 8C2DEF024C1BF31AACF3624AE3C4D701269B4EC3DC765C04830839F0D36B2D9E`) — preloaded via `next/font/local` (`--font-manrope`), covers `U+0000-00FF` (incl. `Ö` in `DZÖNGA`), `–`, `—`, `’`, `“`, `”`, `…`, `↑`, `↓`, `°`, `×`, `·`.
  - `manrope-latin-ext-wght-normal.woff2` (`15,160 B`, `SHA-256: 2F7335119075B2079F1D882530BBC18728461612BF90743203D73A74A48F4D9B`) — `preload: false` via `next/font/local` (`--font-manrope-ext`), covers `ł` (`U+0142`, the sole Latin-Ext code point across `app/`, `components/`, `data/`, `lib/`).
  - `LICENSE.txt` (`4,386 B`, `SHA-256: 638BCD49DC65D44E9B7C427147ACE7929DCE7F1B51EA36C841C00C1FD500DF21`) — verbatim SIL OFL 1.1 notice.
- **Unbounded wordmark:** Preserved unchanged (`app/fonts/unbounded/unbounded-latin-600-normal.woff2`, SIL OFL 1.1).

## 2. Typography Tokens & Optical Adjustments

| Token / Role | Switzer (before) | Manrope (after) | Notes |
| --- | ---: | ---: | --- |
| `--type-hero` | `760` | **`800`** | Clean geometric ceiling of Manrope variable axis |
| `--type-title` | `700` | **`700`** | Identical `h1` line counts (`1L`) across all `21` views |
| `--type-section` | `650` | **`600`** | Also aligned stray `650` in `atlas.css`, `destination-template.css`, `explore.css`, `states.css` |
| `--type-chapter` | `560` | **`600`** | Crisp hierarchy step above body copy |
| `--type-body` | `400` | **`400`** | Reading rhythm preserved |
| `--type-ui` | `500` | **`500`** | Navigation & UI controls |
| `--type-caption` | `450` | **`450`** | Continuous axis weight within `400–500` |
| Fallback metrics | `98% / 25% / 9%` (`Switzer Fallback`) | **`106.6% / 30% / 0%`** (`Manrope Fallback`) | Passes Assam delayed-font geometry test (`<= 1 px` delta) |

Tracking (`--tracking-display: -.035em`, `--tracking-heading: -.025em`) and line heights required no overrides after visual inspection across all `21` viewport captures.

## 3. Removed Switzer Build Dependencies

- Removed `font:provision` and `prebuild` scripts from [package.json](../../package.json).
- Removed `scripts/fonts/check-switzer.mjs`, `scripts/fonts/provision-switzer.mjs`, and `scripts/fonts/switzer-integrity.mjs` (and empty `scripts/fonts/`).
- Removed Switzer binary paths from `.gitignore`.
- Moved the owner's local `Switzer-Variable.woff2` (`43,220 B`) and copy of `FFL.txt` out of tracked production assets into gitignored `_originals/fonts-archive/switzer/`.
- Removed `app/fonts/switzer/` from the repository.
- Marked [SWITZER_PRODUCTION_BUILD.md](../operations/SWITZER_PRODUCTION_BUILD.md) as **Historical — Superseded by Manrope** (retained intact for audit history).
- Updated [states.css](../../app/styles/states.css) comment and [phase9-10-regional.spec.ts](../../playwright/specs/phase9-10-regional.spec.ts) font-load assertion (`switzer` → `manrope`).

## 4. Visual Comparison & Screenshot Locations

Captured `21` Switzer BEFORE and `21` Manrope AFTER views (`1440×900`, `768×1024`, `390×844`) across `/`, `/explore`, `/states/kerala`, `/destinations/ladakh`, `/living-atlas`, `/films`, and `/credits`:

- **Before (Switzer):** `.cache/phase11i1/before/`
- **After (Manrope):** `.cache/phase11i1/after/`
- **Side-by-side comparison sheets:** `.cache/phase11i1/compare/compare-1440.png`, `compare-768.png`, `compare-390.png`
- **Parity results:** `0` horizontal overflow across all `21/21` views; identical `h1` line wrapping (`1→1`) across all `21/21` views; `unbounded` wordmark preserved everywhere. Subtle natural width variance (~3% wider lowercase) caused `"Andaman and Nicobar Islands"` on `credits-768` to wrap cleanly to 2 lines and Kerala intro copy on `390px` to wrap 1 line taller without crowding or clipping.

## 5. Clean Git Export Build & Technical Validation

- **Clean Git export build (`.cache/phase11i1/clean-export-test`, deleted after test):**
  - `manropeLatinInExport: true`, `manropeExtInExport: true`, `manropeLicenseInExport: true`
  - `switzerFontInExport: false`, `switzerScriptsInExport: false`, `envInExport: false`, `vercelInExport: false`
  - `noProvisionStepUsed: true`, `cleanBuildExit: 0`, **`83/83` routes**, `534` cleared images, `60` published films, `936` facts
  - Emitted fonts: `675812cc1bc8d273.p.woff2` (`manrope-latin`, preloaded), `0f19eb8be0f08d23.woff2` (`manrope-latin-ext`, lazy), `7c3fe48733ca263a-s.p.woff2` (`unbounded-600`, preloaded)
- **Static checks & audits:** `tsc=0`, `eslint=0`, `npm test` (`5/5`), `audit:images` (`534/534`, `0` errors, `0` warnings), `audit:facts` (`936`, `0` errors), `audit:publish` (`36`, `0` errors), `audit:films` (`60/60`, `0` errors), `credits:sync -- --dry-run` (`534` unchanged).
- **Security audits:** `npm audit --audit-level=low` (`0` vulnerabilities) and `npm audit --omit=dev --audit-level=low` (`0` vulnerabilities).
- **Dual production builds:** `BUILD_DEFAULT=0` (`.next`) & `BUILD_LOCAL=0` (`.cache/phase7-local`).
- **Fresh full Playwright suite (`DZONGA_FILM_REVIEW=0`, port `3082`):** **`123 passed, 7 skipped, 0 failed (5.2m)`** (incl. Assam delayed-font geometry check).
- **Opt-in review mock (`DZONGA_FILM_REVIEW=1`, port `3083`):** **`5 passed, 1 skipped (34.8s)`**.
- **Accessibility (`axe-core` WCAG A/AA):** **`0` violations** across all **`10/10` scans** (`/`, `/explore`, `/films`, `/states/kerala`, `/destinations/ladakh` at `1440×900` & `390×844`).
- **Throttled mobile lab performance (`390×844` Pixel 7, `4×` CPU, `1.6 Mbps`, `150 ms` RTT, `3` cache-cleared runs/route, `0` external requests):**

| Route | Runs (ms) | Median LCP (ms) | Max CLS |
| --- | --- | ---: | ---: |
| `/` | `4444, 1840, 1740` | **`1,840 ms`** | `0.000150` |
| `/explore` | `1344, 1332, 1368` | **`1,344 ms`** | `0.000521` |
| `/films` | `1208, 1112, 1012` | **`1,112 ms`** | `0.001607` |
| `/states/kerala` | `1104, 1204, 1160` | **`1,160 ms`** | `0.000848` |
| `/destinations/ladakh` | `1344, 1272, 1208` | **`1,272 ms`** | `0.000504` |

*(Run 1 of `/` includes the one-time local Next.js image-optimizer transcode on disk; runs 2 and 3 cleared browser cache and finished in `1,840 ms` / `1,740 ms`. Lab figures are distinct from real-user Core Web Vitals.)*

## 6. Deployment & Next Steps

- **Local preview server:** `http://127.0.0.1:3399` (`DZONGA_LOCAL_DIST=1`, `DZONGA_FILM_REVIEW=0`).
- **Impact on Phase 11I deployment:** With Manrope + SIL OFL 1.1 tracked in Git, **no font-provisioning step or license exception is needed for Vercel deployments.** Remaining owner-side Vercel settings before deployment remain:
  1. Set `NEXT_PUBLIC_SITE_URL` to `https://dzonga-five-treasures-infinite-indi.vercel.app` (or final custom domain).
  2. Align Vercel Project Settings Node.js Version (`26.x` → `24.x`).
  3. Push this commit to `origin/main` when approved and authorize Vercel deployment.
- **Limitations:** Same baseline Phase 11H notes apply (live playback/captions/sponsors on the `60` `owner-direct-authorization` films remain unviewed; static CSP retains `'unsafe-inline'`; Lakshadweep halva and AP text-only food chapter remain documented gaps).
- **Not performed:** No Git push, no Vercel deployment, no Phase 11J or Phase 12 work.

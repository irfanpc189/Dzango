# Phase 11J.2 — India in Motion: Cinematic Reimagination

Implemented on `main` (`C:\dev\DZONGA`) advancing from `484b89fd491d62eb32cd2fd15cf6ffe6bcbdae1d` following owner approval of the [Phase 11J.1 Nationwide Experience Audit](PHASE_11J_1_NATIONWIDE_EXPERIENCE_AUDIT.md).

> **Approval Gate 2 Status:** Local implementation and verification complete. **Preview:** `http://127.0.0.1:3399/films` (`DZONGA_LOCAL_DIST=1`, `DZONGA_FILM_REVIEW=0`). **No commit, push, deployment, or Phase 11J.3 edits performed.** Stop here for owner visual and interaction approval.

---

## 1. Resolved Audit Issues

| Issue ID | Before (Phase 11J.1) | After (Phase 11J.2) |
| --- | --- | --- |
| **J1-01** | `34,157 px` tall; double-rendered `1` featured + `59` unbalanced collection cards (`1 / 14 / 44`) + `60` ledger rows (`120` Play buttons, `60/60` duplicate images) | **`4,738 px`** initial desktop height (**`-86.1%`**); **1** full-bleed cinema hero + **1** unified progressive Screening Room (`18` initial cards, `"Load 18 more"` / `"Show all 59"`, `Gallery` ↔ `Index` toggle, **`0`** duplicate unfiltered cards, **`19`** initial Play buttons) |
| **J1-02** | `58/60` raw YouTube SEO titles (up to `101` chars, pipes, `4K`, hashtags, emojis) displayed at up to `66 px` and inside bold homepage prose | Added curated place-first **`displayTitle`** on all **`60/60`** records (max visible card title **`28` chars** in initial batch); verbatim original creator `title` preserved in `VideoObject` JSON-LD, search index, and `FilmScreening` modal (`Original title:`) |
| **J1-03** | Creator repeated `3×` and caption track list repeated `2×` with `"advertised track; unreviewed"` prose on every card | Deduplicated **`creditLine`** (`Film by X`), concise **`shortLanguage`**, and single **`captionBadge`**; full caption tracks & attribution retained cleanly inside `FilmScreening` footer |
| **J1-04** | Flash-then-hide GSAP opening regression (`opacity: 1` → **`0.1509, translateY(38.8 px)`** at `150 ms`) | **`opacity: 1`** at `domcontentloaded`, **`1`** at `160 ms`, **`1`** settled; subtle `scale` backdrop entrance, reversible `ScrollTrigger` parallax, and fine-pointer depth separation |
| **J1-20** | Opening triptych repeated `featured` cover immediately above `#featured-screening`; `HomeFilmsBand` repeated Nohkalikai Falls (`3×` on `/`) and called films `"documentaries"` | Single widescreen hero opening (`featured` not duplicated); obsidian **`HomeFilmsBand`** showcases a non-repeated 3-region filmstrip (**Rann of Kutch**, **Jodhpur**, **Lakshadweep Atolls**) with concise `displayTitle`s and `"60 cinematic travel films"` copy |
| **J1-26** | `60/60` film covers appended `"Editorial photograph."`; literal quotes around `"Beyond Frames Travel"` | Stripped mechanical `"Editorial photograph."` suffix across all `60` records and removed stray quotes around `Beyond Frames Travel` |

---

## 2. Architecture & Creative Execution

- **FORMAT by Obys × DZÖNGA cinema direction:** Full-bleed obsidian hero opening (`min-height: clamp(640px, 92svh, 920px)`) pairing sculptural upright Manrope `800` **`India in Motion`** typography on the left with the anchored featured film **`Meghalaya — Rain & Living Roots`** on the lower right (saffron accent kicker, clear `Play on YouTube` trigger, `Original source ↗`, cover credit, and guide link).
- **Spatial depth & motion (`FilmsArchiveMotion.tsx`):** Zero `opacity` hiding; smooth `1.055 → 1.0` hero backdrop arrival, bounded scroll-linked plane separation (`yPercent: 9` background vs `-10` foreground title), and gentle pointer-reactive micro-parallax strictly on fine pointers (bypassed on touch, `prefers-reduced-motion`, and `?motion=off`).
- **Unified Discovery (`FilmsIndexClient.tsx`):** Single hairline discovery bar (search across `displayTitle` + `originalTitle` + description + creator + region/destination, region dropdown, **`Gallery | Index`** view toggle, wrapping theme pills: `All`, `Landscapes`, `Culture`, `Heritage`, `Journeys`, `Craft`, `Food`, `Wildlife`), URL-synchronized query state (`q`, `category`, `region`, `view`), Back/Forward `popstate` support, active filter chips, and accessible empty state. Resetting filters preserves the user's selected layout (`Gallery` or `Index`).
- **Zero-duplicate unfiltered / complete filtered access:** Unfiltered views exclude the hero featured film (`59` archive records, `+1` featured above = `60` unique). Searching or filtering includes all `60` records. SSR `<Suspense fallback>` and `VideoObject` JSON-LD expose all `60` releases with verbatim creator titles.
- **Refined `FilmScreening.tsx` modal:** Preserves deferred `youtube-nocookie.com` iframe mount on click, `0` external requests before Play, single active player, `Escape`/Close button, focus restoration, `pagehide` unmount, and `12s` retry notice. Upgrades header/footer into a clean Screening Card displaying `displayTitle`, `Original title:`, `Captions:`, attribution, `Watch at the original source ↗`, and contextual guide link.
- **Unified `HomeFilmsBand.tsx` & inline `FilmChapter.tsx`:** Share the same typography, concise `displayTitle`, duration stamp, deduplicated `creditLine`, and sleek `Play on YouTube` button across `/`, all `36` destinations, and all `19` inline regional chapters.
- **Protected baseline untouched:** Zero edits to homepage hero/Pangong Tso, signature 5-panel intro, Idea, Featured Dispatches, Five Treasures, Regional Atlas, Explore, States, Living Atlas, or Credits.

---

## 3. Before vs. After Measurements

| Metric | Phase 11J.1 Baseline | Phase 11J.2 Result | Change |
| --- | ---: | ---: | ---: |
| `/films` desktop height (`1440×900`, Gallery) | `34,157 px` | **`4,738 px`** | **`-86.1%`** |
| `/films` desktop height (`1440×900`, Index) | — | `10,217 px` | `-70.1%` vs old |
| `/films` mobile height (`390×844`) | — | `10,175 px` (`0` overflow) | Clean single-col |
| Unfiltered duplicate film cards | `60 / 60` | **`0`** | Eliminated |
| Initial Play buttons rendered on `/films` | `120` | **`19`** (`1` + `18`) | `-84.2%` |
| Opening `#films-title` opacity (`0 / 160 ms / settled`) | `1 → 0.1509 → 1` | **`1 → 1 → 1`** | Fixed |
| Longest visible initial card title | `101` chars | **`28` chars** | Editorial |
| `/films` cold mobile LCP (`390×844`, `4×` CPU, `1.6 Mbps`, `150 ms` RTT, `3` runs) | `1,676 ms` (live HTTPS) | **`1,248 ms`** (`1136, 1248, 1584`) | `max CLS 0.000567` |
| `/` cold mobile LCP (same throttling, `3` runs) | `2,652 ms` (live HTTPS) | **`1,916 ms`** (`1980, 1876, 1916`) | `max CLS 0.000` |
| External requests before Play (`/films` & `/`) | `0` | **`0`** (`extBeforePlay: []`) | Preserved |
| Resources loaded (`/films` / `/`, final cold run) | — | `26` / `28` | Lean |

*Note: Local loopback lab measurements are distinct from live HTTPS and real-user Core Web Vitals.*

---

## 4. Visual Evidence (Gitignored)

- **Before (Phase 11J.1):** `.cache/phase11j1/shots/films-1440.png`, `films-featured-1440.png`, `films-collections-1440.png`, `films-ledger-1440.png`, `anomaly-films-opening-160ms-1440.png`, `home-films-band-1440.png`, `films-390.png`
- **After (Phase 11J.2 — all 12 inspected directly):** `.cache/phase11j2/shots/`
  - `films-hero-1440.png`, `films-opening-160ms-1440.png`, `films-archive-1440.png`, `films-index-view-1440.png`, `films-modal-1440.png`
  - `home-films-band-1440.png`, `home-films-band-390.png`
  - `dest-cherrapunji-film-1440.png`, `state-haryana-film-1440.png`
  - `films-hero-768.png`, `films-hero-390.png`, `films-archive-390.png`

---

## 5. Validation Summary

- **Static checks & audits:** `tsc --noEmit` (`0`), `eslint .` (`0`), `npm test` (`5/5` suites), `audit:images` (`534/534`, `0` errors, `0` warnings), `audit:facts` (`936`, `0` errors), `audit:publish` (`36`, `0` errors), `audit:films` (`60/60`, `0` errors).
- **Dual production builds:** `.cache/phase7-local` (`DZONGA_LOCAL_DIST=1`) and default `.next` both built cleanly (**`83/83` static pages + dynamic `ƒ /film-player-review`**). Removed non-default `quality={82}` prop from `/films` hero image to stay aligned with `next.config.mjs`.
- **Targeted Playwright suite:** **`21 passed, 7 skipped, 0 failed`** (`6/6` `phase11e-films-archive.spec.ts` [incl. 9-viewport sweep, no-JS 60-row fallback, `opacity >= 0.85` opening check, `Gallery`/`Index` toggle, URL persistence, deferred modal], `1/1` default `phase11b-films.spec.ts`, `2/2` active `phase11d1-documentaries.spec.ts`, `12/12` `phase8d1-homepage.spec.ts`).
  - *Note:* Initial run caught one test expectation where `Reset filters` properly kept `Index` view (`59` rows) instead of forcing `Gallery` (`18` rows); updated `phase11e-films-archive.spec.ts` to assert that behavior and verified switching back to `Gallery` restores `18`.

---

## 6. Recorded Owner Decisions for Phase 11J.3 *(Not Implemented Here)*

1. **Featured Dispatches (`/`):** Retain **Ladakh** and propose **Hampi** and **Varanasi** as replacements for Alleppey and Cherrapunji (verify existing licensed image suitability before final selection).
2. **Primary Navigation:** Add **Atlas** (`/living-atlas`) to desktop primary navigation, mobile menu overlay, and footer.
3. **Five Treasures (`/`):** Preserve existing interaction and choreography; correct **Food** imagery using authentic cuisine photography.
4. **Homepage Protected Elements:** Preserve the approved five-panel opening introduction and Pangong Tso hero.
5. **Bonus Photography Audit Catch (discovered during 11J.2 visual inspection):** `sikkim/sikkim-yamtham-valley-136873013.jpg` (used on `north-sikkim-lachung-gupta` film cover) has a small `"by angshuk"` signature watermark in the bottom-right corner — skipped for `HomeFilmsBand` and queued for replacement/review in Phase 11J.3 alongside Madurai's `"SHOT ON MI A2"` watermark.

---

## 7. Changed Files (`14` Modified + Docs)

- `data/films.ts` (`displayTitle` on all 60 records, cleaned captions & quotes)
- `lib/films-view.ts` (derived `displayTitle`, `originalTitle`, `creditLine`, `shortLanguage`, `captionBadge`, `pickHomeFilmStrip`)
- `app/films/page.tsx` (widescreen hero + unified archive + verbatim `VideoObject` JSON-LD)
- `components/features/films/FilmsIndexClient.tsx` (Gallery/Index toggle, progressive batching, zero unfiltered duplicates, chips)
- `components/features/films/FilmsArchiveMotion.tsx` (zero-flash entrance, scroll depth, fine-pointer micro-parallax)
- `components/features/films/FilmScreening.tsx` (enhanced Screening Card modal preserving original title, captions & attribution)
- `components/features/films/FilmChapter.tsx` (unified inline film chapter with refined hierarchy & `Play on YouTube`)
- `components/features/films/films-archive.css`, `components/features/films/film-chapter.css`
- `components/features/home/HomeFilmsBand.tsx`, `app/page.tsx` (`filmsBand` prop only)
- `playwright/specs/phase11e-films-archive.spec.ts`, `phase11b-films.spec.ts`, `phase11d1-documentaries.spec.ts`

## 8. Remaining Limitations

- All `60` films remain `owner-direct-authorization` (live footage, spoken audio, subtitle accuracy, and sponsor segments unviewed).
- Full consolidated 123-test Playwright run, `DZONGA_FILM_REVIEW=1` 60-film mock run, `axe-core` scan, and clean Git export build are scheduled for **Phase 11J.4**.
- Inline regional chapter photos still display Phase 11J.1 `"Web copy resized and recompressed."` caption text (seen above `Morni Hills` in `state-haryana-film-1440.png`) — queued for **Phase 11J.3 (`J1-11`)**.

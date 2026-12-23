# Phase 11E — India in Motion review

Dedicated public documentary archive launched at **`/films`** (`app/films/page.tsx`) using DZÖNGA’s approved **Switzer + Unbounded** typography and **Living Monograph** surface system (`--paper`, `--sand`, `--ink`, `--muted`, `--ivory`, `--green`, `--terracotta`, `--saffron`, `--blue`). Only the **6 verified, locally published documentaries** (`7` placements across `6` regions + `1` destination) are rendered or bundled; all **30 unpublished drafts** remain isolated behind `DZONGA_FILM_REVIEW=1`.

## Creative direction — Screening Ledger

- **Obsidian triptych opening:** Asymmetric 12-column grid pairing upright Switzer display type (*“India in Motion”*), concise editorial statement (*“A continent of stories, brought to life through film.”*), section jump links, and a 3-plate triptych of cleared published cover photographs with visible creator/license credits directly below and reversible scroll-linked depth layers (`FilmsArchiveMotion.tsx`).
- **Deterministic featured screening:** Highlights `choora-ncf` (priority list `choora-ncf`, `sohrai-murals-ichcap`, `sewn-boats-kerala` in `lib/films-view.ts`) inside a Sand band with `DocumentaryAperture`, full metadata (runtime, language, caption summary, creator, publisher, rights attribution), direct regional/destination monograph links, `Original source ↗`, and the deferred `FilmScreening` trigger.
- **Non-duplicate curated collections:** Splits the remaining five published releases cleanly into *Art & craftsmanship* (Paper band: `sewn-boats-kerala`, `mon-shugu-habitats-trust`, `sohrai-murals-ichcap`) and *Culture & communities* (Obsidian band: `sankirtana-unesco`, `buddhist-chanting-ladakh`) with zero card duplication and an empty-safe fallback bucket (`Landscapes, heritage & journeys`).
- **URL-synced editorial ledger index:** Search input (`?q=`), region selector (`?region=`), category pills (`?category=`), live `aria-live="polite"` result counter, `Reset filters`, empty state, and `popstate` synchronization (`FilmsIndexClient.tsx`), plus a complete server-rendered `<Suspense fallback>` ledger preserving all metadata, monograph links, and source links with JavaScript disabled.
- **Atlas bridge & site integration:** Closes on a Sand bridge back to `/living-atlas`, `/states`, and `/explore`. Added `Films` to `SiteHeader.tsx` (desktop bar, mobile menu overlay, `<noscript>` fallback) and `SiteFooter.tsx`, a subtle `Explore India in Motion ↗` continuation link in `FilmChapter.tsx` (`/films?region=<slug>`), and a restrained `HomeFilmsBand.tsx` section below Regional Atlas on `/` without modifying the approved hero, Idea section, Field Dispatches, Five Treasures, or Regional Atlas.
- **SEO & structured data:** Added `/films` to `app/sitemap.ts` (`77` total URLs) and emitted `CollectionPage` + **`6` `VideoObject` JSON-LD entries** strictly for verified, dated, embeddable published films using local cleared `thumbnailUrl`s and `youtube-nocookie.com/embed/<id>`.

> **Reference study transparency:** External reference sites (`FORMAT by Obys`, `Vita Travel`) were **not** re-opened or inspected live during this run. Design principles draw solely from DZÖNGA’s existing approved creative direction documents and the **Screening Ledger** treatment built on top of the locked Living Monograph system.

## Defects caught and resolved during validation

1. **Mobile `0.14055` CLS on `/films`:** Tracing identified `"Film index ↓"` wrapping onto line 2 at `390px` when `Switzer-Variable.woff2` replaced the Arial fallback. Tightening `.films-opening-anchors` spacing/font size and keeping links `nowrap` above `374px` reduced `/films` CLS to **`0.000637`**.
2. **Desktop rhythm polish:** Balanced `.films-opening-statement` to prevent a widow, set `grid-template-rows: 1fr 1fr` on `.films-triptych` so side plates align flush at the bottom, matched `.films-collection-card` caption heights on desktop, and prevented `"6 REGIONS"` wrapping on `.home-films-copy .eyebrow`.
3. **Mobile `360×800` / `320×640` horizontal overflow:** `.films-collection-grid` retained `repeat(12, minmax(0, 1fr))` with `gap: clamp(2rem, 4vw, 4rem)` below `1024px`, creating a `352px` minimum column-gap width (`11 × 32px`). Collapsing `.films-collection-grid` to `minmax(0, 1fr)` below `1024px` eliminated overflow across all 9 tested viewports (`1920..320`).
4. **No-JS selector strict-mode fix:** Scoped the Playwright no-JS check in `phase11e-films-archive.spec.ts` to `a.films-source-link[...]` so it verifies the visible link separately from the closed `<dialog>` footer link.

## Performance & accessibility verification (`2026-12-23`)

Measured on production build (`.cache/phase7-local`) with Pixel 7 emulation (`390×844`, `4×` CPU, `150ms` RTT, `1.6 Mbps`, cache disabled, `3` cold runs per route):

| Route | Before median LCP | After median LCP | Before max CLS | After max CLS | Provider reqs before Play |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/` | `1,712 ms` | `1,828 ms` | `0.000176` | `0.000176` | `0` |
| `/films` | *(new route)* | **`1,876 ms`** | *(new route)* | **`0.000637`** | `0` |
| `/states/lakshadweep` | `1,044 ms` | `1,028 ms` | `0.000335` | `0.000335` | `0` |
| `/destinations/agatti-island` | `1,208 ms` | `1,072 ms` | `0.000088` | `0.000088` | `0` |
| `/states/jharkhand` | `1,232 ms` | `1,092 ms` | `0.000073` | `0.000155` | `0` |

- **`axe-core` WCAG 2.0 A/AA:** `0` violations across `films-1440-resting`, `films-1440-modal`, `films-390-resting`, and `films-390-modal` (modal ran with `iframes: false` against mocked embed).
- **Responsive check:** All `9` viewports (`1920×1080`, `1440×900`, `1280×800`, `1024×768`, `768×1024`, `430×932`, `390×844`, `360×800`, `320×640`) passed with zero horizontal overflow.

## Local visual & motion evidence

Stored in gitignored `.cache/phase11e/`:
- Telemetry: `before-perf.json`, `after-perf.json`, `shots/evidence-report.json`.
- Desktop (`1440×900`) & mobile (`390×844`) PNGs: `films-opening-{1440,390}.png`, `films-featured-{1440,390}.png`, `films-craft-{1440,390}.png`, `films-communities-{1440,390}.png`, `films-index-{1440,390}.png`, `home-films-band-{1440,390}.png`.
- Controlled mock-provider screening videos: `films-mock-screening-1440.webm`, `films-mock-screening-390.webm`.

> **Mock vs. live playback disclaimer:** All automated screening tests and WebM recordings intercept `https://www.youtube-nocookie.com/**` with a local mock HTML document. They verify deferred mounting, focus handling, `Escape` dismissal, rapid switching, and cleanup — **not** live documentary playback, streaming availability, or caption rendering.

## Files added / updated for Phase 11E

- New: `lib/films-view.ts`, `app/films/page.tsx`, `components/features/films/FilmsArchiveMotion.tsx`, `components/features/films/FilmsIndexClient.tsx`, `components/features/films/films-archive.css`, `components/features/home/HomeFilmsBand.tsx`, `playwright/specs/phase11e-films-archive.spec.ts`.
- Updated: `app/page.tsx`, `app/sitemap.ts`, `components/features/home/HomeClient.tsx`, `components/ui/SiteHeader.tsx`, `components/ui/SiteFooter.tsx`, `components/features/films/FilmChapter.tsx`, `components/features/films/film-chapter.css`, `scripts/tests/test-phase5b.ts`.

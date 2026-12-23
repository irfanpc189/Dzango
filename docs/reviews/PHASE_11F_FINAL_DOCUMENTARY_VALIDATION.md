# Phase 11F — Final documentary validation

Final technical validation for DZÖNGA’s documentary system, maintenance workflow, **India in Motion** archive (`/films`), and nationwide draft staging (`data/films.ts`) on `main` in `C:\dev\DZONGA`.

> **Important status distinction:** All **engineering, isolation, accessibility, performance, and regression gates pass locally**. However, **Phase 11 is not closed as fully published**: **30 unpublished documentary drafts** remain strictly private pending mandatory owner live viewing and publication approval (held by the external YouTube playback issue reported `2026-12-23`). Zero unverified films were published.

## Exact documentary catalogue totals (`2026-12-23`)

Verified directly from `data/films.ts` (`npm run audit:films`: `36 records, 6 published, 0 errors`):

| Metric | Value | Breakdown |
| --- | ---: | --- |
| Total registry records | **36** | **`6` published**, **`30` unpublished drafts** (`11` Phase 11D.3 + `19` Phase 11D.4) |
| Original 36 Phase 11C leads | **36** | `4` published, `5` staged drafts, `23` deferred, `4` rejected |
| Institutional additions (11D.2–11D.4) | **27** | `2` published (11D.2) + `25` staged drafts (`7` in 11D.3 + `18` in 11D.4) |
| Public placements (live today) | **7** | `6` regions (`arunachal-pradesh`, `jharkhand`, `kerala`, `ladakh`, `lakshadweep`, `manipur`) + `1` destination (`agatti-island`) |
| Total placements (if all 30 pass) | **49** | `36` region links (**`35 / 36` unique regions**; only **Haryana** remains honestly open) + `13` destination links (`agatti-island`, `ajanta-ellora`, `amritsar`, `bodh-gaya`, `hampi`, `hyderabad`, `khajuraho`, `konark`, `madurai`, `old-delhi`, `old-goa`, `puducherry`, `spiti-valley`; `diu` unassigned pending depth check) |
| Providers & rights basis | **36** | `youtube: 36`, `provider-embed: 36` (all official institutional uploads) |
| Categories | **36** | `communities: 11`, `heritage: 9`, `wildlife: 6`, `craft: 3`, `food: 3`, `journeys: 2`, `landscape: 2` |
| Caption status | **36** | `verified: 5` (`2` English authored/manual + `3` auto-generated), `absent: 1` (`buddhist-chanting-ladakh`), `unknown: 30` (all drafts pending owner viewing) |
| Language status | — | `6` published films record verified narration/singing/chanting descriptions; `30` drafts explicitly flag languages under review until owner screening |

Single authoritative owner screening sheet for all 30 drafts: [Phase 11D.3 + 11D.4 consolidated owner verification](PHASE_11D_CONSOLIDATED_OWNER_VERIFICATION.md).

## Maintenance workflow & live official endpoint check

- Added read-only script `scripts/audits/check-films-health.ts` (`npm run films:check`, `-- --all` for drafts) and documented lifecycle procedures in [DOCUMENTARY_MAINTENANCE.md](../operations/DOCUMENTARY_MAINTENANCE.md).
- Live run (`2026-12-23`, unsandboxed): **`Checked 6 record(s), 0 issue(s)`** — all 6 published releases returned `source=200 oembed=200`:
  - `choora-ncf` (editorial short title `"Choora"` vs. YouTube upload title `"Choora | A Lakshadweep Ways Of Life Documentary | By Nature Conservation Foundation"` — expected)
  - `sewn-boats-kerala`
  - `mon-shugu-habitats-trust`
  - `sankirtana-unesco`
  - `buddhist-chanting-ladakh`
  - `sohrai-murals-ichcap`
- Note: `oEmbed` confirms public metadata and embed eligibility only — **not** live browser playback, subtitle tracks, or audio quality.

## Site-wide audits, security & build integrity

| Check | Result |
| --- | --- |
| `npm run audit:images` | **`530` total, `530` cleared, `0` errors, `0` warnings** (`cc0=18`, `public-domain=6`, `cc-by=88`, `cc-by-sa=418`, `ai-generated=0`) |
| `npm run audit:facts` | **`936` facts, `0` errors** |
| `npm run audit:publish` | **`36` published destinations, `0` errors** (`0` destination drafts) |
| `npm run audit:films` | **`36` records, `6` published, `0` errors** |
| `npm run credits:sync -- --dry-run` | `530` unchanged (see live run output) |
| `npx tsc --noEmit` & `next build` TypeScript | `0` errors |
| `npm run lint` | `0` errors *(pre-existing `HeroMotionLab.tsx` warning unchanged)* |
| `npm test` | `5/5` suites passed (`audit-facts`, `altitude`, `image-pipeline`, `phase5b` updated for `5 + 36 + 36` sitemap + `/films`, `films`) |
| `npm audit --omit=dev --audit-level=moderate` | **`found 0 vulnerabilities`** |
| Dual production builds (`.next` & `.cache/phase7-local`) | **`83/83` static routes + dynamic `ƒ /film-player-review`** (`BUILD_DEFAULT=0`, `BUILD_LOCAL=0`) |
| Sitemap (`app/sitemap.ts`) | **`77` URLs** (`5` core including `/films` + `36` destinations + `36` states) |

## End-to-end Playwright regression results (`2026-12-23`)

Executed via `.cache/phase11e/run-verify.cjs` against the rebuilt `.cache/phase7-local` production bundle:

- **Default production suite (`DZONGA_FILM_REVIEW=0`, port `3082`):** **`131 passed, 4 skipped (5.5m)`**
  - Verifies `/films` published-only rendering, `VideoObject` JSON-LD count (`6`), zero `videoId`/title leakage across all `30` drafts, `/sitemap.xml` inclusion, URL-synced search/category/region filters, empty state/reset, global header/homepage/regional continuation links, deferred mock modal/keyboard/`Escape`/focus restore/rapid switching/route cleanup, all `9` responsive viewports (`1920..320`) with zero overflow, and full script-disabled access.
  - Verifies HTTP `404` for `/film-player-review` and all `36` `?film=` URLs on default builds.
  - Verifies all previously approved experiences remain intact: homepage opening & Five Treasures, `home-return` geometry across desktop viewports, Explore preview cut, Living Atlas (`36` sites / `72` lens targets), all `36` regional monographs (`14` categories & `9+` photos each), all `36` published destinations, Credits attribution, and smooth anchor navigation.
- **Opt-in mock review suite (`DZONGA_FILM_REVIEW=1`, port `3083`):** **`4 passed, 1 skipped (45.4s)`**
  - Verifies decoded cleared covers and exact deferred `youtube-nocookie.com/embed/<videoId>` mounting/unmounting across **all `36` registry records**, plus desktop/mobile modal lifecycle and stalled-provider retry/dismissal under reduced motion.

## Inherited `film-chapter.css` stat-cache note

Prior to Phase 11E, `components/features/films/film-chapter.css` appeared as `M` in `git status` despite an empty `git diff` (`73` identical `LF` lines, `i/lf w/lf`, identical SHA-256 `02e7c9eeb435b027b9372a6d89aa6fb6615a62eb6396dd6461450371714506f7` — Windows `autocrlf` index stat-cache mismatch). Phase 11E then intentionally added the `.film-chapter__archive-link` block (`+12` lines) to `film-chapter.css`, which is included in this checkpoint.

## Remaining limitations & manual checks required before Phase 11 closure / launch

1. **Mandatory owner screening of 30 unpublished drafts:** Blocked externally by the YouTube/embed playback issue reported `2026-12-23`. Once normal playback resumes, screen Batch A + Batch B in [PHASE_11D_CONSOLIDATED_OWNER_VERIFICATION.md](PHASE_11D_CONSOLIDATED_OWNER_VERIFICATION.md) to verify live audio, spoken languages, authored vs. auto-generated captions, archival disclaimers, and destination depth before promoting any draft.
2. **Haryana documentary gap (`1 / 36` regions):** Honestly left uncovered until an institutional, non-fiction, non-coaching documentary surfaces. Do **not** open Phase 11D.5 merely to chase quotas.
3. **Mock vs. live playback:** Automated Playwright runs verify lifecycle, isolation, keyboard controls, and cleanup via mocked iframes only. Live playback remains unverified for all 30 drafts and re-checks are recommended for the 6 published films once playback recovers.
4. **Manual assistive-technology & physical-device QA:** Screen-reader traversal (NVDA/VoiceOver), real mobile touch inertia, iOS/Android viewport chrome behavior, and live network playback remain manual pre-launch checks.
5. **External deployment prerequisites:** Push, Vercel deployment, security clearance, and live third-party advisory/permit/schedule verification remain separate from this local checkpoint.

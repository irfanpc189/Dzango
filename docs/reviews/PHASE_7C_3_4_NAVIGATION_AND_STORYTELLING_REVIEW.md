# DZÖNGA — Phase 7C.3 + 7C.4 Review & `/credits` Header Fix

**Branch:** `main`
**Baseline checkpoint:** `152883e6079cd7c19a5762eaa2df18bd7f0497c9` (Phase 8D.1R approved homepage + Phase 7C.2F design/motion freeze)
**Recovery backup:** `.cache/phase7c34-recovery-backup/` (`repo.bundle` verified `okay` at `152883e`, `status.txt`, `tracked.patch`, `manifest.sha256`)

---

## 1. `/credits` Header Defect Fix (from Phase 7C.2F)

### Root Cause
`app/credits/page.tsx` used `className="destination-hero dark credits-hero"` alongside `<SiteHeader variant="overlay" />`. Because `.destination-hero` in `styles/destination.css` is a light-mode grid lacking overlay top clearance, `"IMAGE CREDITS"` rendered at `x = 0` in dark `--green` on `--obsidian` (`#181B1A`)—overlapping the `DZÖNGA` wordmark on `390px` mobile—and `"Made with care."` rendered in dark `--ink` (`#181B1A`) on `#181B1A`.

### Fix Applied
- `app/credits/page.tsx`: Replaced `.destination-hero` with dedicated `<header className="credits-hero dark"><div className="credits-hero-inner">...</div></header>`.
- `app/globals.css`: Added `.credits-hero`, `.credits-hero-inner`, `.credits-hero .eyebrow` (`color: var(--sand)`), and `.credits-hero h1` (`color: var(--ivory)`, `rgb(245, 239, 228)` on `rgb(24, 27, 26)`) with `padding-top: clamp(112px, 14vw, 152px)` to clear the overlay header cleanly on desktop and mobile.

### Browser Verification (`http://localhost:3295/credits`)
- **Desktop (`1440×900`):** `"Made with care."` renders in ivory (`rgb(245, 239, 228)`) on obsidian (`rgb(24, 27, 26)`), `eyebrowTop: 152px`, `eyebrowLeft: 79.19px`, `overflow: false`.
- **Mobile (`390×844`):** `eyebrowTop: 112px`, `overlapsWordmark: false`, `overflow: false`, crisp contrast and gutter alignment confirmed visually via screenshots.

---

## 2. Phase 7C.3 — Global Navigation Verification

Verified in production build (`DZONGA_LOCAL_DIST=1`, `next start -p 3295` and `scripts/test-production-browser.ps1 -Port 3240`) with zero layout/animation redesign:
- **Public routes (`1440×900` & `390×844`):** `/`, `/explore`, `/living-atlas`, `/states`, `/states/kerala`, `/destinations/ladakh`, `/destinations/alleppey`, `/destinations/cherrapunji`, `/credits` all returned HTTP `200`, zero console errors, zero page errors, zero failed network requests, and `overflow: false`.
- **Mobile menu (`390×844`):** Toggle updates `aria-expanded` (`false` → `true`), `Escape` closes menu (`false`) and clears locks.
- **Smooth anchor navigation & keyboard focus:** Verified `#main-content` skip/anchor scroll (`scrollY: 76`), chapter anchors, `Tab` focusability, and Playwright anchor specs (interruptible pointer/touch scroll, instant `reduced-motion` fallback).
- **Explore shared-photo passage & history restoration:** `/explore?q=Ladakh` → `/destinations/ladakh` → Browser `Back` restores `q=Ladakh` and scroll position → `Forward` returns to `/destinations/ladakh`.
- **Reduced motion, 404, rapid navigation:** Under `prefers-reduced-motion: reduce`, Ladakh hero H1 resolves at `opacity: 1`; `/nonexistent-route-7c34` returns HTTP `404` with `"This place is not on the map yet."`; rapid multi-route navigation completes cleanly with zero `pageErrors`.

---

## 3. Phase 7C.4 — Published Destination Storytelling Enrichment

Enriched all three currently published destinations in `data/destinations.ts` inside the existing `Destination` schema (`whyVisit`, `editorial.thingsToDo`, `editorial.stayAndEat`, `editorial.travellerNotes`, `editorial.nearby` blurbs) and recorded all newly introduced factual claims in each destination's `facts` registry (`heritage`, `agriculture`, `culture`, `ecology`, `cuisine`), preserving all `status: 'published'` flags (no drafts published), 109 cleared photographs, credits, and existing logistics facts:

- **Ladakh (`ladakh`):** Expanded `whyVisit` (2 paragraphs) covering the Namgyal dynasty, King Sengge Namgyal’s 17th-century nine-storey Leh Palace, Indus valley monasteries (Thiksey, Hemis, Alchi), irrigated *nas* (barley) & *chuli* (apricot) oases, Khardung La (`5,359 m`), Pangong Tso, and Changthang/Hanle dark skies; enriched `thingsToDo`, `stayAndEat` (*Skyu*, *Chhutagi*, *Chhurpi*, *Thukpa*, *Momos*, *Gur-gur chai & Khambir*), and `travellerNotes`. Added 4 audited facts (`heritage`, `agriculture`, `ecology`, `cuisine`; `lastVerified: 2026-12-14`).
- **Alleppey (`alleppey`):** Expanded `whyVisit` (2 paragraphs) covering Kuttanad’s FAO GIAHS-recognized (2013) below-sea-level polder rice farming (`0.6 to 2.2 metres` below Mean Sea Level, *Puncha Vayal*), Kerala’s “Golden Fiber” coir retting/spinning heritage and International Coir Museum, Alappuzha Lighthouse (`1862`), coir-stitched *kettuvallam* barges, Punnamada Lake’s Nehru Trophy *Vallam Kali* (`1952`, *Chundan Vallam* snake boats), and SWTD water-bus life; synchronized `editorial` and top-level `practicalGuide`, `stayAndEat`, and `travellerNotes`. Added 4 audited facts (`agriculture`, `heritage`, `culture`, `cuisine`; `lastVerified: 2026-12-14`).
- **Cherrapunji (`cherrapunji`):** Expanded `whyVisit` (2 paragraphs) covering *Sohra* (“land of oranges”), Khasi matrilineal lineage (*Ka Khadduh*), sacred groves (*Law Kyntang*), and *Jingkieng Jri* (*Ficus elastica* living root bridges guided through hollowed betel-nut trunks over `10 to 30 years`, Nongriat Umshiang Double-Decker Bridge); enriched `thingsToDo` (Nohkalikai, Wei Sawdong, Mawsmai/Arwah karst caves) and added `stayAndEat` (*Jadoh*, *Dohneiiong*, *Tungrymbai*, *Pumaloi & Pu Tharo*) and `travellerNotes` (sacred grove & root stewardship, plastic-free trails, monsoon safety). Added 4 audited facts (`heritage`, `culture`, `ecology`, `cuisine`; `lastVerified: 2026-12-14`).

### Authoritative Research Sources Recorded in `data/destinations.ts`
- **Ladakh:** `https://en.wikipedia.org/wiki/Leh_Palace`, `https://en.wikipedia.org/wiki/Alchi_Monastery`, `https://en.wikipedia.org/wiki/Ladakh`, `https://en.wikipedia.org/wiki/Hanle,_Ladakh`, `https://en.wikipedia.org/wiki/Ladakhi_cuisine` (alongside existing `https://en.wikipedia.org/wiki/Khardung_La` for `5,359 m` / `about 3,500 m`).
- **Alleppey:** `https://www.fao.org/giahs/giahsaroundtheworld/designated-sites/asia-and-the-pacific/kuttanad-below-sea-level-farming-system/en/`, `https://en.wikipedia.org/wiki/Alappuzha_Lighthouse`, `https://en.wikipedia.org/wiki/Kettuvallam`, `https://en.wikipedia.org/wiki/International_Coir_Museum`, `https://en.wikipedia.org/wiki/Nehru_Trophy_Boat_Race`, `https://en.wikipedia.org/wiki/Cuisine_of_Kerala`.
- **Cherrapunji:** `https://whc.unesco.org/en/tentativelists/6606/`, `https://en.wikipedia.org/wiki/Cherrapunji`, `https://en.wikipedia.org/wiki/Khasi_people`.

### Content Integrity & Responsive Layout Closure
- **Prose corrections applied:** Tightened Kuttanad below-sea-level elevation in `alleppey.whyVisit` from `0.5 to 2 metres` to `0.6 to 2.2 metres` (matching FAO GIAHS) and *Jingkieng Jri* root bridge maturation in `cherrapunji.whyVisit` from `15 to 25 years` to `10 to 30 years` (matching UNESCO Tentative List / Meghalaya sources).
- **Responsive clipping & overflow verification (`http://localhost:3296`):** Verified `/destinations/ladakh`, `/destinations/alleppey`, and `/destinations/cherrapunji` at `1440×900`, `768×1024`, and `390×844` — `status: 200`, `docOverflow: false`, `clippedCount: 0`, `whyCount: 2`, `consoleErrors: []`, `pageErrors: []` across all 9 viewport-route checks.

---

## 4. Verification Summary

- `npx tsc --noEmit`: **0 errors**
- `npm run lint`: **0 errors** (1 pre-existing warning in `app/hero-lab/HeroMotionLab.tsx`)
- `npm test` (`test:audit-facts`, `test:altitude`, `test:image-pipeline`, `test:phase5b`): **All passed**
- `npm run audit:images`: **109 total, 109 cleared, 0 errors, 0 warnings**
- `npm run audit:facts`: **185 facts, 0 errors** (increased from 173 with 12 newly registered cultural/heritage/agricultural/ecological/culinary facts)
- `npm run audit:publish`: **3 published destinations, 0 errors**
- `npm run credits:sync -- --dry-run`: **Unchanged 109, Changed: no**
- `$env:DZONGA_LOCAL_DIST = '1'; npm run build`: **Passed (50/50 static pages generated)**
- `powershell -ExecutionPolicy Bypass -File scripts/test-production-browser.ps1 -Port 3240`: **52/52 passed** (log: `.cache/phase7c34-e2e.log`)
- `git diff --check`: **Passed**

## 5. Remaining Limitations (for Phase 9)
- **Source-quality limitation:** Several newly registered `heritage`, `agriculture`, `culture`, `ecology`, and `cuisine` facts rely on secondary encyclopaedic sources (Wikipedia) rather than primary academic, ASI, state tourism board, or official government publications; Phase 9 should upgrade these citations to primary authoritative sources where available.
- **Draft catalogue:** 33 destinations remain in `draft` status (preserved per Phase 7C.4 scope); 3 destinations (`ladakh`, `alleppey`, `cherrapunji`) are published.

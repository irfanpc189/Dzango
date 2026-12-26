# DZÖNGA — Project Context & Engineering Handoff

- **Generated:** `2026-12-02` *(Updated: `2026-12-09` for Phase 6B Living Monograph Design System & Editorial Templates)*
- **Authoritative Repository Root:** `C:\dev\DZONGA` (Git branch: `main`, upstream `origin/main`)
- **Base Commit (`HEAD`):** Phase 6B checkpoint building on `2c7f235`

> **Important Directory Warning:** A stale, non-Git snapshot of the project exists at `%USERPROFILE%\OneDrive\Desktop\DZONGA` (files last modified `2026-11-11`, lacking `.git/`, `lib/`, [MOTION.md](docs/architecture/MOTION.md), and Wave 1–3 work). **Do NOT work in the Desktop copy.** All active development, Git history, audits, and builds live strictly in `C:\dev\DZONGA`.

---

## 1. Project Overview

### What DZÖNGA Is
**DZÖNGA** ("Five treasures. Infinite India.") is an editorial destination atlas and cultural travel platform for India built with Next.js 14 (App Router) and TypeScript. It organizes places across all 28 Indian states and 8 union territories (36 regions total) into one curated showcase per state/UT.

### Purpose
To help travellers understand a place deeply before visiting—pairing atmospheric, unhurried editorial writing with rigorously sourced, date-verified practical logistics (seasons, airports, railheads, road access, permits, altitude/acclimatisation, lodging/food types, and local etiquette).

### Target Audience
Curious, unhurried travellers seeking cultural context, regional depth, and trustworthy planning information across India—rather than generic listicles, crowd-sourced reviews, or ad-heavy itinerary aggregators.

### Core Concept & Identity
- **Tagline:** *"Five treasures. Infinite India."* / *"Not a checklist. A deeper way in."*
- **The Five Treasures:** Every destination is tagged across five thematic lenses:
  1. `places` (Places)
  2. `culture` (Culture)
  3. `food` (Food)
  4. `nature` (Nature)
  5. `stories` (Stories)
- **Complete Geographic Scaffolding:** `data/states.ts` defines all 36 Indian states and union territories, each mapped 1:1 to a seeded destination ID in `data/destinations.ts` (3 published + 33 draft at `HEAD`).

### What Makes the Project Different
1. **Hard Fact-Verification Gates:** Every logistics fact in `data/destinations.ts` must carry explicit `https://` `sources` (`label` + `url`) and a `lastVerified` (`YYYY-MM-DD`) date. Automated audit scripts fail the build if sources are missing, non-HTTPS, invalidly dated, or if `bestSeason.months` contains invalid values.
2. **Hard Image-Provenance Gates:** No remote image URLs (`http://`/`https://` or Pinterest scrapes) are permitted in app/component/data code or CSS. Every displayed photo must exist locally under `public/destination/` and be explicitly cleared with creator, license type, `licenseUrl`, `sourceUrl`, and descriptive `alt` text in `data/images.ts`.
3. **Zero Fabricated Data Policy:** Unverified details (such as fluctuating entry fees, ticket prices, or contested permit rules) are deliberately omitted or flagged with explicit uncertainty notes directing readers to official portals.
4. **Restrained Editorial Motion:** Calm reading zones are protected from scroll-scrubbing and distracting continuous motion, with a first-class `?motion=off` + `prefers-reduced-motion: reduce` static fallback.

---

## 2. Product Vision

### Long-Term Vision
Build a complete, high-craft digital treasury covering all 36 Indian states and union territories with verified travel data, cleared photography, regional cultural context, and editorial guides rolled out systematically in development waves.

### User Experience Goals
- **Editorial Dignity:** Magazine/print-like pacing with generous whitespace, calm typography, and clear visual hierarchy.
- **Honesty & Provenance:** Every photo displays creator and license credits; every travel fact displays its last-verified month/year and expandable source links (`<details><summary>Sources</summary>`).
- **Predictable Discovery:** Fast, URL-synced filtering on `/explore` by State/UT, Treasure tag, and travel Month, ensuring destinations without sourced `months` data are transparently excluded when filtering by month.
- **Universal Accessibility:** Full keyboard navigation, focus trapping in modals, 44px minimum interactive touch targets, touch-safe hover states, and complete static legibility when motion is reduced or disabled.

### Editorial Philosophy
- Literary but restrained prose ("written to help you understand a place before you go").
- No invented coordinates, prices, statistics, or superlative fluff.
- Explicit source transparency: prefer official government tourism portals (state tourism boards, district NIC portals, Incredible India, ASI) over unverified travel blogs.
- Where sources conflict or rules fluctuate (e.g., Ladakh ILP/green fees, Meghalaya virtual ILP, Kutch Rann Utsav dates/fees), state the uncertainty explicitly rather than guessing.

---

## 3. Design System & UI Direction

### Visual Style
Editorial print minimalism paired with subtle regional warmth: crisp white reading canvases alternating with warm sand bands and deep charcoal dark sections, thin hairline rules (`1px solid var(--line)`), italicized serif emphasis, and uppercase tracked micro-labels.

### Colors (`app/globals.css`)
Defined as CSS custom properties on `:root` and overridden inside `.dark`:

| Token | Light Mode (`:root`) | Dark Mode (`.dark`) | Usage |
|---|---|---|---|
| `--white` | `#FFFFFF` | `#FFFFFF` | Primary light background & dark-mode foreground text |
| `--charcoal` (`--ink`) | `#202525` | `#202525` | Primary ink & dark-section background |
| `--green` | `#2F6B4F` | `#4EAA7C` | Links, section rules, focus outlines, accents |
| `--blue` | `#A9D6E5` | `#A9D6E5` | Soft gradient washes & `places` treasure token |
| `--saffron` | `#E9A23B` | `#E9A23B` | Highlights, arrows, `food` treasure token |
| `--terracotta` | `#B8553A` | `#E07A5F` | Draft badges, card tags, `culture` treasure token |
| `--sand` | `#F2E8D5` | `#F2E8D5` | Alternating section backgrounds (`why`, `stay-eat`, `practical-card`) |
| `--line` | `rgba(32, 37, 37, 0.16)` | `rgba(255, 255, 255, 0.16)` | Hairline borders and dividers |

Treasure indicator tokens:
- `--treasure-places: var(--blue)`
- `--treasure-culture: var(--terracotta)`
- `--treasure-food: var(--saffron)`
- `--treasure-nature: var(--green)`
- `--treasure-stories: var(--charcoal)` (light) / `var(--white)` (dark)

### Typography (`app/layout.tsx` via `next/font/local`)

**Manrope** (SIL Open Font License 1.1, `@fontsource-variable/manrope@5.3.2`) is the approved primary typeface, self-hosted in `app/fonts/manrope/` as upright variable WOFF2 (`200–800`, `latin` preloaded + `latin-ext` lazy + `LICENSE.txt`). `--font-sans` is the shared stack. Unbounded 600 is reserved for the existing `.wordmark` at 18 px, with its original tracking, underline and terracotta dot.

Use `800` for cinematic hero headlines, `700` for page titles, `600` for section and chapter headings, `400` for paragraphs, `500` for navigation and `450` for captions and metadata. Use measured weight differences for inline emphasis and keep the typography upright. Mobile headings use a dedicated responsive scale. Content, media frames and layout spacing keep their existing grid. *(Migrated from Switzer in Phase 11I.1; no manual font provisioning is required.)*

### Layout Principles
- **Generous viewport-scaled section padding:** `10vw`–`13vw` desktop padding; `22vw 7vw` / `14vw–24vw 7vw` mobile padding.
- **12-Column Editorial Grid (`.idea-grid`):** Section eyebrow + counter aligned on baseline (`.idea-topline`), headline spanning 8 columns, copy spanning 5 columns below, portrait image (`aspect-ratio: 3/4`) spanning columns 9–12 across 2 rows with visible creator/license `<figcaption>`.
- **Destination Section Grids:**
  - `.facts-grid`: One desktop column per visible quick fact. Verified facts and guide groups use up to two columns.
  - `.practical-grid`: 2-column grid of `.practical-card` panels.
  - `.stay-eat-grid`: Responsive auto-fit grid (`minmax(280px, 1fr)`).
  - `.traveller-notes-grid`: Numbered 3-column rows (`60px 180px 1fr`, collapsing cleanly on mobile).
  - `.explore-layout`: A 240 px sticky, independently scrolling desktop filter panel and alternating Expedition results. Below 1024 px, filters use the existing disclosure.

### Animation & Motion ([MOTION.md](docs/architecture/MOTION.md), [MOTION_AUDIT.md](docs/research/MOTION_AUDIT.md), `lib/motion.ts`)
- [MOTION.md](docs/architecture/MOTION.md) is the current motion specification. [MOTION_AUDIT.md](docs/research/MOTION_AUDIT.md) records the historical Phase 0 audit. `lib/motion.ts` defines shared feedback, editorial and cinematic tokens.
- `MotionProvider.tsx` owns preference handling and a single Lenis instance on enabled fine pointers. Lenis schedules frames during wheel interpolation and synchronizes ScrollTrigger through its scroll callback. Touch devices retain native scrolling.
- `useMotionEffects.ts` owns component-scoped GSAP effects. Dense editorial passages stay static during reading. Separate clipping boundaries and moving photo layers, and revert animations on route or preference changes.
- `?motion=off` persists for the session, `?motion=on` clears the override and the OS reduced-motion preference takes precedence. The application preserves the homepage’s server-rendered reading order and chapter anchors without JavaScript.

### Responsive Design
- Mobile breakpoint `@media (max-width: 767px)` (plus `800px` and `480px` in `app/explore.css`).
- Tested for `390px` viewport width with zero horizontal overflow: `.idea-grid` stacks as flex column, `.practical-grid` / `.gallery-grid` / `.nearby-grid` / `.state-grid` / `.credits-grid` / `.explore-grid` collapse to single column, `.cards` becomes a horizontal scroll strip on mobile, `.traveller-note-card` shifts to 2-column numbered rows, and `.nav-right > a` hides leaving the menu trigger.

### Accessibility Requirements
- Minimum `44px` interactive height on `.idea-cta`, `.idea-pill`, `.explore-layout button`, `.explore-empty button`.
- Explicit `:focus-visible` outlines (`2px solid var(--green)` or `var(--charcoal)`, `outline-offset: 4px–6px`).
- Accessible Lightbox modal in `DestinationPage.tsx`: `role="dialog"`, `aria-modal="true"`, `main` marked `inert`, `Escape` / `ArrowLeft` / `ArrowRight` keyboard handlers, `Tab`/`Shift+Tab` focus trap, restores focus to opener button on close, locks/unlocks `window.__lenis`.
- `aria-live="polite"` region on Explore filter result count.
- `.intro` overlay uses `pointer-events: none` (with `pointer-events: auto` on `.skip`) and transfers focus to `#top` on completion or skip.

### Design Decisions Already Made
- Replaced early experimental gradient overrides (`app/v1-colors.css`, deleted in `c2724a8`) with flat token variables in `app/globals.css`.
- Removed rotating circular badge, 3-dot timeline, and vertical bar from "The Idea" section (`components/home/IdeaSection.tsx`).
- Kept `SplitHeading` (`components/destination/Primitives.tsx`) as a static fragment wrapper `<>{children}</>` to protect editorial calm.
- Styled draft destinations visibly in development via `.draft-badge` (terracotta badge) while excluding drafts entirely from production static builds.

### Things That Must NOT Be Changed Without Approval
- Palette tokens, the Switzer type system, the Unbounded wordmark, and light/dark `.dark` contracts.
- `components/destination/Primitives.tsx` (`Reveal` / `SplitHeading`) behavior and `MotionProvider.tsx` `?motion=off` contract.
- Calm reading zones policy (no scroll-scrubbing, no continuous motion).
- Fact provenance schema (`sources`, `lastVerified`) and image audit rules (`audit-images.ts`, `audit-publish.ts`).
- Production filtering (`status === 'published'` gate in `generateStaticParams`, `DestinationRoute`, `ExplorePage`, `StatePage`, and homepage `featuredDestinations`).

---

## 4. Technology Stack

| Layer | Technology / Package | Exact Version (`package.json`) | Notes |
|---|---|---|---|
| **Framework** | `next` (App Router) | `^14.2.5` (`14.2.35` installed per build logs) | Static Site Generation (`SSG`) for `/destinations/[id]` & `/states/[slug]`; client interactivity for `/` & `/explore` |
| **UI Library** | `react`, `react-dom` | `^18.3.1` | React 18; `createPortal` used for Gallery lightbox |
| **Language** | `typescript` | `^5.5.4` | `strict: true`, `noEmit: true`, `moduleResolution: "bundler"` |
| **Styling** | Vanilla CSS (`app/*.css`) | Native | 9 modular CSS files imported via `app/layout.tsx` (no Tailwind / CSS-in-JS) |
| **Fonts** | `next/font/local` | Built into Next.js | Switzer variable upright and Unbounded 600 for the wordmark |
| **Animation** | `gsap` (`ScrollTrigger`), `lenis` | `gsap ^3.13.0`, `lenis ^1.3.4` | Single Lenis + GSAP ticker setup |
| **Data & Content** | TypeScript modules (`data/*.ts`), CSV, JSON | Native | `data/destinations.ts`, `data/states.ts`, `data/images.ts`, `data/seed/destinations.csv`, `image-credits.csv` |
| **Image Handling** | `next/image` via `RegistryImage` | Built into Next 14 | Local assets in `public/destination/` only; dev missing-image placeholder |
| **Script Runner** | `tsx` | `^4.23.15` | Executes all audit, seed, and credit CLI scripts in `scripts/` |
| **Linting** | `eslint`, `eslint-config-next` | `^8.57.1`, `^14.2.5` | Configured via `.eslintrc.json` (`extends: next/core-web-vitals`) |
| **Type Defs** | `@types/node`, `@types/react`, `@types/react-dom` | `^20.14.12`, `^18.3.3`, `^18.3.0` | — |

*(Note: No `next.config.js`/`mjs`/`ts`, Tailwind config, testing framework like Jest/Playwright, or backend database exists in the repository.)*

---

## 5. Project Architecture

### Historical directory snapshot

For the current layout, use the [repository map](docs/architecture/REPOSITORY_STRUCTURE.md). The tree below is retained as an early development record.
```text
DZONGA/
├── app/
│   ├── layout.tsx                  # Root layout: Google Fonts, CSS imports, MotionProvider
│   ├── page.tsx                    # Homepage: Intro overlay, Nav, Menu overlay, Hero, IdeaSection, Featured Cards, Treasures, Footer
│   ├── credits/page.tsx            # /credits route rendering all registered images + creator/license links
│   ├── explore/page.tsx            # /explore route (Suspense boundary -> ExploreClient with getVisibleDestinations())
│   ├── states/page.tsx             # /states index listing 28 States & 8 Union Territories
│   ├── states/[slug]/page.tsx      # /states/[slug] SSG route -> StatePage
│   ├── destinations/[id]/page.tsx  # /destinations/[id] SSG route -> DestinationPage (notFound in prod for drafts)
│   ├── globals.css                 # Core palette, nav, hero, IdeaSection, cards, treasures, footer, intro, menu, credits, reduced-motion & [data-motion='off']
│   ├── destination.css             # Core destination hero, quick-facts, why-visit, mobile rules
│   ├── destination-template.css    # Destination hero image cover, things-to-do, gallery/lightbox, nearby, PracticalGuide, StayAndEat, TravellerNotes
│   ├── verified-facts.css          # Verified travel facts & <details> source accordion styles
│   ├── explore.css                 # Explore sidebar, cards, treasure pill colors, responsive & motion guards
│   ├── states.css                  # State index & state detail page styles, responsive & motion guards
│   ├── intro-transition.css        # Intro wipe keyframe backup & reduced-motion rule
│   └── image-fallback.css          # .image-pending fallback container styles
├── components/
│   ├── destination/
│   │   ├── DestinationPage.tsx     # Full destination template (13 sub-components + footer)
│   │   └── Primitives.tsx          # Reveal (useGsapSection wrapper) and SplitHeading (passthrough)
│   ├── explore/
│   │   └── ExploreClient.tsx       # Client-side URL-param filtering (state, treasure, month)
│   ├── home/
│   │   └── IdeaSection.tsx         # 12-column "The idea" homepage chapter with Ladakh hero & 5 treasure pills
│   ├── images/
│   │   └── RegistryImage.tsx       # Wrapper around next/image with dev-only "Image pending" error fallback
│   ├── motion/
│   │   └── MotionProvider.tsx      # Lenis + GSAP ticker setup, ?motion=off / prefers-reduced-motion handling, useGsapSection hook
│   └── state/
│       └── StatePage.tsx           # Renders state hero, intro, destination cards (filtered in prod), and optional facts
├── data/
│   ├── destinations.ts             # Destination TypeScript schema + all 36 destination records + lookup helpers
│   ├── states.ts                   # 36 States/UTs + destination ID mappings + getState()
│   ├── images.ts                   # ImageRecord types (with destinationId), localFiles, imageOverrides, images map, formatLicense()
│   ├── image-requests.json         # Search queries for Commons fetcher (currently Ladakh-only)
│   └── seed/destinations.csv       # Seed CSV mapping 28 new destinations to states & treasure tags
├── lib/
│   └── motion.ts                   # Immutable motion token definitions (durations, easings, rise, stagger)
├── public/destination/             # 36 state/UT folders (.gitkeep) + 3 cleared .jpg assets (kerala, ladakh, meghalaya)
├── scripts/                        # tsx CLI tools for audits, seeding, Commons fetching, credit CSV sync, regression tests
│   └── lib/                        # Shared CSV parser/serializer, atomic FS helpers, AST image registry engine, binary validator
├── _originals/                     # Uncommitted/gitignored high-res originals of the 3 cleared images
├── _quarantine/                    # Gitignored quarantined legacy image assets (56 files: 53 from image-sources.csv + 3 legacy Ladakh JPGs)
├── image-credits.csv               # Verification ledger CSV synced with data/images.ts (3 cleared rows with destinationId)
├── image-sources.csv               # Gitignored source provenance sheet used by prefill/report scripts
├── MOTION.md                       # Motion rules, tokens, calm zones, ?motion=off contract
├── MOTION_AUDIT.md                 # Phase 0 baseline animation audit
├── package.json / tsconfig.json / .eslintrc.json / .gitignore
```

### Routing & Visibility Model
- **`/` (`app/page.tsx`)**: Client component. Renders `featuredDestinations` (`ladakh`, `alleppey`, `cherrapunji`) filtered by `NODE_ENV !== 'production' || dest?.status === 'published'`.
- **`/explore` (`app/explore/page.tsx`)**: Calls `getVisibleDestinations()` server-side (`destinations.filter(d => d.status === 'published')` in production; all `destinations` in dev) inside `<Suspense>`, passing them to `ExploreClient`.
- **`/states` (`app/states/page.tsx`)**: Lists all 28 States and 8 UTs statically.
- **`/states/[slug]` (`app/states/[slug]/page.tsx`)**: `generateStaticParams()` emits all 36 state slugs. `StatePage` filters linked destinations to `published` only in production.
- **`/destinations/[id]` (`app/destinations/[id]/page.tsx`)**: `generateStaticParams()` calls `getVisibleDestinations()` (thus generating **3** static destination pages in production build—alongside static `/`, `/_not-found`, `/credits`, `/explore`, `/states`, and 36 `/states/[slug]` = **46 pages total**). In production, requesting a `draft` ID invokes `notFound()`.
- **`/credits` (`app/credits/page.tsx`)**: Lists all entries in `images` (`data/images.ts`) with clickable `sourceUrl` and `licenseUrl`.

### Component Interaction & Data Rendering Patterns
- **Root Wrapping:** `RootLayout` applies Google Font CSS variables on `<html>` and wraps `{children}` in `<MotionProvider>`.
- **Section Reveal:** Editorial sections wrap content in `<Reveal className="...">` (`components/destination/Primitives.tsx`), which attaches `useGsapSection(ref)` for entrance animation when motion is enabled.
- **Dual Property Support in `DestinationPage.tsx`:** Older Wave 1 / Alleppey entries placed fields at top-level or inside `editorial`. `DestinationPage` supports both via `d.editorial?.stayAndEat ?? d.stayAndEat`, `d.editorial?.practicalGuide ?? d.practicalGuide`, and `d.editorial?.travellerNotes ?? d.travellerNotes`.
- **Adaptive Destination Labels:** In both `VerifiedFacts` and `PracticalGuide`, `DestinationPage` derives elevation metrics via `getAltitudeMetrics()` and `formatAltitudeSummary()`, reading structured `{ label, elevation }` entries (`base`, `highPoint`) so each high-altitude destination (`ladakh`, `spiti-valley`, `tawang`, or future entries) renders its own place labels (`Leh base elevation`/`Khardung La`, `Kaza base elevation`/`Kunzum Pass`, `Tawang base elevation`/`Sela Pass`). Transit headings similarly adapt (`'Air, rail, road & water'`, `'Houseboat access:'`, `'Ferry routes:'` for `alleppey`, else `'Air, rail & road access'`, `'Local transit:'`, `'Regional connectivity:'`).

---

## 6. Features Already Implemented

### Pages (Completed)
- **Homepage (`/`)**:
  - One-time session intro sequence (`.intro`) with `.peaks` stagger animation, `"Skip intro"` button, `?motion=off` & `prefers-reduced-motion` instant bypass.
  - Top bar navigation + full-screen `.menu-overlay` with keyboard/click close.
  - Dark hero section featuring Ladakh Pangong Tso cover image via `RegistryImage`, `/credits` link, and circle anchor link.
  - Redesigned `"The idea"` chapter (`IdeaSection.tsx`): 12-column grid, Ladakh hero photo with attribution `<figcaption>`, `"Explore the treasures"` CTA -> `/explore`, 5 treasure filter pills -> `/explore?treasure=<slug>`.
  - `"Where will you go next?"` featured 3-card staggered perspective showcase (`Ladakh`, `Alleppey`, `Cherrapunji`) with dev draft-badge support.
  - `"The five treasures"` dark list (`Places`, `Culture`, `Food`, `Nature`, `Stories`) + footer.
- **Explore Page (`/explore`)**:
  - Multi-filter sidebar with URL query-parameter state (`?state=...&treasure=...&month=...`): multi-select State/UT checkboxes (only states with visible destinations shown), multi-select Treasure checkboxes, Month selector (`1–12`), `"Clear all"` and empty-state `"Reset filters"` actions, `"Image pending"` placeholder card for draft destinations without images, `"Draft"` badges in dev.
- **States Index (`/states`) & State Detail Pages (`/states/[slug]`)**:
  - Complete index of 28 states and 8 union territories; individual state pages showing state hero, intro (or `"Content coming soon."` fallback when omitted), destination cards, and draft badges in dev.
- **Destination Pages (`/destinations/[id]`)**:
  - `Hero` (full-bleed `RegistryImage`, gradient shade, region/tier eyebrow, title + italic tagline, state & tags, dev draft badge, creator/license credit).
  - `QuickFacts` (ideal duration, languages).
  - `VerifiedFacts` (airport, railhead, best season, roads, permits, altitude with `"Last verified <Month Year>"` & expandable `<details>Sources</details>`).
  - `WhyVisit` (numbered editorial narrative).
  - `HowToReach` (airport & railhead fact cards).
  - `ThingsToDo` (editorial `thingsToDo` list, falling back to `treasures` if omitted).
  - `Gallery` (2-column figure grid + accessible portal Lightbox modal with `inert` background, `Escape`/Arrow/Tab trap, Lenis scroll lock).
  - `StayAndEat` (grouped `"Where to stay"` and `"Food specialties"` cards).
  - `PracticalGuide` (permits card, altitude warning metrics + acclimatisation rule, stay pacing card, best season card, air/rail/road/local-transit card with source links).
  - `TravellerNotes` (numbered 3-column guidance cards for rules, etiquette, packing).
  - `NearbyPlaces` (linked destination cards in dev or when target destination is published; unlinked informational cards when target stub does not exist).
- **Credits Page (`/credits`)**: Renders every entry in `images` with background image preview, alt text, creator link, and formatted license link.

### Partially Implemented / Stubbed / Incomplete Features
- **`Reels()` and `Videos()`** (`components/destination/DestinationPage.tsx:314, 515`): Both are placeholders returning `null`.
- **`SplitHeading`** (`components/destination/Primitives.tsx:5`): Passthrough `<>{children}</>` with no split-text animation.
- **Homepage Menu & Treasures Links (`app/page.tsx:112, 215`)**: Menu overlay links and `.treasures` links still point to `#explore` on the homepage rather than `/explore?treasure=<slug>` (unlike `IdeaSection.tsx`, which links directly to `/explore?treasure=<slug>`).
- **State `intro` / `heroImage` / `facts`**: `StateRecord` fields `intro`, `heroImage`, and `facts` are optional and currently unpopulated in `data/states.ts`, so state pages display `"Content coming soon."`.
- **Budget & QuickFacts Population**: `ladakh`, `alleppey`, and `cherrapunji` still have empty strings for several `quickFacts` fields (`idealDuration`, `bestSeason`, `budget`), whereas Waves 2–3 populate `quickFacts`. Note also that `QuickFacts` component only renders `idealDuration` and `languages` (budget is not rendered anywhere in UI).

### SEO Implemented
- Static `metadata` export in `app/layout.tsx` (`title`, `description`).
- Dynamic `generateMetadata` in `app/destinations/[id]/page.tsx` and `app/states/[slug]/page.tsx` (omitting metadata `{}` for hidden draft destinations in production).
- **Missing SEO:** No `robots.txt`, `sitemap.xml`, OpenGraph (`og:image`), or JSON-LD structured data exists yet.

---

## 7. Destination Content System

### Schema (`data/destinations.ts`)
- `Treasure`: `'places' | 'culture' | 'food' | 'nature' | 'stories'`
- `FactSource`: `{ label: string; url: \`https://${string}\` }`
- `VerifiedFact<T>`: `{ value: T; sources: FactSource[]; lastVerified: string; note?: string }`
- `Destination`:
  - Identity & gating: `id`, `status: 'draft' | 'published'`, `tier: 'flagship' | 'standard' | 'light'`, `title`, `name?`, `state` (must match a `slug` in `data/states.ts`), `region?`, `treasureTags?`, `treasures?`, `moods?`, `tagline?`, `lastVerified?`.
  - `quickFacts?`: `idealDuration`, `bestSeason`, `nearestAirport`, `nearestRailway`, `languages`, `budget`.
  - `facts?`:
    - `bestSeason`: `VerifiedFact<{ summary: string; months?: number[] }>`
    - `nearestAirport`: `VerifiedFact<{ name: string; city?: string; iata: string; alternative?: { name: string; iata: string }; summary?: string }>`
    - `nearestRailway`: `VerifiedFact<{ station: string; summary?: string }>`
    - `roads`: `VerifiedFact<{ summary: string }>`
    - `permits`: `VerifiedFact<{ summary: string }>`
    - `altitude`: `VerifiedFact<{ base?: AltitudeMetric; highPoint?: AltitudeMetric; leh?: string; khardungLa?: string; advice: string }>` where `AltitudeMetric = { label: string; elevation: string }` (`base`/`highPoint` used across `ladakh`, `spiti-valley`, `tawang`; optional `leh`/`khardungLa` fields kept for backward compatibility).
  - Media: `images?: ImageId[]`, `gallery?: ImageId[]`
  - Editorial: `whyVisit?: string[]`, `editorial?: { thingsToDo, nearby, stayAndEat, travellerNotes, practicalGuide }` (plus legacy top-level mirrors `stayAndEat`, `travellerNotes`, `practicalGuide`, `nearby`).

### Destination IDs & 100% State/UT Coverage (36 Destinations)
Both committed `HEAD` (`489a1c5`) and the recovered working tree contain **36** unique destinations (one per state/UT):
- **Published (3):** `ladakh`, `alleppey` (`kerala`), `cherrapunji` (`meghalaya`).
- **Non-Empty Researched Drafts (15):**
  - **Wave 1 Drafts (5):** `varanasi`, `jaipur`, `hampi`, `amritsar`, `kutch`. *(Have `facts`, `whyVisit`, `thingsToDo`, `nearby`; lack `stayAndEat`/`travellerNotes`/`roads`/`quickFacts` and cleared `images`).*
  - **Wave 2 Drafts (5):** `spiti-valley`, `khajuraho`, `madurai`, `rishikesh`, `darjeeling`. *(Full `facts`, `whyVisit`, `thingsToDo`, `stayAndEat`, `travellerNotes`, `nearby`, `quickFacts`; lack cleared `images`).*
  - **Wave 3 Drafts (5 — recovered from `489a1c5`):** `araku-valley`, `tawang`, `kaziranga`, `bodh-gaya`, `chitrakote-falls`. *(Full `facts`, `whyVisit`, `thingsToDo`, `stayAndEat`, `travellerNotes`, `nearby`, `quickFacts`; lack cleared `images`).*
- **Empty Seeded Draft Stubs (18):** `old-goa`, `kurukshetra`, `netarhat`, `ajanta-ellora`, `loktak-lake`, `aizawl`, `kohima`, `konark`, `gangtok`, `hyderabad`, `agartala`, `havelock-island`, `rock-garden`, `diu`, `old-delhi`, `srinagar`, `agatti-island`, `puducherry`.

### Validation & Publishing Rules
1. **`scripts/audit-facts.ts`**:
   - Verifies every `destination.state` matches `states` in `data/states.ts`.
   - Verifies every fact has `>= 1` source, every source URL begins with `https://`, `lastVerified` matches `YYYY-MM-DD` and is not in the future (`age >= 0`).
   - Marks facts older than 365 days as `stale`, and `permits` / `roads` older than 90 days as `fast-changing-stale` (warning statuses in table; does not fail exit code unless errors exist).
   - Verifies `bestSeason.value.months` (when present) only contains integers `1..12`.
2. **`scripts/audit-images.ts`**:
   - Scans `data`, `app`, `components`, `content`, `public` for banned image hosts (`pinterest`, `pinimg.com`, `plus.unsplash.com`, `encrypted-tbn*.gstatic.com`, `gstatic.com/images`, watermarked stock domains).
   - Validates `localFiles` entries (supported extensions `.jpg`/`.jpeg`/`.png`/`.webp`/`.avif`, no dotfiles/`.gitkeep`, no duplicate paths or slug collisions) and AST integrity of `data/images.ts`.
   - Validates every record in `images` (`data/images.ts`): `status === 'cleared'`, valid `imageLicenses`, non-empty `alt` not starting with `'Unverified'`, exact license-family/version URL matching (`isLicenseUrlMatchingType`), valid non-CDN `sourceUrl` (`isSourceUrlValidForLicense`), local `/destination/` file existence, and actual binary signature/extension/completeness/dimensions via `validateImageBuffer`.
   - Enforces the `image-credits.csv` verification ledger (`verified === "yes"` and matching `file`, `destinationId`, `license`, `creator`, `sourceUrl`, `licenseUrl`, `alt`; documented `notes` when `own` lacks `sourceUrl`; no silent ledger bypass).
   - Enforces explicit `destinationId` association on `destination.images` and `destination.gallery`, blocks `ai-generated` / `illustrative: true` images from satisfying destination or state photography (`destination.images`, `destination.gallery`, `state.heroImage`, homepage featured showcases), and AST-audits `getImage(...)`, `imageId`, JSX `src`, and CSS `url(...)` references across `app/`, `components/`, and `data/`.
   - Warns on unreferenced images in `images`.
3. **`scripts/audit-publish.ts`**:
   - Skips `status === 'draft'` destinations.
   - Fails if any `status === 'published'` destination lacks: (a) a cleared, non-AI (`license !== 'ai-generated'` and `!illustrative`) hero image (`images[0]`) and gallery images with explicit `destinationId === destination.id`, state-matched `/destination/<state>/` paths, and on-disk files, (b) non-empty `whyVisit`, or (c) non-empty `facts`.
4. **Image Workflow Helpers (`scripts/`)**:
   - `scripts/lib/csv.ts`: Shared RFC-4180 CSV parser/serializer handling UTF-8 BOM, `\0` cleanup, CRLF/LF, quoted commas, multiline fields, escaped quotes, missing final newlines, and rejecting malformed records or duplicate IDs.
   - `scripts/lib/fs-safe.ts`: EOL detection/normalization and `atomicWriteFileSync` (staged temp file + `fsyncSync` + byte check + rollback on post-write verification failure).
   - `scripts/lib/image-registry.ts`: TypeScript AST parser and deterministic generator for `data/images.ts` with pre-write `ts.createProgram` typecheck validation and rollback safeguards.
   - `scripts/lib/image-validation.ts`: Pure Node binary signature, chunk/marker completeness, and dimension validator for JPEG, PNG, WebP, and AVIF.
   - `seed-destinations.ts`: Reads `data/seed/destinations.csv` via shared CSV parser, idempotently appends missing stubs to `data/destinations.ts`, updates `stateDestinations` in `data/states.ts`, creates `public/destination/<state>/.gitkeep`.
   - `fetch-commons-images.ts`: Rate-limited Wikimedia Commons API fetcher (requires `COMMONS_CONTACT_EMAIL`, supports `--dry-run` / `--only` / `--max-requests`), validates downloaded binary signatures/completeness/`>= 1600px` width before caching or saving under `public/destination/<state-slug>/`, preserves exact CC version URLs, sets `destinationId`, and rolls back downloaded files, `data/images.ts`, and `image-credits.csv` on interruption or write error.
   - `export-image-credits.ts` -> `prefill-image-credits.ts` -> verification (`verified = "yes"`) -> `import-image-credits.ts` -> `sync-image-registry.ts` (`--dry-run`, `--prune-orphans`) -> `report-image-credits.ts` (`--quarantine` with multi-folder ref scan and rollback).

---

## 8. Completed Development Waves (Verified via Git History)

| Commit(s) | Date | Wave / Milestone | Key Summary & Files Changed | Verification Noted |
|---|---|---|---|---|
| `3bd0bf5` | `2026-11-11` | **Initial Foundation** | Created Next.js 14 site, 3 published destinations (`ladakh`, `alleppey`, `cherrapunji`), `data/images.ts` (3 local photos), `data/states.ts`, `MotionProvider`, audit & image credit scripts (`42 files`). | Initial audits passing |
| `0959cc6`..`f3bccf1` | `2026-11-11`–`16` | **V1 Visual & Idea Experiments** | Added experimental `app/v1-colors.css`, interactive idea experiments, removed orbit decoration (`b1de2f6`), redesigned Idea section (`f3bccf1`). | — |
| `c2724a8` | `2026-11-16` | **Colour & CSS Consolidation Pass** | Replaced `app/v1-colors.css` with unified CSS variables in `app/globals.css`, consolidated CSS across routes, added `.eslintrc.json` + ESLint packages (`14 files`). | `eslint` / build pass |
| `2035a4f` | `2026-11-24` | **Wave 1 + Seeding + Alleppey + IdeaSection** | Created `components/home/IdeaSection.tsx` (12-col layout + 5 treasure pills); created `data/seed/destinations.csv` & `scripts/seed-destinations.ts` seeding 28 states/UTs; created `scripts/audit-publish.ts`; added Wave 1 researched drafts (`varanasi`, `jaipur`, `hampi`, `amritsar`, `kutch` — kept `draft`, commit msg said "publish"); added `StayAndEat`, `PracticalGuide`, `TravellerNotes` for Alleppey in `DestinationPage.tsx`; upgraded `audit-images.ts` & `import-image-credits.ts`; optimized hero JPEGs (Originals backed up in `_originals/`) (`61 files`). | 29 facts, 3 images, 3 published, build 46 pages |
| `22a5e08` | `2026-11-27` | **Motion Phase 0 & Phase 1** | Added [MOTION_AUDIT.md](docs/research/MOTION_AUDIT.md), [MOTION.md](docs/architecture/MOTION.md), `lib/motion.ts`; fixed `.treasure-list a` `padding-left` layout trigger to `transform: translateX(14px)`; wrapped card hover transitions in `@media (hover: hover) and (pointer: fine)`; added reduced-motion rules across `explore.css`, `states.css`, `destination-template.css`, `globals.css`; added `?motion=off`, `window.__motionOff`, `sessionStorage`, `data-motion="off"` in `MotionProvider.tsx` and `app/page.tsx` (`9 files`). | Full verification & `?motion=off` checks |
| `c0225d1` | `2026-11-27` | **Wave 2 Data Research** | Researched & drafted `spiti-valley`, `khajuraho`, `madurai`, `rishikesh`, `darjeeling` (`facts`, `whyVisit`, `thingsToDo`, `stayAndEat`, `travellerNotes`, `nearby`, `quickFacts`) + added `PracticalGuide` / `StayAndEat` / `TravellerNotes` wiring in `DestinationPage.tsx` (`2 files`). | Audits, `tsc`, `lint`, `build` |
| `3ef82d5` | `2026-11-27` | **Wave 2 Destination Pages Polish** | Refined `components/destination/DestinationPage.tsx` so `PracticalGuide` elevation labels (`Base elevation` / `High pass`) and transit labels (`Air, rail & road access`, `Local transit:`, `Regional connectivity:`) adapt cleanly for non-Ladakh and non-Alleppey destinations (`1 file`). | 55 facts, 3 images, 3 published, `tsc`, `lint`, 46/46 build |
| `0727266`, `945c189`, `011a6a3`, `57047e9`, `489a1c5` | `2026-11-27`–`28` | **Wave 3 Research & Drafting** | Researched & committed 5 Wave 3 drafts individually in `data/destinations.ts`: `araku-valley`, `tawang`, `kaziranga`, `bodh-gaya`, `chitrakote-falls` (`5 commits`, `data/destinations.ts` only). | 81 facts, 3 images, 3 published, `tsc`, `lint`, 46/46 build |

---

## 9. Current Project Status (Master Execution Plan Complete — Stage D `2026-12-08`)

### Completed & Stabilized State (Phase 3B + Phase 3C Pilot + Phase 3D + Master Plan Stages A–D `2026-12-08`)
- Design system, typography, CSS tokens, and accessible responsive layouts across `/`, `/explore`, `/states`, `/states/[slug]`, `/destinations/[id]`, and `/credits`.
- Motion Phase 0 audit + Phase 1 implementation (`lib/motion.ts`, [MOTION.md](docs/architecture/MOTION.md), `?motion=off`, touch guards, reduced motion).
- 100% India state/UT seeding (`36` unique destinations in `data/destinations.ts` mapped 1:1 to all `36` states/UTs in `data/states.ts`, `0` duplicates, `0` missing refs).
- **Repaired Image Pipeline (`scripts/lib/` + `scripts/`):**
  - Deterministic AST-backed `data/images.ts` synchronization (`sync-image-registry.ts` with `--dry-run`, `--prune-orphans`, pre-write `ts.createProgram` validation, atomic writes + rollback, `.gitkeep`/dotfile filtering, slug collision detection).
  - Shared RFC-4180 CSV utility (`scripts/lib/csv.ts`) integrated across `export`, `import`, `prefill`, `report`, `fetch`, `audit-images`, and `seed-destinations`.
  - Pure binary image validation (`scripts/lib/image-validation.ts`) checking signatures, completeness, extension match, and `>= 1600px` width on downloads.
  - Explicit `destinationId` association on `ImageRecord` and `image-credits.csv`, strict license URL/version matching, non-bypassable `image-credits.csv` ledger verification, AST coverage of homepage/hardcoded image references, and anti-AI destination photography enforcement across `audit:images` and `audit:publish`.
  - Attribution UI safety guards in `DestinationPage.tsx`, `IdeaSection.tsx`, and `app/credits/page.tsx` when `sourceUrl`/`licenseUrl` is empty.
- **3 published destinations** with cleared imagery (`ladakh`, `alleppey`, `cherrapunji`).
- **24 draft destinations** with cleared photography (`1` hero + `2` gallery each, `72` photos total; all kept `status: 'draft'`):
  - **Phase 3C Pilot (`9` photos, committed in `9886fe7`):** `hampi` (Karnataka), `spiti-valley` (Himachal Pradesh), `kaziranga` (Assam).
  - **Phase 3D Batch 1 (`12` photos, committed in `17f5ee5`):** `varanasi` (Uttar Pradesh), `jaipur` (Rajasthan), `amritsar` (Punjab), `kutch` (Gujarat).
  - **Phase 3D Batch 2 (`12` photos, committed in `c45defc`):** `khajuraho` (Madhya Pradesh), `madurai` (Tamil Nadu), `rishikesh` (Uttarakhand), `darjeeling` (West Bengal).
  - **Master Plan Stage A (`12` photos, committed in `8a2e595`):** `araku-valley` (Andhra Pradesh), `tawang` (Arunachal Pradesh), `bodh-gaya` (Bihar), `chitrakote-falls` (Chhattisgarh).
  - **Master Plan Batch 4 (`15` photos, committed in `67b74eb`):** `old-goa` (Goa), `ajanta-ellora` (Maharashtra), `konark` (Odisha), `hyderabad` (Telangana), `kurukshetra` (Haryana).
  - **Master Plan Batch 5 (`12` photos, committed in `d002763`):** `loktak-lake` (Manipur), `aizawl` (Mizoram), `kohima` (Nagaland), `agartala` (Tripura).
  - **Master Plan Batch 6 (`12` photos, committed in `0ab0297`):** `gangtok` (Sikkim), `srinagar` (Jammu & Kashmir), `netarhat` (Jharkhand), `diu` (DNHDD).
  - **Master Plan Batch 7 (`15` photos, `2026-12-08`):** `havelock-island` (Andaman & Nicobar Islands), `agatti-island` (Lakshadweep), `old-delhi` (Delhi), `rock-garden` (Chandigarh), `puducherry` (Puducherry).
- **0 non-empty Wave 1–3 draft destinations remaining without photography** (`15` non-empty researched drafts all have 3 cleared photos each).
- **Live Wikimedia Integration Fixes Found & Fixed During Phase 3C (`scripts/fetch-commons-images.ts` + `scripts/test-image-pipeline.ts`):**
  - Normalized bare Wikimedia `extmetadata.LicenseUrl` values lacking a trailing slash (e.g., `https://creativecommons.org/licenses/by-sa/4.0` -> `.../4.0/`).
  - Sorted `data.query.pages` by search relevance `page.index` instead of `Object.values()` ascending numeric `pageid` order.
  - Applied byte-length `content-length` verification strictly to uncompressed/`identity` HTTP responses so `gzip`-compressed Wikimedia JSON API responses (`arrayBuffer()` decoded bytes != compressed wire `Content-Length`) do not false-fail.
- **Asset Optimization & Archival Workflow (`Phase 3C` + `Phase 3D Batches 1–2`):**
  - Preserved untouched full-resolution Commons JPEGs under gitignored `_originals/destination/`: `9` Pilot originals (`144.71 MB` / `138.01 MiB`), `12` Batch 1 originals (`94.97 MB` / `90.57 MiB`), and `12` Batch 2 originals (`83.59 MB` / `79.71 MiB`, `3000px – 5568px` wide; total `_originals/destination/` across all `36` images is `342.95 MB` / `327.06 MiB`).
  - Generated proportional `2400px`-wide web JPEGs using Windows `.NET` `System.Drawing` `HighQualityBicubic` resampling without adding external npm/native dependencies, verified EXIF `orient=1`, validated via `validateImageBuffer`, and visually inspected: `9` Pilot web JPEGs (`7.2 MB`), `12` Batch 1 web JPEGs (`6.31 MB` / `6.02 MiB`), and `12` Batch 2 web JPEGs (`333.6 KB – 1,044.5 KB`; `8.06 MB` / `7.69 MiB` total — 90.35% size reduction vs originals; 10 `< 900 KB`, 2 dense foliage/stucco textures at Q75/Q77 to preserve micro-detail).
- **18 empty seeded draft stubs** ready for future research waves.
- **All TypeScript, `npm test` (`test:audit-facts` + `test:altitude` + `test:image-pipeline`), ESLint, fact/image/publish audits, and `next build` (`46/46` pages) are GREEN.**

### Recovery & Phase 2 Finalization History (`2026-12-01` -> `2026-12-03`)
- On `2026-12-01`, an uncommitted edit in `data/destinations.ts` accidentally reverted the 5 Wave 3 records to empty stubs and left a stray period syntax error on `rishikesh.facts.bestSeason.value.months` (`[9, 10, 11, 12, 1, 2, 3, 4, 5].`), breaking `tsc`, audits, and builds.
- During stabilization (`2026-12-02`–`2026-12-03`), the stray `.` was fixed to `,` and all 5 Wave 3 records were restored and verified intact against `489a1c5`.
- During **Phase 2 Baseline Stabilization & Finalization (`2026-12-03`)**:
  - **Rishikesh seasonal info audited & source-verified (`data/destinations.ts`):** Confirmed `months: [9, 10, 11, 12, 1, 2, 3, 4, 5]` with source-grounded prose separating `September–November` & `February–April` comfortable exploration, cold-night `December–January` (`5.3°C–27.2°C` Dec, `5.4°C–24.4°C` Jan per Incredible India), steep Apr–May daytime highs (`17.4°C–42.8°C` Apr, `20.7°C–45.7°C` May), UTDB's `September–June` Ganga rafting season, and heavy monsoon rains (`July–August` peak rainfall per Dehradun NIC climate data, when UTDB advises avoiding rafting). Replaced the generic UTDB homepage URL and misrouted NIC URL on `bestSeason` with direct authoritative URLs (`incredibleindia.gov.in/en/uttarakhand/rishikesh`, `uttarakhandtourism.gov.in/destination/rishikesh`, `uttarakhandtourism.gov.in/feel-thrill/river-rafting`, `dehradun.nic.in/climate/`, `dehradun.nic.in/tourist-place/dehradun/`) and stripped unsupported estimates.
  - **Altitude rendering made data-driven (`data/destinations.ts` + `components/destination/DestinationPage.tsx`):** Added `AltitudeMetric` (`base`, `highPoint`) populated from existing sourced data for `ladakh`, `spiti-valley`, and `tawang`, plus `getAltitudeMetrics()` and `formatAltitudeSummary()`, eliminating hardcoded `Leh` / `Khardung La` labels across `VerifiedFacts` and `PracticalGuide`.
  - **Permanent regression test integrated (`scripts/test-altitude-render.ts`, `package.json`):** Moved the SSR altitude regression suite into `scripts/test-altitude-render.ts` and exposed `npm run test:altitude` and `npm test`.

### Incomplete Features, Known Limitations & Technical Debt
1. **Cleared Photography Coverage:** `102` cleared photographs now exist across all `36` destinations in `public/destination/`, `data/images.ts`, and `image-credits.csv`. `data/image-requests.json` holds `108` requests. All `36` destinations contain researched facts and editorial content (`173` total facts, `0` errors), with `3` published and `33` kept in `draft`.
2. **Remaining Image Pipeline Limitations for Bulk Rollout:**
   - **No Built-in Image Optimizer Step:** `fetch-commons-images.ts` stores raw full-resolution Wikimedia originals (often `10–46 MB`) directly in `public/destination/`; web resizing and archiving to `_originals/` remain a post-fetch step using `.NET` `System.Drawing` (plus `exif` orientation normalization if any candidate has `orient != 1`, since `System.Drawing` does not auto-rotate unless explicitly coded).
   - **Author/Template Screening:** Some Commons contributors embed non-commercial preference text inside `Artist` templates even under `CC BY-SA 4.0`, and AI uploads can slip into Commons categories without structured metadata flags (`png`/aspect ratios); automated candidates still benefit from wikitext + visual review before promoting `verified="yes"`.
   - **`credits:import` Alt Precedence:** `importImageCredits` prefers existing non-empty `alt` text in `data/images.ts` over CSV `alt`, so editing descriptive `alt` text after `fetch-commons-images.ts` writes truncated Wikimedia descriptions requires updating `data/images.ts` as well as `image-credits.csv`.
3. **Intentional Dual Section Presentation in `DestinationPage.tsx`:** `DestinationPage.tsx` renders concise facts in `<VerifiedFacts />` + `<HowToReach />` and richer cards in `<PracticalGuide />`. Pre-existing design, not a defect, though worth keeping consistent when editing destination views.
4. **Wave 1 & Early-Published Feature Parity Gap:** Wave 1 drafts (`varanasi`, `jaipur`, `hampi`, `amritsar`, `kutch`) lack `stayAndEat`, `travellerNotes`, `roads`, `region`, `tagline`, and `quickFacts` (unlike Waves 2 & 3). Similarly, `cherrapunji` lacks `stayAndEat`/`travellerNotes` and `roads`, and `alleppey` lacks top-level `tagline`/`region`/`quickFacts` strings.
5. **Homepage Navigation Links:** `menu-overlay` links (`app/page.tsx:112`) and `.treasures` links (`app/page.tsx:215`) still link to `#explore` rather than `/explore?treasure=<slug>`.
6. **Minor Code Hygiene / Debt:**
   - Unused `.manifesto` / `.manifesto-copy` CSS classes remain in `app/globals.css:251, 845–847` (replaced by `IdeaSection`).
   - `MotionProvider.tsx` checks `prefers-reduced-motion` on mount only (no `matchMedia.addEventListener('change', ...)` listener) and passes literal `duration: .8` in `useGsapSection` rather than a token from `lib/motion.ts`.
   - `data/destinations.ts` mirrors `nearby` inside `editorial.nearby` and top-level `nearby: string[]`, though `DestinationPage.tsx` only reads `d.editorial?.nearby`.
   - No E2E browser test runner (e.g., Playwright) exists beyond the `tsx` verification scripts (`scripts/test-audit-facts.ts`, `scripts/test-altitude-render.ts`, `scripts/test-image-pipeline.ts`).
   - Referenced `nearby` slugs without destination entries (e.g., `leh`, `sarnath`, `borra-caves`, `kaza`) render as non-linked `<div>` cards in `NearbyPlaces`.
   - Stale non-Git snapshot still exists at `%USERPROFILE%\OneDrive\Desktop\DZONGA`.

---

## 10. Current Task Status

- **Latest Completed Task (`2026-12-08`):** Master Execution Plan Stage D (`feat: add editorial introductions for all 36 states and UTs` on top of Batch 7 checkpoint `8e6d6ad`):
  1. Authored distinctive, geography-and-culture-grounded `intro` copy for all **36** Indian states and union territories in [`data/states.ts`](data/states.ts).
  2. Verified `36/36` destinations researched (`173` facts, `0` errors), `102/102` cleared images (`3` published, `33` drafts), `36/36` state/UT intros, `tsc`, `npm test`, `audit:*`, `lint`, `credits:sync --dry-run`, `next build` (`46/46` static pages), and `0` contact email leaks.
- **Previous Completed Task (`2026-12-08`):** Master Execution Plan Batch 7 (`feat: research and source Batch 7 destinations` on top of Batch 6 checkpoint `0ab0297`):
  1. Downloaded `15` curated Wikimedia Commons photographs for `havelock-island`, `agatti-island`, `old-delhi`, `rock-garden`, and `puducherry`, archived originals to `_originals/destination/`, optimized web JPEGs, wired `images`/`gallery` into `data/destinations.ts`, and synced `102` cleared records (completing all 36 destinations!).
- **Previous Completed Task (`2026-12-08`):** Master Execution Plan Batch 6 (`feat: research and source Batch 6 destinations` on top of Batch 5 checkpoint `d002763`):
  1. Downloaded `12` curated Wikimedia Commons photographs for `gangtok`, `srinagar`, `netarhat`, and `diu`, archived originals to `_originals/destination/`, optimized web JPEGs, wired `images`/`gallery` into `data/destinations.ts`, and synced `87` cleared records.
- **Previous Completed Task (`2026-12-08`):** Master Execution Plan Batch 5 (`feat: research and source Batch 5 destinations` on top of Batch 4 checkpoint `67b74eb`):
  1. Completed Stage B research across all remaining 36 destination records (`173` total facts in `data/destinations.ts`, all drafts kept `status: 'draft'`).
  2. Downloaded `12` curated Wikimedia Commons photographs for `loktak-lake`, `aizawl`, `kohima`, and `agartala`, archived originals to `_originals/destination/`, optimized web JPEGs, and synced `75` cleared records.
- **Previous Completed Task (`2026-12-08`):** Master Execution Plan Batch 4 (`feat: research and source Batch 4 destinations` on top of Stage A checkpoint `8a2e595`):
  1. Researched and drafted `old-goa`, `ajanta-ellora`, `konark`, `hyderabad`, and `kurukshetra` (plus Stage B fact/editorial drafting for Batches 5 & 6) in `data/destinations.ts`, keeping all in `draft` status.
  2. Downloaded `15` curated Wikimedia Commons photographs via `fetch-commons-images.ts`, archived untouched originals to `_originals/destination/`, optimized web JPEGs to `2400px` wide, updated `data/images.ts` & `image-credits.csv`, and synced `63` cleared records.
- **Previous Completed Task (`2026-12-08`):** Master Execution Plan Stage A (`feat: complete Stage A photography for Wave 3 drafts` on top of Batch 2 checkpoint `c45defc`):
  1. Scouted Wikimedia Commons across `araku-valley`, `tawang`, `bodh-gaya`, and `chitrakote-falls`, visually screened candidates, and verified wikitext/metadata (`12` exact-title queries queued in `data/image-requests.json`).
  2. Downloaded via `fetch-commons-images.ts`, archived `113.78 MB` (`108.51 MiB`) of untouched originals to `_originals/destination/`, optimized all `12` web JPEGs to `2400px` wide (`7.80 MB` / `7.44 MiB` total — `93.14%` reduction; 11 `< 900 KB`, 1 dense canopy shot at `921.2 KB` Q75), updated `data/images.ts`, `image-credits.csv`, and `data/destinations.ts` (all 4 kept `status: 'draft'`), and synced `48` cleared records.
- **Previous Completed Task (`2026-12-08`):** Phase 3D Bulk Image Sourcing (Batch 2) — visually reviewed & approved (`feat: complete Phase 3D batch 2 destination photography` on top of Batch 1 checkpoint `17f5ee5`):
  1. Evaluated `23` Wikimedia Commons queries (`236` raw items evaluated; `146` qualified candidates screened visually and by wikitext/metadata) across `khajuraho`, `madurai`, `rishikesh`, and `darjeeling` (rejecting misattributed US/Bangladesh uploads, painted-filter artwork, corner watermarks, overhead wire/roof clutter, and folding-chair courtyard distractions).
  2. Queued `12` curated exact-title queries in [`data/image-requests.json`](data/image-requests.json), verified `--dry-run` (`12` fetched, `0` rejected), ran live Wikimedia Commons downloads via `COMMONS_CONTACT_EMAIL`, archived `83.59 MB` (`79.71 MiB`) of untouched originals to `_originals/destination/`, optimized all `12` web JPEGs to `2400px` wide (`8.06 MB` / `7.69 MiB` total), replaced truncated Commons descriptions with clean editorial `alt` text, synced/verified `image-credits.csv` + `data/images.ts` (`36` cleared total across `14` destinations), and wired `images` + `gallery` onto `khajuraho`, `madurai`, `rishikesh`, and `darjeeling` in [`data/destinations.ts`](data/destinations.ts) (all `status: 'draft'`).
  3. **Batch 2 Approval & Editorial Notes for Future Cinematic Redesign (no replacements required now):**
     - Batch 2 photography approved by the project owner (preserving all 12 hero/gallery assignments and keeping all 4 destinations in `draft` status).
     - Reconsider Madurai's gallery diversity during final cinematic art direction.
     - Preserve the two photographs exceeding `900 KB` (`madhya-pradesh-khajuraho-lakshmana-temple-in-khajuraho-123588190` at `1,044.5 KB`, `tamil-nadu-madurai-s-tn-34-meenakshi-amman-temple-south-gopuram-enriched-with-delicate-stuc-51779947` at `909.1 KB`) for now to retain visual detail.
- **Editorial Considerations Recorded for Future Cinematic Redesign (Batch 1, `17f5ee5`; no replacements required now):**
  - Reconsider the Amritsar daylight photograph (`punjab-amritsar-golden-temple-amritsar-india-123532267`) as a potential hero.
  - Reconsider the Kala Dungar gallery photograph (`gujarat-kutch-view-of-ran-of-kachchh-from-kala-dungar-kachchh-panoramio-54415824`) during final art direction.
- **Recovery & Phase 8D Assessment (`2026-12-12`):** Verified recovery backup at `.cache\phase2-recovery-<timestamp>`. Both Phase 8D.1 (homepage) and Phase 8D.2 (Explore) implementations are present on `main` at `428b451`. All 39 Playwright tests pass. Performance: mobile LCP improved from 3.456s to 2.392s. **Global smooth anchor navigation has NOT been implemented** — known outstanding item tracked in Phase 8D.2 continuation checklist item 4.
- **Recommended Next Task:** Await owner creative review decisions for Phase 8D.1 and 8D.2. Keep Phase 8D.3 on hold until explicit owner approval. Continue recovery verification and prepare for owner review of Phase 8D implementations.

---

## 11. Verification & Quality Assurance

### Available Verification Commands (`C:\dev\DZONGA`)

| Command | Validates | Latest Run Result (`2026-12-08`) |
|---|---|---|
| `npx tsc --noEmit` | Full TypeScript strict typecheck across workspace | **PASS** — Exit `0` (`0` errors) |
| `npm test` | Sequential test suite (`test:audit-facts` && `test:altitude` && `test:image-pipeline`) | **PASS** — All fact-date, altitude SSR, and image pipeline suites passed |
| `npm run test:audit-facts` | Unit assertions on `factAge()` in `scripts/test-audit-facts.ts` (today, future, stale) | **PASS** — `Fact-date tests passed: today, future date, and stale date.` |
| `npm run test:altitude` | Helper + SSR component assertions in `scripts/test-altitude-render.ts` across `ladakh`, `spiti-valley`, `tawang`, synthetic metrics, `alleppey`, `rishikesh` | **PASS** — `Altitude rendering tests passed: ladakh, spiti-valley, tawang, custom-generic, alleppey, rishikesh.` |
| `npm run test:image-pipeline` | CSV parser/serializer, binary validation, AST registry sync/rollback, credit scripts, mocked Commons fetch + rollback, `destinationId`, license/ledger enforcement, and audit gates | **PASS** — `Image pipeline tests passed` |
| `npm run audit:facts` | State slug validity, HTTPS source URLs, `YYYY-MM-DD` date validity, staleness (>365d / >90d for `permits`/`roads`), `bestSeason.months` (`1..12`) | **PASS** — `Fact audit: 81 facts, 0 errors` |
| `npm run audit:images` | Banned hosts, binary signatures, exact license URL/version, `image-credits.csv` ledger, explicit `destinationId`, anti-AI destination photography check, AST ref scan | **PASS** — `Image audit: 48 total, 48 cleared, 0 errors, 0 warnings` |
| `npm run audit:publish` | Every `status: 'published'` destination has cleared non-AI `destinationId`-matched hero/gallery image on disk, `whyVisit`, `facts` | **PASS** — `Publish audit: 3 published destinations, 0 errors` |
| `npm run lint` | `next lint` (`eslint-config-next` Core Web Vitals) | **PASS** — `✔ No ESLint warnings or errors` |
| `npm run build` | Sequential gate: `audit:images && audit:facts && audit:publish && next build` | **PASS** — Compiled & generated `46/46` static pages (`/`, `/_not-found`, `/credits`, `/destinations/[id]` × 3, `/explore`, `/states`, `/states/[slug]` × 36) |
| `git diff --check` | Trailing whitespace / conflict markers in tracked changes | **PASS** — Exit `0`, no whitespace/marker errors |

### Utility Scripts (`package.json`)
- `npm run seed:destinations` — Idempotently seeds `data/seed/destinations.csv` (via shared CSV parser) into `data/destinations.ts` and `data/states.ts`.
- `npm run images:fetch` — Runs `scripts/fetch-commons-images.ts` (requires `COMMONS_CONTACT_EMAIL`; supports `--dry-run`, `--only`, `--max-requests`).
- `npm run credits:export` / `credits:prefill` / `credits:import` / `credits:sync` / `credits:report` — Image credit & registry pipeline (`export`/`prefill`/`import`/`sync` support `--dry-run`; `sync` supports `--prune-orphans`; `report` supports `--quarantine`).

---

## 12. Git & Development Workflow

- **Current Branch:** `main` (tracking `origin/main`)
- **Recent History Summary (`489a1c5` -> Phase 2 checkpoint):**
  - Phase 2 local checkpoint (`2026-12-03`) — `fix: stabilize destination season data and altitude rendering` (`components/destination/DestinationPage.tsx`, `data/destinations.ts`, `package.json`, `scripts/test-altitude-render.ts`, `DZONGA_PROJECT_CONTEXT.md`)
  - `489a1c5` — `wave 3: research and draft Chitrakote Falls practical guide, stay & eat, and notes`
  - `57047e9` — `wave 3: research and draft Bodh Gaya practical guide, stay & eat, and notes`
  - `011a6a3` — `wave 3: research and draft Kaziranga practical guide, stay & eat, and notes`
  - `945c189` — `wave 3: research and draft Tawang practical guide, stay & eat, and notes`
  - `0727266` — `wave 3: research and draft Araku Valley practical guide, stay & eat, and notes`
  - `3ef82d5` — `wave 2: add destination pages for Spiti Valley, Khajuraho, Madurai, Rishikesh, Darjeeling`
  - `c0225d1` — `wave 2: draft Spiti, Khajuraho, Madurai, Rishikesh, Darjeeling`
  - `22a5e08` — `motion: phase 0 audit + phase 1 system (tokens, touch guards, motion=off)`
- **Checkpoint Contents:**
  - `components/destination/DestinationPage.tsx` — data-driven altitude rendering via `getAltitudeMetrics()` and `formatAltitudeSummary()` across `VerifiedFacts` and `PracticalGuide`.
  - `data/destinations.ts` — syntax fix + Wave 3 verification + source-checked `rishikesh` seasonal reconciliation (`months: [9, 10, 11, 12, 1, 2, 3, 4, 5]`, direct authoritative citations, `lastVerified: '2026-12-03'`) + `AltitudeMetric` data for `ladakh`, `tawang`, `spiti-valley`.
  - `package.json` & `scripts/test-altitude-render.ts` — permanent altitude SSR/helper regression test integrated via `npm test` and `npm run test:altitude`.
  - `DZONGA_PROJECT_CONTEXT.md` — tracked engineering handoff document.
- **Commit Conventions:** Lowercase scoped prefixes observed in history:
  - `wave <N>: <summary>` (one destination or wave milestone per commit)
  - `motion: <phase and scope>`
  - **Rule:** Do **not** run `git checkout`, `git restore`, `git reset`, or `git commit` unless explicitly instructed by the user.
- **Development Commands:**
  - Run `npm run dev` inside `C:\dev\DZONGA` for local preview (shows drafts with terracotta `Draft` badges and `Image pending` boxes).
  - Test production visibility with `npm run build && npm run start`.
  - On Windows PowerShell, `&&` is unsupported in older shells; chain commands with `;` or wrap in `cmd /c "cd /d C:\dev\DZONGA && ..."`, or pass `git -C C:\dev\DZONGA ...`.

---

## 13. Roadmap

### Confirmed / Recorded Plans
1. **Complete Remaining 18 Seeded Destinations (Wave 4+):** Research from official/verified sources, populate `facts`, `whyVisit`, `thingsToDo`, `stayAndEat`, `travellerNotes`, `nearby`, and `quickFacts` for:
   - `old-goa` (Goa), `kurukshetra` (Haryana), `netarhat` (Jharkhand), `ajanta-ellora` (Maharashtra), `loktak-lake` (Manipur), `aizawl` (Mizoram), `kohima` (Nagaland), `konark` (Odisha), `gangtok` (Sikkim), `hyderabad` (Telangana), `agartala` (Tripura), `havelock-island` (Andaman & Nicobar Islands), `rock-garden` (Chandigarh), `diu` (Dadra & Nagar Haveli and Daman & Diu), `old-delhi` (Delhi), `srinagar` (Jammu & Kashmir), `agatti-island` (Lakshadweep), `puducherry` (Puducherry).
   - *(Typical cadence observed in Waves 2–3: 5 destinations per wave).*
2. **Image Sourcing & Registry Clearance:** Populate `data/image-requests.json` for drafted destinations, run Wikimedia Commons / Unsplash sourcing with verified license URLs and creators, store optimized assets in `public/destination/<state-slug>/`, clear records in `data/images.ts`, and verify with `npm run audit:images`.
3. **Progressive Publication:** Once a drafted destination has a cleared hero image, `whyVisit`, and verified `facts` (passing `audit:publish`), promote `status` from `'draft'` to `'published'`.
4. **State Page Content (`data/states.ts`):** Populate `intro`, `heroImage`, and state-level `facts` where needed so `/states/[slug]` moves beyond `"Content coming soon."`.

### Recommendations (AI Observations — Not Yet Approved Scope)
1. **Prioritize Image Pipeline Stabilization & Clearance (Next Milestone):** Stabilize `scripts/fetch-commons-images.ts` / `image-credits.csv` / `data/images.ts` workflows and source cleared photography for existing Wave 1–3 drafts before researching additional waves or publishing new destinations.
2. **Backfill Wave 1 & Published Records:** Bring Wave 1 (`varanasi`, `jaipur`, `hampi`, `amritsar`, `kutch`) and `cherrapunji` / `alleppey` to parity with Waves 2–3 (`stayAndEat`, `travellerNotes`, `roads`, `tagline`, `region`, `quickFacts`).
3. **Link Homepage Menu & Treasures to `/explore`:** Update `app/page.tsx:112, 215` to route users to `/explore?treasure=<slug>` instead of `#explore` (matching `IdeaSection.tsx`).
4. **Freshness Monitoring:** `ladakh` facts (`2026-11-09`) are `24` days old and `alleppey`/`cherrapunji` (`2026-11-11`) are `22` days old as of `2026-12-03`; `permits` and `roads` carry a 90-day `fast-changing-stale` threshold in `audit-facts.ts` (due around Feb 2027).
5. **SEO & Testing Automation:** Add `app/sitemap.ts` and `app/robots.ts` for published routes and add Playwright visual/accessibility tests (`390px` viewport, `?motion=off`, Explore filter URL params, lightbox focus trap) alongside `npm test`.
6. **Archive/Remove Stale Desktop Copy:** Delete or archive `%USERPROFILE%\OneDrive\Desktop\DZONGA` once confirmed unused to prevent future agent confusion.

---

## 14. Important Instructions for Future AI Agents

1. **Verify You Are in `C:\dev\DZONGA`:** Always check `git -C C:\dev\DZONGA status --short` first. Ignore `%USERPROFILE%\OneDrive\Desktop\DZONGA`.
2. **Always Inspect Before Modifying:** Read target files, schemas, and related CSS before making edits.
3. **Do Not Unnecessarily Rewrite Working Components:** Preserve `Primitives.tsx`, `MotionProvider.tsx`, `RegistryImage.tsx`, `ExploreClient.tsx`, and working sections unless explicitly asked.
4. **Preserve the Existing Design Language:** Use the existing CSS variables, Switzer, Unbounded for the wordmark, and the reading and motion conventions in [MOTION.md](docs/architecture/MOTION.md).
5. **Never Fabricate Destination Facts:** Every fact in `data/destinations.ts` must come from verified external/official sources read during the session, cite `https://` `sources` (specific sub-pages when possible), carry accurate `lastVerified`, and align `months` integers strictly with prose. Omit entry fee numbers unless explicitly verified from an official fee schedule; prefer `"ticketed, check official portal"`.
6. **Respect Fact & Image Audit Rules:** Never add remote image URLs (`http`/`https`) in TSX/TS/CSS or reference Pinterest. Use `RegistryImage` backed by `data/images.ts` and `public/destination/`.
7. **Keep Drafts Unflagged for Production Until Ready:** Do not change `status: 'draft'` to `'published'` unless a cleared hero image exists in `data/images.ts` and `audit:publish` passes.
8. **Run Verification After Every Change:** Run `npm run audit:facts`, `npm run audit:images`, `npm run audit:publish`, `npx tsc --noEmit`, `npm run lint`, and `npm run build` (plus manual checks at desktop, `390px`, and `?motion=off` for UI changes).
9. **Explain Significant Decisions & Report Exactly:** Report all modified files, exact verification command outputs/results, and any remaining gaps—never claim a check passed unless run after the final edit.
10. **Avoid Scope Creep & Respect Architecture:** Do not introduce Tailwind, Framer Motion, external icon/UI libraries, or alter `lib/motion.ts` / `Primitives.tsx` without approval.
11. **Work in Small, Controlled Tasks:** Tackle one milestone or destination (or wave) cleanly, verify, and stop for review.
12. **Do Not Commit or Discard Changes Unless Explicitly Requested:** Never run `git checkout`, `git restore`, `git reset`, or `git commit` unless the user explicitly asks you to.

---

## 15. Handoff Instructions (Recommended Onboarding Workflow)

When starting a new session on DZÖNGA, follow this sequence before making any edits:

1. **Orient in the Correct Workspace:**
   - Run `git -C C:\dev\DZONGA status --short` and `git -C C:\dev\DZONGA log -10 --oneline`.
   - Confirm working tree state before making changes (Phase 2 baseline checkpoint `6174d42` on `2026-12-03`; Phase 3B checkpoint `177d099` and Phase 3C pilot checkpoint `9886fe7` on `2026-12-05`).
2. **Read Core Contracts:**
   - [MOTION.md](docs/architecture/MOTION.md) (motion rules, tokens, `?motion=off`, calm zones)
   - `data/destinations.ts` lines 1–75 (exact TypeScript schema including `AltitudeMetric`)
   - `data/states.ts` & `data/images.ts` (slug and image registry contracts including `destinationId`)
   - `scripts/audit-facts.ts`, `scripts/audit-images.ts`, `scripts/audit-publish.ts`, `scripts/test-altitude-render.ts`, `scripts/test-image-pipeline.ts`
3. **Establish Baseline Health:**
   - Run `cmd /c "cd /d C:\dev\DZONGA && npx tsc --noEmit && npm test && npm run lint && npm run audit:images && npm run audit:facts && npm run audit:publish"` (or inspect why a check fails).
4. **Confirm Current Milestone with the User:**
   - Check whether the next objective is continuing **bulk image sourcing** across the remaining `8` researched drafts (Waves 2–3), promoting approved drafted destinations to `'published'`, or starting **Wave 4** destination research across the remaining `18` empty stubs (`old-goa`, `kurukshetra`, `netarhat`, `ajanta-ellora`, `loktak-lake`, etc.).
5. **Execute & Verify:**
   - Make minimal, targeted edits strictly inside `C:\dev\DZONGA`, run the full verification suite after the final edit, test UI changes at desktop + `390px` + `?motion=off`, and report exact file links and command results to the user.

---

## 16. Phase 5B Completion State (`2026-12-09`)

- **Publishing Isolation & SEO:**
  - `/credits` (`app/credits/page.tsx`) filters via `getVisibleDestinations()`, uses `<RegistryImage>`, and displays human-readable headings. Static `public/destination/` assets remain directly addressable by URL (filtering `/credits` prevents UI/sitemap discovery, not static file access control).
  - Added `next.config.mjs`, `lib/site.ts`, `app/icon.svg`, `app/robots.ts` (preview/dev `disallow: /` guard), `app/sitemap.ts` (4 core + 3 published + 36 states = 43 URLs), `app/not-found.tsx`, `app/error.tsx`, `app/loading.tsx`, and `TouristDestination` / `WebSite` JSON-LD.
- **Navigation, Discovery & Responsive Stability:**
  - Shared `SiteHeader` (skip link, `aria-expanded`, modal `role="dialog"`, `Escape` close, focus trap & focus restoration, scroll lock) and `SiteFooter` across all routes.
  - Explore (`ExploreClient.tsx`) supports immediate-feedback debounced keyword search (`q`), sorting (`featured`, `name`, `state`), active filter chips with individual clear buttons, dev-only `Status (Dev)` filter, `<Link>` transitions with `{ scroll: false }`, and a collapsible filter drawer below `1024px`.
  - Homepage featured destinations driven by `getVisibleDestinations()`.
  - Resolved `.why.dark` token collision, `.things` column alignment, `"Islands"` kicker grammar, `NearbyPlaces` production draft badge leak, `PracticalGuide` 3× fact repetition, Lightbox focus restoration + Prev/Next + counter + 44×44px Close button, and tablet (`768px`) / mobile (`360px`) responsive overflows.
- **Self-Hosted Fonts & Motion:**
  - Self-hosted `Instrument Serif`, `Inter`, and `Unbounded` WOFF2 files with SIL OFL 1.1 `LICENSE.txt` notices under `app/fonts/` via `next/font/local` (offline production builds succeed with zero external font requests).
  - `MotionProvider.tsx` listens to `prefers-reduced-motion` `change` events dynamically and uses `motionTokens.durations.card` (`0.6s`); removed competing `html { scroll-behavior: smooth }` from `app/globals.css`.
- **Verification & Remaining Items:**
  - Baseline data preserved: 36 researched destinations, 36 state/UT intros, 102 cleared photographs, 173 audited facts, 3 published (`ladakh`, `alleppey`, `cherrapunji`), 33 drafts.
  - Regression suite extended with `scripts/test-phase5b.ts` (`npm test`).
  - **Deferred / Next Phase:**
    - **D4 (Published destination galleries):** Sourcing up to 6 gallery images for `ladakh`, `alleppey`, and `cherrapunji` awaits owner `WIKIMEDIA_CONTACT_EMAIL` configuration.
    - **Phase 6 Readiness:** Functional, accessibility, responsive, SEO, and offline build foundations are ready for Phase 6 (cinematic editorial redesign) and Phase 7 (motion architecture).

---

## 17. Phase 6B Completion State (`2026-12-09`)

- **Approved Direction 1 (*Living Monograph & Archival Cotton*):**
  - Replaced synthetic CSS cyan/green gradients with pure material surfaces (`#FAF7F0` Archival Cotton, `#EFE7D6` Limestone Sand, `#181B1A` Obsidian Charcoal, `#244F3B` Peepal Green, `#A9442A` Gerua Terracotta, `#C9922B` Turmeric Brass, `#4D7B8A` River Slate).
  - Unified `--gutter-page`, clamped `--space-sec-compact/major`, unified `--index-col` (`64px`, `40px` mobile), and bound all typography rules to `var(--font-serif)`, `var(--font-sans)`, and `var(--font-display)`.
- **Template & Storyboard Upgrades:**
  - **Homepage (`app/page.tsx`, `HomeClient.tsx`, `IdeaSection.tsx`):** Fixed `1920×1080` hero fold clipping (`min(100vh, 920px)` + 2-line display H1), added 2.3s threshold curtain, removed tilted `.place-card` rotation on Featured Landscapes, built sticky Obsidian **Five Treasures** showcase with interactive preview switching (`getVisibleDestinations()`-scoped), and added **Across 36 States & Territories** regional preview band.
  - **Destinations (`DestinationPage.tsx`, `destination.css`, `destination-template.css`):** Fixed Cherrapunji `360px` italic `em` tracking collision (`-0.005em`, `1.15` line-height), added 12-col sticky asymmetric `WhyVisit` spread, differentiated storytelling vs tabular H2 hierarchy, and removed blocky box borders on `PracticalGuide` & `StayAndEat`.
  - **Explore, States & Credits (`explore.css`, `states.css`, `StatePage.tsx`, `app/states/page.tsx`, `app/credits/page.tsx`):** Applied Monograph hairline architecture, added regional counts header on `/states`, and added verified visible regional hero plates on `/states/[slug]`.
- **Preserved Invariants & Next Phase:**
  - All `36` destinations (`3` published, `33` drafts), `36` state intros, `102` cleared photos, and `173` facts remain intact; `0` draft strings in `.next/static/chunks/*.js`.
  - Ready for **Phase 7 (Bespoke Motion & Interactive Polish)** once approved (alongside separately tracked D4 gallery sourcing and Next.js major upgrade).

---

## 18. Phase 6D Recovery & Handoff (`2026-12-10`)

### Recovery scope

Phase 6D was inherited as an uncommitted working-tree change set on `main`. Existing user changes were preserved; no reset, rebuild, dependency installation, bulk image download, commit, push, or deployment was performed.

The inherited changes cover the published gallery image pipeline and its data/UI integration: six new gallery photographs for Ladakh, Alleppey, and Cherrapunji; registry, destination, credits, and homepage updates; isolated Commons batch processing; destination filtering; and strict CLI/test validation. These are recorded as inherited changes, not as a new checkpoint.

### Verified automated state

- `npm run lint`: passed with zero ESLint warnings or errors.
- `npm test`: passed: fact-date tests, altitude rendering, image-pipeline tests, and Phase 5B regression tests.
- `npm run build`: passed image audit, fact audit, publish audit, TypeScript validation, and Next.js production build.
- Production build generated 49 static routes.
- Homepage First Load JS: 157 kB.
- Image audit: 108 total, 108 cleared, 0 errors, 0 warnings.
- Fact audit: 173 facts, 0 errors.
- Publish audit: 3 published destinations, 0 errors.

### Browser verification limitation

The available desktop browser could not connect to the active local preview: `localhost:3000` timed out and the previously open `localhost:3055` preview refused the connection. Therefore the following are **not independently verified in this recovery**: 1440×900 visual layout, 390×844 mobile layout, live image cropping/loading, animation timing, browser console state, lightbox open/close behavior, and physical keyboard traversal.

An accessibility-tree inspection of a previously rendered homepage did confirm visible semantics for the skip link, primary navigation, Five Treasures chapter tabs and links, three published destination links, image alt text, attribution links, and Credits navigation. This is supporting evidence only and does not replace fresh browser QA against the current working tree.

### Design direction and next roadmap

DZÖNGA remains an immersive digital encyclopedia and editorial atlas: Wikipedia-level knowledge, National Geographic-level storytelling, and Awwwards-level design. The design system should preserve the Living Monograph & Archival Cotton direction, editorial typography, cinematic image composition, hairline architecture, calm reading zones, accessibility, and performance. Future scope includes all 28 states and 8 union territories, food, culture, history, festivals, languages, people, architecture, craft, wildlife, documentaries, SEO articles, and interactive geography.

Phase 7 is proposed—not started—as **Immersive Editorial Design & Motion Architecture**:

1. Establish a route-level motion contract for page transitions, scroll reveals, parallax, and reduced-motion behavior using the existing GSAP/Lenis foundation.
2. Define reusable editorial motion primitives and performance budgets before adding new effects.
3. Prototype one destination and the homepage at desktop and mobile breakpoints, including lightbox focus management and keyboard behavior.
4. Add browser-based visual/console regression coverage and capture approved reference screenshots.
5. Only after approval, extend the motion system to the remaining published surfaces; defer state-encyclopedia implementation until the editorial foundation is accepted.

### Checkpoint guidance

Suggested checkpoint message for the owner: `Phase 6D: integrate verified published galleries and handoff documentation`. Do not commit until the owner reviews the current working tree and the browser QA limitation above. Keep the current uncommitted changes together for review; do not include unrelated edits.

---

## 19. Phase 6D Closure Attempt & Phase 7 Design Research (`2026-12-10`)

### Phase 6D closure status

Automated verification remains green. A fresh production build completed successfully and reported 49 generated routes, 157 kB homepage First Load JS, 108 cleared images, 173 audited facts, and 3 published destinations.

Browser closure remains **blocked by the local execution environment**, not by a confirmed application regression. No accessible Node process or listener was found before startup. After rebuilding, `next start -p 3047` reported `Ready`, but PowerShell `Invoke-WebRequest`, `curl`, and the browser surface could not connect to that server. Because a live browser session could not be established, no Phase 6D checkpoint commit was created and no full closure claim is made.

No unrelated process was terminated. No images, dependencies, content, attribution records, environment files, or generated scouting scripts were added or removed.

### Design reference research

The references were studied for principles rather than layout replication:

- [National Geographic redesign](https://www.nationalgeographic.com/pages/article/website-redesign-relaunch-verticals): treat each story as a portal into exploration; use strong editorial packaging and curiosity-led entry points.
- [Google Arts & Culture Explore](https://artsandculture.google.com/explore?hl=en) and [Museum Memory](https://artsandculture.google.com/experiment/UwFgDuAF8A7n0A): make curation itself interactive; let relationships between artefacts, themes, and spaces become discoverable.
- [Sahapedia](https://www.sahapedia.org/about-us): combine articles, photo essays, video, oral histories, maps, timelines, multiple languages, and expert curation in an accessible open encyclopedia.
- [SBS The Boat case study](https://www.distil.im/projects/the-boat): motion must serve narrative; a conventional scroller can transform into a spatial story when animation, illustration, sound, and interaction have a clear dramatic purpose.
- [Bruno Simon](https://bruno-simon.com/): an extreme WebGL experience succeeds through explicit controls, quality settings, mobile/tablet input, and a documented technical model—but its game-like interaction should be treated as an optional mode, never as the only way to access knowledge.
- [Awwwards mobile performance guidance](https://www.awwwards.org/brainfood-mobile-performance-vol3.pdf): favor transform/opacity for animation, avoid layout-triggering properties, target smooth frame delivery, and treat mobile performance as a design constraint.

**Knowledge × Modern Design × Storytelling × Motion × Immersion.**

These five pillars carry equal creative weight. The benchmarks are Wikipedia-level knowledge, National Geographic-level storytelling, Awwwards-level visual design, exceptional cinematic motion, and meaningful immersive 3D exploration. Animation, cinematic transitions, scroll-driven storytelling, and interactive 3D are core to the editorial experience. Hold typography, margins, padding, alignment, visual hierarchy, photography, originality, responsiveness, motion, and interaction design to a 10/10 quality target.

### Current implementation audit

#### Verified through code inspection

- Typography already has a purposeful local font system: Instrument Serif, Inter, and Unbounded, with shared CSS variables.
- The palette and spacing tokens support the Living Monograph direction, but many component-level transitions remain independently authored rather than centrally tokenized.
- GSAP, ScrollTrigger, and Lenis are already installed and coordinated through `MotionProvider`.
- Lenis and ScrollTrigger cleanup exists, including ticker removal and instance destruction.
- Reduced-motion handling exists in `MotionProvider`, CSS media queries, and the `?motion=off` contract, but coverage should be tested per component rather than assumed globally.
- Header navigation and gallery lightbox include focus restoration, focus trapping, Escape handling, and Lenis pause/resume behavior.
- The gallery lightbox uses a semantic dialog and contain-style image presentation.
- The current motion vocabulary is strongest on reveal, cover, hover, and intro transitions; it does not yet provide a full page-transition or shared-image-transition architecture.
- The current image system is registry-driven and attribution-aware, which is an important foundation for future art direction.

#### Inferred weaknesses requiring visual confirmation

- Editorial hierarchy may still flatten when long fact-heavy destination sections accumulate after the cinematic opening.
- The homepage and destination templates likely need more deliberate transitions between calm reading zones and high-energy visual chapters.
- Parallax and horizontal storytelling primitives are not yet a named reusable system.
- Navigation, page transitions, and lightbox transitions are not yet coordinated as one global temporal language.
- Responsive re-composition—not just breakpoint resizing—should be reviewed at 768px and 390px once browser access is available.
- Image art direction is strong at the registry level but needs a documented crop/focal-point policy per story role.

### Proposed design system

1. **Editorial grid:** retain the 12-column desktop structure, define explicit reading measure, index rail, image rail, and full-bleed exceptions; recompose to 4 columns on tablet and a single reading column plus intentional full-bleed moments on mobile.
2. **Type roles:** display title, chapter marker, dek, body, caption, fact label, and metadata should each have a documented size, measure, leading, tracking, and maximum line count.
3. **Story surfaces:** Archival Cotton for reading, Limestone Sand for transitions, Obsidian Charcoal for immersive chapters, and restrained Peepal/Gerua/Brass accents for wayfinding.
4. **Image roles:** hero, portrait, landscape, detail, archival plate, gallery, and map texture each receive an aspect-ratio and focal-point contract.
5. **Navigation:** persistent orientation through chapter markers, route title, progress cues, skip link, and an accessible menu; never require motion to discover the information architecture.
6. **Content primitives:** `StoryIntro`, `ChapterMarker`, `EditorialFigure`, `FactTable`, `Timeline`, `Quote`, `MapPanel`, `VideoChapter`, `Gallery`, `RelatedStories`, and `Sources/Credits`.

### Proposed motion architecture

- **Motion tokens:** duration tiers, easing families, distance scales, stagger caps, and a motion intensity setting shared by CSS and GSAP.
- **Entrance grammar:** one hero entrance per route, using staged typography and image masking; avoid animating every card independently.
- **Scroll grammar:** use ScrollTrigger for chapter state changes, image scale/crop evolution, and small editorial reveals; reserve pinning for narrative cause-and-effect.
- **Parallax:** use layered transforms with strict depth limits, disabled or simplified on touch and reduced-motion contexts.
- **Horizontal chapters:** use native horizontal overflow or a bounded pinned sequence only when the content relationship is spatial; preserve keyboard and touch equivalents.
- **Transitions:** establish a route transition shell and image identity keys so an outgoing image can become the incoming hero without blocking access to the destination document.
- **Microinteractions:** use directional affordances, hover crop shifts, tab state changes, and focus feedback; no decorative cursor or motion-only feedback.
- **Lifecycle:** every GSAP context, matchMedia branch, Lenis listener, ResizeObserver, and RAF must have explicit cleanup; avoid global mutable animation state beyond the existing Lenis bridge.
- **Mobile:** shorten sequences, remove competing layers, avoid scroll hijacking, respect reduced motion, and prefer immediate content visibility.

### 3D feasibility assessment

The owner approved semantic SVG geography as the foundational accessibility and navigation layer. The long-term creative ambition includes interactive terrain, scroll-driven camera movement, and shader-based storytelling. Three.js, React Three Fiber, and WebGL remain approved for feasibility research and controlled prototyping once work resumes with owner approval. Dependency installation remains deferred.

Recommended sequence:

1. Start with a semantic SVG/HTML India map and synchronized state index.
2. Add an optional terrain/photo depth treatment using CSS or a small canvas only if it improves comprehension.
3. Evaluate Three.js for a focused terrain or geographic chapter, loaded on demand and isolated from the base route.
4. Consider React Three Fiber only if the interaction model genuinely benefits from a React scene graph; do not use it merely as a visual layer.

Every 3D chapter must have a static poster, accessible list/map alternative, keyboard controls, reduced-motion mode, low-quality mode, and a no-WebGL fallback. Budget the scene for mobile GPU limits, compressed textures, lazy loading, one active canvas, and no simultaneous heavy video/canvas layers.

### Editorial component architecture

Future content should be modeled as typed editorial blocks rather than destination-only fields. A route can compose an introduction, geographic context, chronology, voices, artefacts, food or craft modules, media chapters, gallery plates, related regions, and source records. Blocks must render meaningful HTML without JavaScript, then progressively enhance with motion, maps, and media.

### Performance and accessibility requirements

- Preserve static HTML and crawlable headings, captions, credits, and article text.
- Keep motion on transform/opacity where possible; avoid layout and paint loops.
- Set image dimensions, use responsive sources, lazy-load below the fold, and reserve space to prevent layout shift.
- Maintain a single smooth-scroll owner and clean it up on route changes.
- Support keyboard operation, visible focus, Escape behavior, focus restoration, reduced motion, touch input, and screen-reader labels for every interactive chapter.
- Provide captions/transcripts for video and audio, descriptive alt text for editorial images, and a text alternative for maps and 3D.
- Track Core Web Vitals, long tasks, animation frame drops, JavaScript transfer, image weight, and WebGL memory in representative devices.

### Prioritized Phase 7 roadmap

1. Approve the design and motion contracts; do not change branding yet.
2. Build a small token layer for spacing, type roles, timing, easing, and motion intensity.
3. Refactor one homepage chapter and one destination chapter onto reusable motion primitives.
4. Add route-transition and shared-image-transition prototypes with reduced-motion fallbacks.
5. Create a responsive editorial QA matrix for 1440×900, 1280×800, 768×1024, and 390×844.
6. Add automated browser checks for console errors, focus order, lightbox behavior, image failures, and route transitions.
7. Plan the semantic SVG geography layer and define controlled 3D prototypes around terrain, camera movement, and shaders. Evaluate them against editorial purpose, accessibility, and device performance.
8. Reassess performance and accessibility on real low-power mobile hardware.
9. Only after approval, extend the system to future editorial content types and state encyclopedia work.

Phase 7 remains research and planning only. No new animation or 3D dependencies were installed, no state encyclopedia work began, and no additional photographs were downloaded.

### Phase 6D browser QA and checkpoint

The owner provisionally accepted the automated results and will test preview connectivity from an independent Windows PowerShell session. Pause implementation until the owner shares the connectivity results. Preserve the current working tree and reuse the completed research and image sourcing.

Once browser access is established, check all six new gallery photographs and their crops, the homepage and Five Treasures, the three published destinations, and Credits at 1440 × 900, 1280 × 800, 768 × 1024, and 390 × 844. Verify navigation, lightbox behavior, keyboard access, and motion. Inspect browser console and network errors and capture screenshots. Fix confirmed Phase 6D regressions only, run lint, tests, and the audited production build, and review the staged diff for unrelated files, secrets, and generated artifacts. After verification passes, create the approved local checkpoint `Phase 6D: integrate verified published galleries and handoff documentation`. Push, deployment, and further draft publication remain outside this scope.

### Phase 6.5 — Security Hardening (required before public deployment)

Inspect the lockfile-resolved Next.js version and dependency tree against current upstream security advisories. Record affected versions and whether the relevant features are used in DZÖNGA. Select a targeted supported remediation based on the findings and review the lockfile and migration impact before applying it. Avoid blind upgrades and `npm audit fix --force`. Re-run the dependency audit, lint, tests, audited production build, and affected browser smoke checks. Resolve the Next.js dependency security concerns and document the evidence before any public deployment.

## 20. Current foundation status

The owner approved the desktop homepage and corrected mobile galleries as the Phase 6D foundation. Final creative acceptance remains open. The five equal pillars are **Knowledge × Modern Design × Storytelling × Motion × Immersion**.

The fresh build generated 49 routes, with homepage First Load JS at 157 kB. Audits passed for 108 cleared photographs, 173 facts and three published destinations. All 14 Playwright checks passed across the nine approved viewport sizes. At 390 px, gallery heading, images and captions share a 21.44 px gutter. The item gap is 36 px and photographs retain a 4:3 ratio. Desktop geometry matched the prior build. Browser checks cover gallery attribution, lightbox focus wrapping and restoration, archive selection, reduced motion and Lenis startup. GSAP choreography and full accessibility remain outside the automated coverage.

This status supersedes the earlier browser blocker and proposed checkpoint messages. Phase 6.5 is required before public deployment. Phase 7 requires owner approval.

## 21. Mandatory creative quality contract

Document the following individual quality targets:

| Category | Required target |
|---|---|
| Margins | 10/10 |
| Padding | 10/10 |
| Alignment | 10/10 |
| Spacing | 10/10 |
| Typography | 10/10 |
| Colour system | 10/10 |
| Visual hierarchy | 10/10 |
| Photography | 10/10 |
| Image composition | 10/10 |
| Caption readability | 10/10 |
| Component consistency | 10/10 |
| Modern appearance | 10/10 |
| Originality | 10/10 |
| Brand identity | 10/10 |
| Navigation | 10/10 |
| Responsiveness | 10/10 |
| User experience | 10/10 |
| Microinteractions | 10/10 |
| Animation | 10/10 |
| Cinematic transitions | 10/10 |
| Scroll-driven storytelling | 10/10 |
| Immersive 3D | 10/10 |
| Accessibility | 10/10 |
| Performance | 10/10 |

These are aspirational acceptance targets, not achieved scores.

Do not artificially assign perfect ratings.

Use measurable geometry, visual evidence, interaction testing, performance measurements and critical human review.

A high score in one category must not compensate for weaknesses in another.

## 22. Phase 7 creative direction

Document the following requirements for upcoming implementation. Do not implement them during Phase 6.5.

Phase 7 must represent a substantial creative transformation rather than another minor CSS refinement.

The current website is professional and editorial, but it is not yet sufficiently modern, experimental, original or immersive.

Our intended direction is:

**Modern Cinematic Editorial × Experimental Interactive Design × Immersive Digital Atlas**

### Phase 7B — Modern editorial design system

Develop a comprehensive visual system covering:

- Precise responsive spacing and alignment.
- Expressive contemporary typography.
- Experimental editorial compositions.
- Asymmetric layouts with intentional visual balance.
- Strong photographic art direction.
- Distinctive navigation.
- Modern interactive components.
- Consistent visual rhythm.
- Exceptional mobile experiences.
- Long-form editorial readability.

Avoid generic AI-generated designs, conventional template compositions, repetitive card grids, unnecessary rounded containers and decorative gradients.

Do not unnecessarily replace the established brand identity.

### Phase 7C — Advanced cinematic motion

Motion is a core creative pillar, not optional decoration.

Future implementation must explore:

- Cinematic entrance sequences.
- Advanced GSAP choreography.
- Seamless route transitions.
- Shared-element image transitions.
- Masked typography reveals.
- Multi-layer parallax.
- Scroll-driven storytelling.
- Pinned editorial sequences.
- Horizontal storytelling where appropriate.
- Meaningful microinteractions.
- Interactive navigation transitions.
- Photographic depth and immersive compositions.

Motion must remain responsive, accessible and performant.

Avoid excessive loading sequences, repetitive fade-up animations, scroll hijacking and meaningless decorative movement.

### Owner-approved cinematic and editorial execution order

1. Phase 8A — Cinematic 3D feasibility. The owner provisionally accepted technical feasibility and requested substantially stronger creative work.
2. Phase 8B — Advanced cinematic 3D experiences. The owner accepted the creative and technical foundation. Four isolated prototypes established spatial photography, cinematic passages, destination discovery and a continuous editorial sequence.
3. Phase 8C — Kinetic typography, immersive scrolling and seamless navigation architecture. The owner approved the recovered Phase 8C direction for homepage integration.
4. Phase 8D.1 — Homepage enhancement. The production homepage carries the approved arrival and narrative techniques. Owner review of the integration is pending.
5. Phase 8D.2 — Explore page enhancement. Production Explore combines a photographic discovery index with the existing search and filter vocabulary. Owner creative review is pending.
6. Phase 8D.3 — Living Atlas enhancement. Develop spatial storytelling around the approved interactive 2D SVG map.
7. Phase 8D.4 — States page enhancement. Create expressive regional discovery.
8. Phase 8D.5 — Destination page enhancement. Integrate immersive editorial storytelling.
9. Phase 7C.2F — Website-wide creative excellence. Refine originality, storytelling, photography and design consistency.
10. Phase 7C.3 — Full seamless navigation integration. Implement approved shared elements and navigation transitions across production routes.
11. Phase 7C.4 — Advanced destination storytelling. Develop connected editorial narratives.
12. Phase 7C.5 — Performance and accessibility. Complete website-wide optimization and accessible verification.
13. Phase 7C.6 — Final creative and technical validation. Evaluate all 24 criteria and obtain owner approval.
14. Phase 9 — State encyclopedia expansion. Research and develop coverage of 28 states and eight union territories.
15. Phase 10 — Cultural and culinary encyclopedia. Expand researched regional history, culture and cuisine.
16. Phase 11 — Films and documentary experiences. Integrate authorized documentary and YouTube viewing.
17. Phase 12 — [Ecosystem expansion](docs/roadmap/PHASE_12_ECOSYSTEM_EXPANSION_ROADMAP.md), sequenced as 12A–12P.
18. Phase 13 — SEO, media optimization and performance. Continue discoverability, structured content, metadata and internal links.
19. Phase 14 — Final accessibility and quality assurance.
20. Phase 15 — Final security hardening and production readiness.
21. Phase 16 — Public launch and Awwwards submission.

Future phases require approval. Maintain the original colour identity, Switzer, Unbounded wordmark, licensed photography and editorial publication controls. The existing Five Treasures composition, interactive behavior and choreography are protected. The Living Atlas retains its approved design and 2D SVG map. Phase 6.5 security clearance remains required before public deployment.

## 41. Phase 8D.2R isolated hero motion comparison lab

The non-production route `/hero-lab` provides an owner comparison of three identical Pangong Tso hero demonstrations: A uses the current GSAP/ScrollTrigger scrub architecture, B uses one direct native scroll-progress writer, and C uses CSS `scroll-timeline` with a direct-scroll fallback. Each includes the monograph return path, mode switching, scroll/progress/scale/frame diagnostics and reduced-motion behavior. It does not modify the production homepage or global Lenis settings. Start with `npm run build && npm run start -- -p 3070`, then open `http://127.0.0.1:3070/hero-lab`. No alternative is approved for production integration until owner comparison and acceptance.

## 23. Quality verification framework

For every future creative implementation:

1. Inspect the existing experience.
2. Identify measurable and visual weaknesses.
3. Research relevant high-quality references.
4. Establish explicit acceptance criteria.
5. Implement within the approved scope.
6. Test across desktop, tablet and mobile.
7. Capture before-and-after evidence.
8. Critically evaluate every design category.
9. Correct confirmed weaknesses.
10. Request independent visual approval.

Never claim 10/10 solely because automated tests pass.

Technical correctness and creative excellence are separate requirements.

## 24. Phase 6.5 migration candidate

Branch: codex/phase65-next16. Rollback: e5b4fe8d287c6f2974688095376543573d6da65e. A verified Git bundle is saved in the original workspace under .cache/phase65-candidate/foundation.bundle.

The isolated candidate uses Next.js and eslint-config-next 16.5.1, React and React DOM 19.3.1, TypeScript 5.9.3, ESLint 9.39.5 and Node 24.20.0. ESLint 10 conflicts with the current import, JSX accessibility and React plugin peer ranges. ESLint 9 satisfies those ranges but is deprecated in the registry. The targeted cross-spawn update resolves to 7.1.2. Playwright, GSAP and Lenis were retained. Sharp 0.35.6 resolves through Next.js as an optional dependency. No direct Sharp dependency is needed for this preview. Target-platform optimizer behavior still needs validation before deployment.

Both npm audit scopes report zero findings, down from 13 full and two production package findings. That registry result does not cover the [announced December 15 security release](https://nextjs.org/blog/upcoming-nextjs-security-release-december-2026). Next.js will publish affected versions and patches at release time. This local migration checkpoint is approved for development. Public deployment and security sign-off remain pending review of the patched release and its advisories.

Destination and state route parameters and metadata now await the framework promises. The build explicitly retains Webpack. ESLint uses flat config with three line-level exceptions for existing browser state synchronization. Playwright waits for the streamed loading landmark to settle before checking the rendered page.

TypeScript, lint, existing tests, all content audits, the production build and all 14 Playwright checks passed. The audit counts are 108 cleared photographs, 173 facts and three published destinations. The build reports 48 static pages in its generation step versus 49 previously. Manifest comparison retained all 46 prior prerender entries and added two internal error entries. The homepage title matched. Homepage HTML script tags account for 202,319 gzip bytes on the baseline and 242,222 on the candidate when each referenced script is compressed independently. This is a like-for-like local estimate, distinct from the old 157 kB framework First Load JS metric.

Representative desktop homepage and mobile Ladakh screenshots were visually compared against the foundation. Composition and gallery alignment matched, with slight image encoding differences. Screenshots reside in playwright/.artifacts/screenshots. The migration itself preserves the foundation design.

### Development and patch workflow

All upcoming work runs on main in C:\dev\DZONGA. Phase 7B is approved. The Phase 6D commit remains the rollback point. Apply future framework fixes directly on main as a focused change and rerun security, build and browser checks. The existing migration worktree records the isolated validation history.

When the upstream release appears, confirm the affected versions and patched stable release, update the targeted dependencies and lockfile, rerun both audit scopes, lint, TypeScript, automated tests, the audited production build and all 14 Playwright tests. Keep previews bound to loopback pending security review. No issue-specific mitigation can be verified until upstream publishes the affected features.

## 25. Earlier security assessment retained for reference

### Pre-migration findings

Foundation checkpoint: e5b4fe8d287c6f2974688095376543573d6da65e.

The registry audit reports 13 affected package entries (2 critical, 7 high, 4 moderate). The production-only audit reports 2 (1 critical, 1 high).

| Scope | Direct | Transitive |
|---|---|---|
| Production | next (critical) | postcss (high) |
| Development | eslint-config-next (high), eslint (moderate) | cross-spawn (critical), @next/eslint-plugin-next, @typescript-eslint/parser, @typescript-eslint/typescript-estree, glob, minimatch (high), file-entry-cache, flat-cache, rimraf (moderate) |

Playwright 1.65.2 is development-only and did not appear in either audit. Next.js 14.2.35 is outside upstream support. npm identifies Next.js 16.5.1 as its production remediation candidate. Confirm the target with a candidate lockfile audit before accepting it. Upstream references: https://nextjs.org/support-policy and https://github.com/vercel/next.js/security/advisories.

The major migration requires owner approval. Check the Node.js minimum, React and React DOM peer requirements, React type updates, async route parameters, ESLint flat config and the replacement for next lint, bundler defaults, image optimizer behavior and cache settings. Revalidate the static route count, publication boundaries, GSAP and Lenis behavior, and responsive image and interaction behavior. Compare against the 157 kB homepage First Load JS baseline with equivalent measurements if the new build output changes its reporting.

Sharp is absent from this baseline. Evaluate what the chosen Next.js version already includes before adding a direct dependency. For self-hosting, test native binaries on the deployment OS and architecture, audit the resolved package and native image libraries, and compare AVIF/WebP output, visual crops, latency and memory. For managed deployment, confirm which optimizer runs on the platform. Sharp is not a framework security fix. See https://nextjs.org/docs/messages/sharp-missing-in-production.

Security changes and the separate security checkpoint are pending the framework decision. Phase 7 implementation remains on hold.

## 26. Phase 7B editorial implementation

The owner directed ongoing development on main in C:\dev\DZONGA. The Next.js 16.5.1 migration was fast-forwarded to 22a300c. The e5b4fe8 foundation remains the rollback commit. The independent migration worktree is retained as validation history. Local previews remain on loopback pending the upstream security review.

The homepage now pairs a photographic plate with the masthead, gives readers direct links to its three main chapters, and presents featured destinations as an asymmetric editorial spread on wider screens and a continuous reading sequence on mobile. The regional index groups region headings and state links on a shared grid. Typography, chapter gaps and reading measure use named editorial tokens. Existing destination text, photographs, credits, and motion infrastructure underpin the new composition.

Review the desktop and mobile homepage and dispatch screenshots against the Phase 6D baseline. Verify title and image balance, small-screen gutters, reading order, imagery, and chapter navigation. The five creative pillars and all individual 10/10 targets remain acceptance criteria for owner review.

Set DZONGA_LOCAL_DIST=1 for the local production build and preview to keep QA output under .cache/phase7-local. Bind the preview to 127.0.0.1 and point DZONGA_BASE_URL at its port. Next.js may add the isolated output type paths to tsconfig.json during a build. Those generated paths are local QA state.

### Phase 7B homepage and Ladakh prototypes

The homepage now opens directly with a short photographic reveal, verified dispatch credits, and keyboard focus that follows the active Five Treasures chapter. Ladakh shares the chapter index and editorial footer, adds direct access to verified logistics, and leaves the gallery geometry intact. See [Phase 7B prototype review](docs/reviews/PHASE_7B_REVIEW.md) for the reference decisions, individual quality assessments, measurements, and remaining owner review. The next creative phase requires owner approval.

### Phase 7B owner colour correction

The owner rejected the black-and-gold colour application. Use the Phase 6D implementation at e5b4fe8 and the migration at 22a300c as the source of truth for palette, surface distribution, headline colours, accents, typography and logo. Changing those brand choices requires owner approval. Explore composition, image sequence, motion, interaction and 3D within that constraint.

The correction retains the editorial chapter navigation, asymmetric dispatch grid, regional alignment, gallery, focus handling and motion alternatives. The homepage reuses the foundation full-bleed photo and contrast overlay, with ivory headlines and saffron limited to small cues. Ladakh restores its sand deck and uses paper and forest green for the new chapter index. The lead Ladakh dispatch uses the already-cleared Nubra Valley plate, with its own recorded photo attribution. The layout reserves a full-width grid for hero credits so font loading cannot squeeze the coordinates into a second row.

In the corrected 1440 px capture, the gap from the end of the upper secondary dispatch to the next dispatch fell from 149 px to 36 px. Five repeat desktop Chromium loads recorded CLS of approximately 0.00031–0.00035 after the correction. The prior run reproduced a 0.085 outlier whose shift sources included the masthead and the credit row; the credit row lost about 26 px as fonts resolved. Five corrected mobile loads recorded approximately 0.00064–0.00067. These are local lab samples. The fifteen Playwright checks and the existing regression suite passed. Visual evidence is in playwright/.artifacts/colour-after and the corrections await owner approval.

### Phase 7B final visual refinement

The approved full-bleed cover, contrast overlay, headline colours, brand palette, typography and wordmark are the review baseline. The desktop chapter index has stronger rules and visible focus. The mobile index uses three full-width 44 px rows with right-aligned arrows. The two-column hero credit grid remains in place on desktop.

The dispatch link indicator now sits next to the title in forest green, with an underline on the title for hover and keyboard focus. The mobile section label and archive link have an explicit gap, and the archive label stays on one line. The desktop spread retains the asymmetric lead, the 36 px gap between secondary dispatches at 1440 px, and the credited Nubra Valley photograph. The gallery count sits closer to the heading and each plate has a visible View photo cue. The 390 px plate width, aspect ratio, gutter and captions remain intact.

The Pangong Tso source measures 2400 × 1800 and Nubra Valley measures 2400 × 1170. Both cover crops need more source pixels than the width of the visible frame implies. The responsive size hints account for that crop, with a restrained mobile high-density hint for the hero to limit transfer. Next.js still handles AVIF/WebP optimization with the existing configuration. Full-density rendering is bounded by the available source detail.

Evidence is stored under playwright/.artifacts/refinement-before and playwright/.artifacts/refinement-after. Keep the refinements for owner review before advancing to Phase 7C. The 24 individual 10/10 targets remain the acceptance contract.

Final verification passed the audited production build, lint, TypeScript, the existing automated tests and all 15 Playwright tests at the nine approved viewport sizes. The final browser report and screenshots are in the ignored Playwright artifacts directory. Five local reduced-motion samples recorded desktop CLS of 0.00031 and mobile CLS of 0.00064–0.00066. Mobile hero height remained 776 px at 390 × 844. Ladakh plates remain 347.13 × 260.34 px at the 21.44 px gutter, with the count now alongside the heading at that width. The sampled minimum contrast of the mobile intro rose from 4.13:1 to 5.04:1 with localized shading. Tab navigation confirmed a visible 2 px chapter-link outline, and Escape returned focus to the gallery opener.

At 390 px and 2× density the hero variant rose from 828 px / 43 KB to 1080 px / 72 KB. At 3× it rose from 1200 px / 88 KB to 1920 px / 209 KB. Nubra at desktop 1× moved from 750 px / 13 KB to 1200 px / 30 KB. The sharper variants cost additional transfer, and the original image bounds recoverable detail. These are local samples, with no field performance claim.

### Phase 7B accepted foundation

The owner accepted the restored colour identity, full-bleed hero and responsive editorial refinements as the Phase 7B creative foundation. All 24 individual 10/10 targets remain acceptance criteria for future work. Phase 7C.1 uses checkpoint `4cada6bdb57eda04ec9dbb91a5ebe61d9e70845a`.

The desktop gallery's 40 px inset came from the browser's default figure margin. The gallery now resets figure margins at every breakpoint, uses two equal desktop columns and retains the established one-column mobile geometry. Browser tests compare heading, plate, caption and grid edges on all three published destinations. Photos, source links, controls and motion behavior remain intact.

For future performance work, the 390 px homepage hero delivers approximately 72 KB at 2× instead of 43 KB and 209 KB at 3× instead of 88 KB. This buys detail in the portrait cover crop. Investigate an approved, provenance-preserving mobile crop and measure transfer and LCP together before changing the image strategy.

Final browser measurements match across Ladakh, Alleppey and Cherrapunji. At 1440 × 900, the heading, first photo and caption align at x = 79.1875 px with a 31.68 px column gap and plates approximately 624.97 × 468.72 px. At 390 × 844, the x = 21.4375 px gutter, 347.125 × 260.344 px plates and 36 px row gap are preserved. Five local CLS samples per viewport measured 0.00031–0.00035 desktop and 0.00064 mobile. Desktop and mobile evidence is in playwright/.artifacts/phase7b-final.

## 27. Phase 7C.1 motion architecture and prototype

Phase 7C.1 covers the homepage hero and monograph, with responsive photo and type entrances, desktop photo depth and chapter feedback. The existing showcase, editorial layout, colour application, typography, gallery geometry and published content remain the Phase 7B foundation.

[MOTION.md](docs/architecture/MOTION.md) records reference observations, runtime ownership, typed tokens, accessibility and performance gates, and future route and 3D approaches. See `playwright/.artifacts/phase7c1/` for ignored profiles, recordings and screenshots. A verified Git bundle and the pre-existing workspace changes are saved locally under `.cache/phase7c1-backup/`.

The owner approved a separate local architecture checkpoint and asked for stronger cinematic choreography after rating the Phase 7C.1 motion prototype 6/10. The architecture is recorded at `ce8e9568611ad3cd8eff6fed9f9677a49b5c9f09` on `main`. The approved Phase 7B visual foundation is preserved at `4cada6b`.

## 28. Phase 7C.2 signature cinematic experience

The homepage motion now follows the landscape. A coordinated Pangong Tso opening leads into the monograph and field dispatch. Five Treasures uses direction-aware photo cuts and keeps navigation usable when a photograph is pending. Touch uses native scrolling and its own pacing. The motion-off settings preserve keyboard access and the static homepage includes an expandable archive with all five dispatch summaries and photo links.

[MOTION.md](docs/architecture/MOTION.md) records the research, decisions, iterations, validation and remaining performance limits. Lab and video evidence is stored under `playwright/.artifacts/phase7c2/`. The working implementation is unstaged for owner review. The five creative pillars and all 24 individual quality targets remain in force.

Phase 7C.3 route transitions, Phase 8 cinematic spatial work and public deployment remain separate decisions. The Phase 6.5 security clearance requirement still applies.

## 29. Phase 7B.1 Switzer typography modernization

The owner approved Switzer as the primary face across the site. This supersedes previous typeface proposals. The wordmark, palette, photographic cover, editorial grids and Phase 7C timelines retain their approved implementation.

The local font comes from the [official Switzer page](https://www.fontshare.com/fonts/switzer). The [included ITF Free Font License](app/fonts/switzer/FFL.txt), version 2.0 dated 17 August 2026, permits commercial use and self-hosting for the licensee's own site. The license restricts modifying and redistributing the font software. DZÖNGA uses the publisher's WOFF2 unchanged and keeps the binary out of Git.

On a fresh checkout, download Switzer directly from Fontshare and place the supplied `Fonts/WEB/fonts/Switzer-Variable.woff2` at `app/fonts/switzer/Switzer-Variable.woff2` before building. The file used for review has SHA-256 `d1bf801ffb1a6096def70a7c532255722ad87d948b13a8a586e342f7091f8ee4`. Once installed, the build and website use the local file, with no Fontshare API or CDN at runtime.

The verified pre-change bundle and working-file copies are under `.cache/phase7b1-backup/`. Before-and-after evidence is under `playwright/.artifacts/phase7b1/`. All 24 individual quality targets remain in force.

The nine-viewport typography sweep covered the homepage, Explore, States, three regional samples and all three published destinations (81 route-and-viewport combinations). No heading extended outside the viewport. All 24 existing Playwright tests passed, along with TypeScript, ESLint, the automated tests, all three content audits and 48/48 static page generation. Both hero-line masks played and cleared in the normal-motion desktop and mobile recordings.

On comparable loopback Chromium runs, homepage font transfer fell from 138,300 B across six requests to 64,772 B across two same-origin requests. The median of three desktop samples was 144 → 184 ms LCP and 0.000354 → 0.000089 CLS. Two mobile samples per version at 390 × 844 with 4× CPU slowdown and 1.6 Mbps down gave 3.852 → 3.504 s median LCP and 0.000645 → 0.000215 CLS. These are lab samples. Slow-mobile LCP and physical-device validation remain open.

## 30. Phase 7C.2R creative direction reset

The owner rated Phase 7C.2 at 5/10 and requested a rethink of the experience architecture. Its implementation remains uncommitted. Switzer, the Unbounded wordmark, the palette, the full-bleed photographic identity, authentic credits and semantic access remain protected. Layout, hierarchy and the chapter model are open for review. All 24 individual quality targets remain in force.

[CREATIVE_DIRECTION_2.md](docs/research/CREATIVE_DIRECTION_2.md) documents The Living Expedition, The Living Atlas and The Cultural Odyssey. Desktop and mobile storyboards, interaction frames, and the [side-by-side review](playwright/.artifacts/phase7c2r/comparison/index.html) are in ignored local artifact storage. The Living Atlas is the recommendation for review. Owner approval is pending.

The verified starting backup is under `.cache/phase7c2r-backup/`. Production source is unchanged. Begin Phase 7C.2P only after the owner approves a direction and scope. Phase 7C.3 remains on hold.

## 31. Phase 7C.2P The Living Atlas prototype

The owner approved Direction B on December 11, 2026. The prototype lives at `/living-atlas`, linked from the homepage regional atlas and set to `noindex`. The Pangong Tso arrival leads to a Natural Earth coastline, an equivalent place index and a single editorial record for Ladakh, Cherrapunji or Alleppey. The Places and Nature lenses compare approved photographs at the same regional anchor. Each keeps its registry credit and links to the corresponding published destination.

The URL fragment identifies the active place and lens. Native scrolling, deep links, browser history and a text index support the whole reading path. Switzer, the wordmark and the approved palette carry into the prototype. All five creative pillars and all 24 individual quality targets remain in force.

[Phase 7C.2P review](docs/reviews/PHASE_7C_2P_REVIEW.md) records the changes, production build, browser evidence, performance and remaining review items. The prototype is available locally for owner review. Phase 7C.3 and public deployment remain on hold.

## 32. Phase 7C.2P recovery checkpoint

The owner accepted The Living Atlas as the creative foundation. All 24 individual 10/10 quality targets remain in force. Preserve the interactive 2D SVG map and equivalent text index. Future 3D is for cinematic spatial experiences across photography, typography, scrolling, storytelling, galleries and transitions.

The local recovery checkpoint covers the atlas, validated homepage choreography and both browser regression specs. Recovery files are in `.cache/phase7c2p-recovery/start/`. Phase 8A and later phases remain on hold.

## 33. Phase 8A cinematic spatial laboratory

Three isolated experiments explore a photographic camera, directional landscape cuts and a spatial editorial sequence. The approved Living Atlas design, interactive 2D map and production routes retain the recovery checkpoint implementation. [Architecture, launch instructions and browser evidence](docs/architecture/CINEMATIC_3D_ARCHITECTURE.md)

The experiments await creative approval. Phase 8B and Phase 7C.3 remain on hold.

## 34. Phase 8B cinematic experience lab

Beyond the Frame, Cinematic Passage, Discover India and The Living Narrative run in an isolated loopback lab. The production routes and motion are unchanged. Five Treasures has matched baseline and after photographs, screenshots and interaction recordings. The approved 2D Atlas map remains the geographical layer.

[Phase 8B review](docs/reviews/PHASE_8B_CINEMATIC_REVIEW.md) records creative findings, performance, local launch and browser evidence. The owner retains approval of all 24 individual targets. Phase 8C builds on this accepted foundation in the isolated lab.

## 35. Phase 8C cinematic choreography and navigation

The Cinematic Arrival, Continuous Narrative, Seamless Discovery and Cinematic Navigation System run in a separate loopback lab. Real document routes test shared photos, query preservation, native scroll restoration, history, interruption and modal focus. Smooth navigation is a core experience requirement. The production routes, Five Treasures motion and the Living Atlas 2D map remain protected.

[Phase 8C review](docs/reviews/PHASE_8C_CINEMATIC_NAVIGATION_REVIEW.md) contains launch commands, performance, render fallbacks and browser evidence. The owner reported that Antigravity recovered this work and approved its creative direction for Phase 8D.1. Full cross-route integration remains scheduled for Phase 7C.3.

## 36. Phase 8D.1 production homepage

The production homepage uses a perspective camera over the approved Pangong Tso photograph. Two Switzer title lines move independently over a shared scroll span. The monograph and featured dispatches use the same photographic approach at different scales. The homepage menu and chapter rail retain native links, history and focus. Five Treasures and the Living Atlas keep their approved implementations.

The official future award submission target is **Awwwards Honorable Mention**. Assess the experience against the applicable official criteria before submission. All five creative pillars and all 24 individual 10/10 quality targets remain in force. Chromium’s repeated-navigation control found retained nodes and listeners with motion enabled, including on Explore ↔ Ladakh without opening the homepage. Phase 8D.2 investigates this lifecycle finding. Phase 8D.1 still awaits its own creative review. [Phase 8D.1 review and evidence](docs/reviews/PHASE_8D_1_HOMEPAGE_REVIEW.md)

## 37. Phase 8D.2 production Explore

Explore keeps the ivory editorial arrival and direct search. The photographed discovery index brings each published landscape forward on an explicit selection. A decoded plate, title, description, credit and chapter link commit together. Existing search, sorting and facets keep shareable browser URLs. Explore entry to a destination can morph a matching photograph, while Back restores native history and scroll and returns focus to the originating control.

The shared scene teardown reverts GSAP while responsive images are attached and explicitly removes each breakpoint listener. Future production motion should retain those ownership rules. The Phase 8D.1 homepage and Five Treasures, the Living Atlas and its SVG map, and the destination resting layouts keep their approved designs. Phase 8D.2 is available for owner review before any Phase 8D.3 work. [Phase 8D.2 review and evidence](docs/reviews/PHASE_8D_2_EXPLORE_REVIEW.md)

## 38. Phase 8D.1 and 8D.2 recovery handoff

Both implementations are present and unstaged on `main` at `428b451d316a4d07c34f98cec949a94a4f50ec21`. That commit is the earlier recovery point. The current working changes, untracked implementation files and handoff documents are preserved in the verified [local recovery backup](.cache/phase8d-recovery/). The existing diagnostic log stays in place and is recorded by hash.

- **Performance.** Throttled mobile Explore-to-destination median latency regressed from **378 ms to 941 ms**. The final control measured 711–718 ms with the View Transition API disabled and 954–986 ms with it enabled. Snapshot preparation took 273–320 ms. Explore mobile LCP improved from 3.456 s to 2.392 s. The last completed validation recorded 39 passing Playwright tests, 49 generated pages, 22 matching protected screenshot pairs and stable detached-node and listener counts through the 30-trip controls. This handoff did not rerun that suite.
- **Anchor navigation (superseded by section 39).** Global smooth anchor navigation is implemented in `components/motion/smoothScroll.ts` and installed by `MotionProvider`. Desktop Lenis handles wheel scrolling. Homepage chapter links and sitewide hash links now scroll smoothly with fragment, focus and history behaviour verified in section 39, and Explore’s Browse results control performs a local scroll and focus handoff. The scoped Explore-to-destination photo transition is implemented. Browser Back and Forward retain native restoration without a reverse photo morph. Full sitewide transitions remain scheduled for Phase 7C.3.
- **Approval and limits.** Phase 8D.1 and Phase 8D.2 each await owner creative approval. Physical devices, trackpads, assistive technology, other browser engines and field performance remain unverified. Public deployment still requires Phase 6.5 security clearance. **Awwwards Honorable Mention** remains the official future submission objective. All 24 individual quality targets remain in force.

### Continuation checklist

1. Read the two phase reviews and verify the backup manifest and working-tree status before editing or staging.
2. Review the desktop and mobile recordings with the owner and record separate approval decisions for 8D.1 and 8D.2.
3. Investigate mobile destination activation and snapshot latency under the same throttled profile. Retain native focus, history and reduced-motion behavior.
4. Sitewide smooth anchor navigation is verified (section 39). Keep `playwright/phase8d2r-smooth-anchor.spec.ts` in the regression set when its routes change.
5. Keep Phase 8D.3 on hold until explicit owner approval.

## 39. Phase 8D.2R global smooth anchor navigation recovery (`2026-12-12`)

**Recovery.** `components/motion/smoothScroll.ts` is untracked, so an earlier agent's `git checkout` and `git show HEAD:` restore sequence wrote git's own fatal error text into the file (85 bytes) instead of restoring it. A divergent 487-line rewrite existed only transiently and never compiled. The authoritative Antigravity implementation - 379 lines, 13,008 bytes, SHA-256 `C74E3E839467DF794486D0883200948BAC7B8C8CC01CA6333EB033BB607280BD` - was recovered verbatim from the agent file-history snapshot `42cafa08b0c1a9ee@v1` (2026-12-12 11:24 local). Nothing was recreated or reimplemented. Machine-local copies of the recovered file and the corrupt stub are kept in `%TEMP%\dzonga-recovery\`; they are not committed.

**Contract.** `MotionProvider` installs the document-level click handlers once per mount and uninstalls them with the provider. Same-page hash links resolve to the target, write the fragment without a synchronous jump, and scroll through Lenis on fine pointers or an interruptible frame tween on touch. Cross-page hash links are recorded and resolved after the route commits. `resolveTargetScrollY` frames targets from CSS `scroll-margin-top` and, when a fixed or sticky `nav.nav` is actually on screen, from its measured bottom edge plus 16 px. Wheel, touch, pointer and navigation keys cancel an in-flight anchor scroll. Targets carrying `tabindex` receive focus with `preventScroll`; Living Atlas choices own their focus. Reduced motion, the session `?motion=off` override and `#main-content` arrival fall back to instant scrolling. Explore's Browse results control keeps using the shared `scrollToTarget`.

**Verification.** `npx tsc --noEmit` and ESLint on the motion files are clean. The new `playwright/phase8d2r-smooth-anchor.spec.ts` runs 8 tests against `http://localhost:3000` and all pass:

- Desktop chapter link samples more than four distinct scroll positions before settling with the target at the 24 px CSS scroll margin and the URL on `#explore`.
- Pointer input 140 ms into a long navigation freezes the page within 2 px and leaves the destination 3,906 px away, proving cancellation rather than completion.
- Keyboard activation of Five Treasures focuses `#treasures-heading`; Back restores the top in three frames or fewer and Forward re-frames the section.
- Reduced motion disables Lenis, sets `data-motion="off"` and lands in three frames or fewer.
- A cold `/#atlas-heading` load frames the section at 24 px.
- Pixel 7 touch samples more than four positions, settles at 24 px and cancels on `touchstart`.
- Living Atlas "Find a place" and the Five Treasures tabs keep their approved behaviour.
- Destination chapter anchors frame at 24 px, and the footer "Return to the atlas" crosses routes to `/#top` at scroll 0.

The full Playwright suite records 44 passing and 2 pre-existing failures in `phase8d2-explore.spec.ts`, which still expects three published results while Explore now lists all 36 draft-inclusive records. That count mismatch belongs to the Phase 8D.2 owner review, not to anchor navigation.

**Environment notes.** Next.js 16 development blocks client resources requested from `127.0.0.1`, so hydration never runs there; use `http://localhost:3000` for browser checks. Turbopack had cached the corrupt module graph, so `.next` was cleared before the successful run. The fixed/sticky header branch of `resolveTargetScrollY` is implemented but unexercised because every current route uses absolute or relative navigation. Physical devices, trackpads, assistive technology and non-Chromium engines remain unverified. Phase 8D.3 stays on hold.

## 40. Phase 8D.2R cinematic performance implementation (`2026-12-12`)

The owner required implementation beyond the earlier diagnostic-only report. Same-route fragments now use `history.pushState`, Lenis uses `lerp: 0.16` and `smoothWheel: true`, and the standalone altitude test has a test-only Next navigation shim so it can render `SiteHeader` without weakening production behavior. Explore tests detect the existing development draft catalogue versus production published-only visibility without changing publication rules. The Playwright config supports an isolated system Chrome executable through `DZONGA_CHROME_PATH`.

The production build, all content audits, TypeScript, targeted ESLint, `git diff --check` and all four npm regression suites pass. The complete browser suite was attempted against a locally started `127.0.0.1:3070` server using system Chrome, but this execution environment's browser contexts timed out on loopback and recorded 47 infrastructure failures before assertions. Hero smoothing, trusted-anchor behavior, navigation latency, recordings and before/after browser evidence therefore remain unverified. See [Phase 8D.2R final review](docs/reviews/PHASE_8D_2R_FINAL_REVIEW.md). Phase 8D.3 remains on hold and Awwwards Honorable Mention remains the official objective.

The 3070 process was subsequently confirmed listening but hung without HTTP responses on either localhost or 127.0.0.1. A fresh production preview on 3071 returned HTTP 200 on both addresses; a minimal Playwright smoke passed. The full 47-test suite then produced 42 passes and 5 non-connectivity failures: two image-decode waits and three existing Living Atlas timing/focus expectations. All anchor-navigation tests passed. Focused post-change profiles measured desktop Home→Explore 64 ms, desktop Explore→Ladakh 121 ms, mobile Home→Explore 674 ms and mobile Explore→Ladakh 237 ms. Mobile still showed one long task and 83–133 ms maximum frame gaps. Hero profiling remained near 60 FPS but retained 37–46 scroll-without-zoom samples and 113–524 ms reversal response samples. Owner-facing motion recordings remain outstanding; see [Phase 8D.2R final review](docs/reviews/PHASE_8D_2R_FINAL_REVIEW.md).

The specific homepage reverse-scroll freeze was corrected in `useCinematicHero`. Native wheel and scroll events now schedule a single per-frame `ScrollTrigger.update()` so `home-hero-depth` cannot retain its final offscreen transform while the hero re-enters the viewport. Trusted wheel validation on the fresh 3072 production build recorded continuous return scales from 1.058 at y=602 through 1.0525 at y=440, 1.0474 at y=397, 1.0285 at y=239, 1.0135 at y=113 and 1.0000 at the top, including repeated reversals. No global Lenis change was made. Raw evidence is `.cache/phase8d2r-diagnosis/reverse-hero-validation.json`; Phase 8D.3 remains on hold.

Owner video evidence then confirmed premature saturation across the hero-to-monograph boundary. The `home-hero-depth` end boundary was `bottom 46%`, so the transform reached 1.058 too early and held while the user returned from below. The boundary is now `bottom top` with `invalidateOnRefresh: true`, preserving the same linear scrub and zoom values while extending synchronization across the full hero exit/re-entry range. Trusted-wheel validation on fresh build 3073 recorded return scales 1.0499 at y=775, 1.0383 at y=595, 1.0268 at y=416, then continuous repeated reversals. Recording: `.cache/phase8d2r-diagnosis/recordings/page@ad688b4d968fb638b134ac2f55852f0a.webm`. No global Lenis change was made.

The A/B pipeline inspection found a split transform owner: global `.hero-image img` CSS applied scale and hover transition while GSAP scrubbed `.hero-depth-layer`. The final correction sets the editorial hero image transform and transition to none at every breakpoint and preserves the effective crop endpoints through the GSAP parent cue (`1.02→1.078` desktop, `1.02→1.048` handheld). Fresh build 3074 trusted-wheel evidence recorded continuous full re-entry scales 1.0704 at y=782, 1.0600 at y=620 and 1.0476 at y=428, plus repeated reversal samples. Pre/post recordings are in `.cache/phase8d2r-diagnosis/recordings/`; they were captured without a visible browser window. A headed retry could not complete after the 3074 preview stopped responding; owner validation remains required.

The remaining owner report is a near-top reverse-scroll scale snap. `useCinematicHero` now has a targeted `home-hero-depth` `onLeaveBack` callback that reasserts the authored start transform at the trigger boundary; no global Lenis or architecture change was made. `?heroDebug=1` exposes frame-level GSAP/ScrollTrigger, Lenis-adjacent DOM transform and style-mutation diagnostics. Browser validation against fresh preview 3076 was blocked by loopback timeouts in this environment, so the exact frame and owner acceptance remain outstanding.

## 42. Phase 8D.3 Living Atlas cinematic experience

The Living Atlas extension preserves the approved 2D SVG map, Places/Nature lenses, Switzer, original palette, licensed photography, anchors and accessibility. It adds scoped direction-aware transition state and sequential registration of the selected field record's locator, title, lens controls, story and actions after the existing plate cut. Active animations cancel on focus, history and replacement selections; reduced motion removes the new choreography. No terrain renderer, WebGL dependency, global Lenis change, homepage hero change, Five Treasures change or Explore redesign was introduced. Validation and owner creative approval remain pending. See [PHASE_8D_3_LIVING_ATLAS_REVIEW.md](docs/reviews/PHASE_8D_3_LIVING_ATLAS_REVIEW.md).

## Phase 8D.2C Explore creative elevation

Phase 8D.2C adds a loopback-only Explore lab with Beyond the Horizon, The Moving Archive and The Expedition. The verified recovery, launch instructions, browser recordings and creative recommendation are in [the Explore creative review](docs/reviews/PHASE_8D_2C_CREATIVE_REVIEW.md). Production integration requires explicit owner approval. The preceding hero correction and uncommitted States refinements are preserved.

The owner subsequently selected The Expedition and authorized production integration. Explore now renders the filtered catalogue as alternating, credited landscape chapters with reversible scroll-linked photographic depth and a static motion opt-out. Existing filter URLs and destination return-state handling are retained. The linked review contains the production preview instructions and technical evidence. Owner creative approval is pending.

## 43. Phase 8D.4 States cinematic experience

### Current handover status · Phase 8D.5 approved

Phase 8D.1R elevates the homepage from the verified `7d52c09` recovery point. The Pangong arrival, Nongriat monograph, dispatches and regional disclosure index form the revised opening journey. Five Treasures and the approved Explore, States, Living Atlas and destination routes retain their implementations. The [homepage review](docs/reviews/PHASE_8D_1_HOMEPAGE_REVIEW.md) records evidence and local launch instructions. Owner creative approval is pending.

Owner approval covers technical stabilization, Explore Expedition, Living Atlas, States, and the unified cinematic destinations. Antigravity's destination implementation uses the Kerala-inspired editorial layout, a shared arrival timeline and the existing photographic handoff. The Cherrapunji hero, interlude and attribution resolve through the registry and retained image-focus rules. The latest validation and recovery locations are in [the destination review](docs/reviews/PHASE_8D_5_DESTINATION_REVIEW.md). Earlier pending-approval entries below are historical.

Phase 8D.1R Homepage Creative Elevation is owner-approved (`feat: finalize cinematic homepage experience`): preserves the protected Five Treasures composition (`tabIndex={-1}` on `#treasures-heading` only; live-scroll capture diffs were compositor timing only), adds the full-bleed Pangong Tso opening, Nongriat essay plate, dispatches, and static 3/2/1 Regional Atlas directory (`20 px` desktop / `18 px` mobile forest-green uppercase headings). Repeated Pixel 7 throttled mobile LCP measured `2,296–2,488 ms` (median `2,312 ms`); `52/52` Playwright tests pass; backup at `.cache/phase8d1r-final-backup/`. Knowledge, modern design, storytelling, motion and immersion remain equal individual 10/10 targets. Pending work follows the owner roadmap through website-wide creative excellence, seamless global navigation, advanced destination storytelling, performance and accessibility, final creative validation, encyclopedia expansion, culture and cuisine, documentary films, SEO and discoverability, and Awwwards submission readiness. Public deployment still requires security clearance.

Phase 8D.4C replaces the rejected States experience with **A Continent of Cultures**. It uses a reversible three-plane photographic opening, a searchable reading room for 36 regions, and reusable photographed or text-led regional openings. The owner-approved Explore Expedition was checkpointed separately at `bbc9e4d` before implementation. States awaits owner creative approval. See the current [States review and local launch instructions](docs/reviews/PHASE_8D_4_STATES_REVIEW.md).

The owner subsequently approved States and its scoped checkpoint is `5216999`. Following owner rejection of the initial Phase 8D.5 per-destination opening, Phase 8D.5R unified Ladakh, Alleppey, and Cherrapunji around one Kerala-inspired destination template (`DestinationPage.tsx`, `destination.css`, `destination-template.css`) featuring a light Archival Cotton opening, 4 px forest-green top rule, 2-column Switzer display header, wide `2.05:1` / `1.42:1` hero plate, shared CSS `view-timeline` depth (`--dest-hero` / `--dest-interlude`), Explore `explore-passage` `<ViewTransition>` preservation, and a 3-column `.dest-continue` footer band. Recovery backup `.cache/phase8d5r-recovery-backup/` preserves all prior uncommitted state. Throttled mobile LCP improved from `2,620–2,720 ms` to `1,332–1,392 ms`; desktop Living Atlas Back restoration reached `0 px` delta across all cycles (`0 px` on 3 of 4 throttled mobile cycles, `140 px` on cycle 2 at `1,226 ms`); and all `51/51` Playwright checks pass (`playwright/phase8d5-destinations.spec.ts`). See [the destination review](docs/reviews/PHASE_8D_5_DESTINATION_REVIEW.md) for local startup, matched evidence, and remaining open checks. Owner creative approval is pending; Phase 8D.1R and later phases remain on hold.

Owner status on 2026-12-14: Homepage and Explore have no creative approval. The owner rejected the States refinement. Preserve the working changes and keep creative work paused during technical stabilization. The current evidence and recovery details are in [the Phase 8D.2R review](docs/reviews/PHASE_8D_2R_FINAL_REVIEW.md).

The 2026-12-14 stabilization build passed 48 browser tests including the nine responsive sweeps. The homepage camera now keeps a fixed perspective distance as depth approaches zero. Atlas record choices use native fragments to keep CSS selection and focus synchronized. The technical review records the recovery bundle, reproducible loopback runner, before/after evidence and outstanding physical-device and throttled performance checks.

The States index and state routes now use the existing 36-region data model with numbered regional orientation, bounded CSS view-timeline photographic depth and reusable record registration. No missing content or substitute photography was introduced. Empty/draft publication behavior is preserved. Five Treasures, Homepage, Explore, Living Atlas and global Lenis remain protected. Browser evidence and owner creative approval remain pending. See [PHASE_8D_4_STATES_REVIEW.md](docs/reviews/PHASE_8D_4_STATES_REVIEW.md).

Phase 8D.4R refinement adds a verified “Three field notes” opening using published Ladakh, Kerala and Meghalaya photography, plus previous/index/next regional navigation on every state page. This addresses the unfinished opening and page-ending compositions without fabricating regional content or altering protected experiences. TypeScript, targeted ESLint, audits and production build pass; browser screenshots and recordings remain blocked by the established loopback limitation and require owner-local review.

Phase 8D.5C-R also resolved the `Explore → Cherrapunji` shared-element cut: unlike Ladakh and Alleppey (`imgTransform: none`, `rect: 1282×625`), `DestinationPage.tsx` applied `destination-cover-right` (`scale(1.28)`) directly to the `<img />` inside `<ViewTransition>`, inflating the target rect to `{ x: -251, y: 457, w: 1640, h: 800 }` and causing a crop/overflow snap against `.dest-hero-frame`. Removing `destination-cover-right` preserves Cherrapunji's `88% 48%` focal point and aligns `imgTransform: none` / `1282×625` with Explore; recovery backup `.cache/phase8d5cr4-recovery-backup/` holds `63` files, `52/52` Playwright tests pass (`55.6 s`), and dedicated before/after Cherrapunji recordings are in `.cache/destination-8d5cr-cherrapunji-before/` and `.cache/destination-8d5cr-cherrapunji-after/`. Owner creative approval is pending.

## 40. Phase 8D.2R cinematic performance implementation (`2026-12-12`)

Owner feedback confirmed that technical pass results did not constitute creative approval: hero zoom, ordinary scrolling, anchor navigation, route transitions and Explore-to-destination responsiveness still require real-interaction review. The implementation remains scoped to performance mechanisms and preserves the approved DZÖNGA identity, Switzer, photography, Five Treasures, Living Atlas 2D map and editorial layouts.

Same-route fragment commits now use `history.pushState` instead of `location.hash`, avoiding the browser's synchronous native jump while preserving fragment URLs and Back entries. Lenis now uses `lerp: 0.16` and `smoothWheel: true` to shorten the default interpolation tail while retaining desktop-only ownership, native mobile touch scrolling, interruption and cleanup. The production build, image/fact/publication audits, TypeScript, targeted ESLint and `git diff --check` pass after these changes.

Fresh browser profiling, recordings, full Playwright validation and owner creative approval remain outstanding because no local production preview was running at the end of this turn. Do not claim the sub-500 ms mobile target, frame-pacing target or visual smoothness target until matched before/after browser evidence exists. Phase 8D.3 remains on hold; Awwwards Honorable Mention remains the official objective.

## 44. Phase 7C.3 + 7C.4 & `/credits` Header Fix (`2026-12-14`)

- **Recovery backup:** `.cache/phase7c34-recovery-backup/` (`repo.bundle` verified `okay` at `152883e`).
- **`/credits` header defect fixed:** Replaced `.destination-hero` in `app/credits/page.tsx` with dedicated `.credits-hero` / `.credits-hero-inner` rules in `app/globals.css` (`color: var(--sand)` eyebrow, `color: var(--ivory)` H1 on `--obsidian`, `padding-top: clamp(112px, 14vw, 152px)`), eliminating mobile wordmark overlap and dark-on-dark contrast failure. Confirmed on `http://localhost:3295/credits` at `1440×900` and `390×844` (`overflow: false`).
- **Phase 7C.3 Global Navigation verified:** All public routes (`/`, `/explore`, `/living-atlas`, `/states`, `/states/kerala`, `/destinations/ladakh`, `/destinations/alleppey`, `/destinations/cherrapunji`, `/credits`) return HTTP `200` with zero console/page errors and zero horizontal overflow on desktop and mobile; mobile menu `aria-expanded`/Escape, `#main-content` anchor scroll, Explore→Ladakh Back/Forward query restoration, `reducedMotion: reduce`, `/nonexistent-route-7c34` 404, and rapid navigation all verified cleanly.
- **Phase 7C.4 Destination Storytelling enriched:** Updated `data/destinations.ts` for published destinations (`ladakh`, `alleppey`, `cherrapunji`) within existing `Destination` fields (`whyVisit`, `editorial.thingsToDo`, `editorial.stayAndEat`, `editorial.travellerNotes`, `editorial.nearby`), tightened Kuttanad (`0.6 to 2.2 m`) and *Jingkieng Jri* (`10 to 30 years`) figures, and registered 12 new cited facts (`heritage`, `agriculture`, `culture`, `ecology`, `cuisine`) in `facts`, bringing `audit:facts` from `173` to `185` (`0` errors) while preserving all 109 cleared photographs and `3 published` status. Confirmed zero clipping (`clippedCount: 0`) and zero overflow across `1440px`, `768px`, and `390px`. See [PHASE_7C_3_4_NAVIGATION_AND_STORYTELLING_REVIEW.md](docs/reviews/PHASE_7C_3_4_NAVIGATION_AND_STORYTELLING_REVIEW.md).
- **Validation:** `tsc --noEmit` (0 errors), `npm run lint` (0 errors, 1 pre-existing warning), `npm test`, `audit:images` (109/109 cleared), `audit:facts` (185 facts, 0 errors), `audit:publish` (3 published, 0 errors), `credits:sync -- --dry-run` (unchanged 109), `npm run build` (`50/50` pages), `scripts/test-production-browser.ps1` (`52/52` passed), `git diff --check`. Remaining Phase 9 limitation: several newly registered storytelling facts rely on secondary sources (Wikipedia) alongside primary UN/FAO/UNESCO references and should be upgraded to primary official/academic sources in Phase 9.

## 45. Phase 7C.5 + 7C.6 technical validation (2026-12-14)

- **Recovery and scope.** The baseline is `522e834`. The verified recovery bundle and inherited-file snapshot are in `.cache/phase7c56-recovery-20261214-171508/`. The approved creative experiences and Five Treasures remain frozen. Awwwards Honorable Mention remains the external objective.
- **Reproducible local checks.** The build preflight documents authorized Switzer WOFF2 provisioning and keeps the binary out of Git. The diagnostic Hero Lab source is preserved in a private App Router folder outside the checkpoint. The existing favicon now serves the browser fallback URL. The scoped source export built 49/49 pages and passed all 53 Playwright tests across the nine established Chromium viewports. Audits confirm 185 facts, 109 cleared photos, three published destinations and 33 drafts.
- **Accessibility closure.** Five Treasures now exposes named selection groups, pressed-state buttons, a named preview region and independent archive links. The existing keyboard and plate choreography stays intact. Explore no longer overflows at 200% root text at 320 and 390 CSS px. Measured normal-text geometry matched baseline at 320, 390 and 1440 CSS px.
- **Measured limits.** Chrome, Firefox and Playwright WebKit passed the earlier route and history smoke checks, with a transient Firefox chunk load failure that did not recur in the targeted repeat. The 32-cycle desktop soak showed stable or falling DOM and listener counts and modest post-GC heap growth. Throttled median mobile LCP stayed under 2.5 s, with one homepage sample above target. Physical-device and manual screen-reader checks, extended memory soak and an independent clean dependency installation and build remain open.
- **Deployment hold.** Both npm audit scopes returned zero registry findings. Review the announced December 15 Next.js security release and its affected versions before public deployment. See the [technical validation report](docs/reviews/PHASE_7C_5_6_TECHNICAL_VALIDATION_REVIEW.md) for scoped checkpoint files, full evidence, reproducibility instructions and the manual test checklist.

## 46. Phase 9 + 10 Living Encyclopedia reference batch (2026-12-14)

- **Scope.** Kerala is the first integrated regional reference. Five chapters on the existing regional page add 17 claim-level records, and verified institutional references strengthen the existing Alleppey heritage and cuisine facts. The technical audit now counts 202 facts. The content phases retain Knowledge × Modern Design × Storytelling × Motion × Immersion and the Awwwards Honorable Mention objective.
- **Photography.** The reference reuses one cleared frame and adds three Commons photographs, bringing the library to 112 cleared records. The regional association supports cuisine and ritual photography without linking it to a destination. Responsive presentation is lazy below the fold and linked credits include each creator, licence and original source.
- **Recovery and next batch.** The launch baseline is `438381f`, with a verified working-state backup in `.cache/phase9-10-recovery-20261214-173821/`. Work remains uncommitted. Kerala still has research and photography gaps, and the other 35 encyclopedia entries are pending. The catalogue retains three published and 33 draft destinations. The exact next action and regional matrix are in the [progress log](docs/phases/PHASE_9_10_PROGRESS.md). See the [reference review](docs/reviews/PHASE_9_10_ENCYCLOPEDIA_REVIEW.md) for source decisions, licence evidence and validation. Phase 11 and public deployment remain on hold.

The Kerala reference adds verified 2011 district mother-tongue counts, Pattanam archaeology, Travancore social history and Wayanad hill agriculture to the earlier handloom, Periyar and coastal livelihoods work. Kerala has nine chapters and the site register at this boundary holds 212 facts and 117 cleared photographs. The full-resolution Kovalam original is recovered and archived. The owner approved Kerala after the [quality review](docs/reviews/PHASE_9_10_KERALA_QUALITY_REVIEW.md). Community-authored coverage, site-specific access verification, manual screen-reader and physical-device testing remain open.

### Kerala checkpoint and southern expansion (2026-12-15)

Kerala is secured on `main` at `41b7af1a1b256b7601bb663446b94c34ff01836d`. Its scoped checkpoint includes the typed claim model, approved editorial rendering, attribution and audit changes, regression coverage and eight new web copies. The reference presents nine photographs including one reused image. Inherited unrelated files remain in the working tree.

Tamil Nadu, Karnataka, Andhra Pradesh, Telangana and Puducherry use the reference rendering and attribution workflow. Each has introductory evidence across all 14 substantive categories. Together they add 33 chapters, 79 facts and 17 cleared photographs. The work remains uncommitted pending owner review. The site audits reach 291 facts and 134 cleared photographs. The three published destinations and 33 drafts retain their publication state. Loopback performance and targeted axe accessibility validation (`.cache/phase9-10-south-owner-review/metrics.json`, 36 runs, 10 screenshots, `0` targeted axe violations; mobile median LCP `960–1,008 ms` for the five expansion regions vs `1,700 ms` Kerala) and `59/59` Playwright tests pass. South India was subsequently approved and secured on `main` at `0536313426579fa17861dbda79875328b7452c64` (`feat: expand South India encyclopedia coverage`).

### Himalayan North expansion (2026-12-15)

`ladakh`, `jammu-and-kashmir`, `himachal-pradesh`, and `uttarakhand` now use the approved `StatePage` encyclopedia workflow across all 14 categories, adding **24 chapters**, **62 claim-level records**, and **16 cleared photographs** (EXIF-oriented web masters <= 2400px, originals archived in `_originals/phase9-10/`). Site totals reach **353** audited facts (`0` errors) and **150** cleared photographs (`115` CC BY-SA, `34` CC BY, `1` CC0); `ladakh`, `alleppey`, and `cherrapunji` remain published with 33 drafts isolated. Reconciled with homepage Regional Atlas `"Himalayan North"` (`app/page.tsx`): `punjab` and `chandigarh` remain pending in the northern plains/UT queue without modifying UI components.

Validation passes cleanly: `tsc --noEmit`, `eslint .`, `npm test`, `audit:images` (`150` cleared), `audit:facts` (`353` facts), `audit:publish` (`3` published), `credits:sync -- --dry-run`, `npm run build` (`49/49` pages), `git diff --check`, **`60/60` Playwright tests** (`.cache/phase9-10-north-final-e2e.log`), and `.cache/phase9-10-north-owner-review/metrics.json` (24 runs, 8 screenshots, `0` overflow, `0` pageErrors, `0` targeted axe violations; mobile median LCP `1,120–2,340 ms`; `jammu-and-kashmir` and `himachal-pradesh` mobile CLS measured `~0.192` and were resolved in the subsequent pass below).
- **South India photography enrichment (2026-12-15):** Added **29 cleared regional photographs** across `tamil-nadu` (`+5` -> `9`), `karnataka` (`+6` -> `9`), `andhra-pradesh` (`+6` -> `9`), `telangana` (`+7` -> `10`), and `puducherry` (`+5` -> `9`), matching Kerala (`9`), visually reviewed on `.cache/south-enrich-contact.jpg`, with originals archived in `_originals/phase9-10/`.
- **Himalayan North photography enrichment & Mobile CLS fix (2026-12-15):** Expanded Himalayan North regional photography to **9–10 photographs per entry** (`+21` newly cleared Wikimedia Commons images archived under `_originals/phase9-10/` and visually reviewed on `.cache/north-enrich-contact.jpg`; `ladakh` `4 -> 9`, `jammu-and-kashmir` `4 -> 10`, `himachal-pradesh` `4 -> 9`, `uttarakhand` `4 -> 9`; `3` weak candidates rejected before clearance). Resolved the `~0.192` throttled Pixel 7 mobile CLS on `/states/jammu-and-kashmir` and `/states/himachal-pradesh` caused by `.breadcrumb` wrapping on fallback sans prior to `Switzer-Variable.woff2` swap (`app/states.css` `flex-wrap: nowrap` + shrinking trailing ellipsis -> max mobile CLS dropped to **`0.000189`** across all runs; `0` overflow, `0` pageErrors, `0` targeted axe violations). Site totals reach **377 audited facts** (`0` errors) and **200 cleared photographs** (`155` CC BY-SA, `41` CC BY, `3` CC0, `1` Public Domain). `npx tsc --noEmit`, `eslint .`, `npm test`, `audit:images`, `audit:facts`, `audit:publish`, `credits:sync -- --dry-run`, `npm run build` (`49/49` pages), `git diff --check`, and **`60/60` Playwright tests** (`.cache/phase9-10-north-enrich-e2e.log`) pass. Uncommitted on `main` awaiting owner review. See the [progress log](docs/phases/PHASE_9_10_PROGRESS.md) and [encyclopedia review](docs/reviews/PHASE_9_10_ENCYCLOPEDIA_REVIEW.md#himalayan-north-owner-review) for evidence and remaining gaps. Public deployment remains blocked pending security clearance.

### Northern Plains recovery (2026-12-15)

The prior checkpoint is `2b72f1134eaef0665abdf188345b634a2a78327c` on `main`. Punjab, Chandigarh, Haryana, Delhi, Uttar Pradesh, Bihar and Rajasthan bring the encyclopedia to 17 entries. The batch adds 74 chapters, 122 sourced records and 67 cleared photographs, with at least nine per entry. Site totals are 499 facts and 267 cleared photographs. Publication stays at three destinations and 33 drafts.

Punjab’s mobile CLS of 0.129661 was reproduced against the pre-edit production build. The default widened Arial fallback wrapped the destination-coverage sentence before Switzer loaded, shifting the panel below it by 25.60 px. A single unscaled local Arial fallback retains Switzer’s vertical metrics and the approved loaded design. The regression checks geometry across a delayed font swap. See the [progress log](docs/phases/PHASE_9_10_PROGRESS.md) and [Northern Plains review](docs/reviews/PHASE_9_10_ENCYCLOPEDIA_REVIEW.md#northern-plains-owner-review) for counts, evidence and open checks. Keep the batch uncommitted until owner approval. Public deployment remains blocked pending security clearance.

The final production build generated 49/49 pages and passed all 62 Playwright tests. Matched throttled Chrome measurements across the seven regions put Punjab mobile CLS at 0.000121 and regional median mobile LCP at 956–1,096 ms. Chandigarh retains a small 0.016183 mobile shift. The evidence is under `.cache/phase9-10-plains-final-owner-review/`. The owner approved Northern Plains and authorized the scoped local checkpoint. Western and Central India is next.

### Western and Central India expansion (2026-12-15)

The owner-approved Northern Plains checkpoint is `5e8e2769fa9f16531ec6017baedc776e37bd2867` on `main`. The Western and Central batch adds Gujarat, Maharashtra, Goa, Madhya Pradesh, Chhattisgarh and Dadra and Nagar Haveli and Daman and Diu using the existing regional template and Atlas groups. The [progress log](docs/phases/PHASE_9_10_PROGRESS.md) and [batch review](docs/reviews/PHASE_9_10_ENCYCLOPEDIA_REVIEW.md#western-and-central-india-owner-review) track the six entries and their evidence. Keep the new batch uncommitted until owner approval and preserve destination isolation. Public deployment still requires security clearance.

The owner approved the Western and Central batch. Its 66 chapters add 90 claim-level records and 58 cleared regional photographs. The site holds 23 encyclopedia entries, 589 facts, 325 cleared images, three published destinations and 33 drafts. Production generated 49/49 pages and passed 63/63 Playwright tests. In 36 final lab samples, the six median mobile LCP measurements were 960–1,052 ms and the highest measured CLS was 0.000392. Evidence is in `.cache/phase9-10-west-central-owner-review/`. Eastern India is the approved continuation.

### Eastern India expansion (2026-12-15)

The Western and Central batch is secured on `main` at `09d4dc3634468f17726beb579b8c43e8e9ec0994`. Odisha, West Bengal and Jharkhand add 40 chapters, 49 sourced records and 35 cleared regional photographs through the existing State page structure and Atlas groups. The Eastern India batch (`Odisha`, `West Bengal`, `Jharkhand`) is owner-approved and secured on `main` at `a59eda1dc580ccd45180ca3d12e61c7451036f0a` (no duplicate checkpoint created). The batch added 40 chapters, 49 sourced records and 35 cleared photographs (bringing that checkpoint to 26 entries, 638 facts, 360 cleared images and 65/65 Playwright tests), with raw review evidence under `.cache/phase9-10-eastern-owner-review/`.

### Northeast India expansion (2026-12-15)

Continuing from `a59eda1dc580ccd45180ca3d12e61c7451036f0a` (with verified recovery bundle `.cache/dzonga-backup-a59eda1-pre-ne.bundle`), all eight Northeast states (`Arunachal Pradesh`, `Assam`, `Manipur`, `Meghalaya`, `Mizoram`, `Nagaland`, `Sikkim`, `Tripura`) are now integrated through the existing `StatePage` encyclopedia layout and Regional Atlas groups, covering all 14 substantive categories per state.

- **Content & Photography Totals:** Adds **98 chapters**, **125 sourced claim records** verified `2026-12-15` (citing India Code acts, 2011 Census C-16 tables, UNESCO WHC/Tentative lists, Ramsar RIS entries, IP India GI registrations, ASI, IGNCA, state ILP/MHA PAP portals and UK FCDO Manipur advisories), **81 newly cleared Wikimedia Commons photographs** (`54` CC BY-SA 4.0, `9` CC BY-SA 3.0, `8` CC BY 4.0, `2` CC BY 2.0, `8` CC0 1.0) archived under `_originals/phase9-10/<state>/` plus **2 reused published `cherrapunji` gallery photos** on `meghalaya` (`83` regional chapter plates; minimum `10` per state). Site totals now stand at **34 encyclopedia entries** (34 of 36 states/UTs), **763 registered facts**, **441 cleared photographs**, **3 published destinations** (`ladakh`, `alleppey`, `cherrapunji`) and **33 isolated drafts**.
- **`StatePage` Mobile LCP Fix & Prose Cleanup:** Updated `components/state/StatePage.tsx` hero image delivery to use handheld `q=45 <= 1080px` `<picture>` candidates (`sizes="(max-width: 767px) calc(100vw - 40px), 90vw"`) and media-scoped preloads matching `DestinationPage.tsx` (retaining `q=75` on desktop without layout/typography/motion changes), lowering Meghalaya’s throttled Pixel 7 mobile median LCP from `2,508 ms` to **`1,292 ms`**, and stripped literal markdown `*` / `**` tokens from Sikkim and Tripura prose.
- **Validation & Status:** `audit:images` (`441 cleared, 0 errors`), `audit:facts` (`763 facts, 0 errors`), `audit:publish` (`3 published, 0 errors`), `credits:sync -- --dry-run` (`441 unchanged`), `tsc --noEmit`, `eslint .` (`0` errors, 1 inherited warning in `HeroMotionLab.tsx`), `npm test` (4 suites), `npm run build` (`49/49` static pages), `git diff --check`, and **`66/66` Playwright tests** (`.cache/run-e2e-with-server.cjs`, confirming all 33 drafts return `404`, `0` overflow, decoded photos, citations and Credits coverage) all pass. Across 48 final Chrome samples (`.cache/phase9-10-northeast-owner-review/metrics.json`), desktop median LCP is `136–208 ms`, throttled mobile median LCP is **`976–1,292 ms`**, max CLS is `0.013622` (`0` overflow, `0` page errors, `0` targeted axe violations, `0` initial lazy photo requests). Northeast India was owner-approved and checkpointed on `main` at **`daf2028c4e7d466fa5b94056bbebde6fe9f9570e`** (`feat: expand Northeast India encyclopedia coverage`), with verified recovery bundle `.cache/dzonga-backup-pre-islands.bundle`.

### Island territories & nationwide encyclopedia completion (2026-12-16)

Continuing from `daf2028c4e7d466fa5b94056bbebde6fe9f9570e`, **Andaman and Nicobar Islands** and **Lakshadweep** are implemented using the frozen `StatePage` layout and Atlas groups, bringing integrated regional encyclopedia coverage to **all 36 of 36 Indian states and union territories** (`28` states + `8` UTs; every entry covering all 14 substantive categories and `>= 9` cleared regional photographs).

- **Content & Photography Totals:** Adds **24 chapters** (`12` Andaman & Nicobar, `12` Lakshadweep), **34 claim records** verified `2026-12-16` (citing India Code acts, 2011 Census `catalog/10192` & `/10210`, `andamannicobar.gov.in`, `southandaman.nic.in`, UNESCO Tentative Lists `5888`/`7023`/`5914` & Great Nicobar MAB, `indianfrro.gov.in`, UK FCDO, `lakshadweep.gov.in`, `lak.e-permit.utl.gov.in`, SPORTS Lakshadweep & `dgll.nic.in`), and **23 newly cleared Wikimedia Commons photographs** (`11` Andaman & Nicobar, `12` Lakshadweep; `14` CC BY-SA 4.0, `4` CC BY-SA 3.0, `3` CC BY 2.0, `1` CC BY 4.0, `1` Public Domain; all 6 existing draft-bound destination assets for `havelock-island` and `agatti-island` stayed isolated). Full originals are archived under `_originals/phase9-10/`.
- **Nationwide Verified Totals:** **36 regional entries**, **404 encyclopedia chapters**, **612 regional claim records** within **797 registered facts** (`0` errors), **358 distinct regional chapter photographs** within **464 cleared site images** (`16` CC0, `6` Public Domain, `73` CC BY, `369` CC BY-SA), **3 published destinations** (`ladakh`, `alleppey`, `cherrapunji`) and **33 draft destinations** (`100%` isolated with HTTP `404`).
- **Validation & Performance (Post-Edit):** `verify-nationwide-36.cjs`, `audit:images` (`464 cleared, 0 errors`), `audit:facts` (`797 facts, 0 errors`), `audit:publish` (`3 published`), `credits:sync -- --dry-run` (`464 unchanged`), `tsc --noEmit`, `eslint .` (`0` errors, 1 inherited warning in `HeroMotionLab.tsx`), `npm test` (4 suites), `npm run build` (`49/49` static pages), `git diff --check`, and **`69/69` Playwright tests** (including Island Territories, 36-region 14-category/9-photo assertions, 33 draft `404` checks, and `StatePage` handheld hero tests on `kerala`, `ladakh`, and `meghalaya`) all pass. Across 30 Chrome telemetry runs (`.cache/phase9-10-final-islands-review/metrics.json`), `andaman-and-nicobar-islands`, `lakshadweep`, `kerala`, `ladakh` and `meghalaya` measured **`928–1,120 ms`** throttled mobile median LCP, max CLS **`0.026638`** desktop / **`0.000392`** mobile, `0` overflow, `0` page errors and `0` targeted axe violations.
- **Status & Remaining Scope:** Owner-approved and checkpointed on `main` (`feat: complete nationwide regional encyclopedia coverage`), completing nationwide regional encyclopedia coverage across all **36/36** states and union territories (`28` states and `8` union territories, `404` chapters, `14/14` substantive categories per region, `>= 9` cleared photographs per region). See the [progress log](docs/phases/PHASE_9_10_PROGRESS.md) and [consolidated 36-region review](docs/reviews/PHASE_9_10_ENCYCLOPEDIA_REVIEW.md#island-territories-and-nationwide-review). Completed regional coverage is distinct from pending destination-level editorial enrichment and publication readiness across the **33** draft destinations, which remain open before Phase 9 + 10 as a whole can be considered complete; do not start Phase 11 documentary integration, storage cleanup, or public deployment without security clearance.

## Cinematic Experience Elevation

The approved visual identity remains the basis of this phase. The current work covers a verified Antigravity handover, nationwide photographic regional arrivals, the homepage shoreline introduction and a destination lightbox opening cut. The 36 encyclopedias, five upgraded destination drafts, three published destinations and protected Five Treasures are preserved. The explicit regional hero registry governs reuse without promoting draft-linked assets. See [progress](docs/phases/PHASE_CINEMATIC_EXPERIENCE_PROGRESS.md), [review](docs/reviews/PHASE_CINEMATIC_EXPERIENCE_REVIEW.md) and [regional hero coverage](docs/reviews/PHASE_REGIONAL_HERO_COVERAGE.md) for evidence and continuation status. An actual Awwwards Honorable Mention remains the external objective. The final checkpoint and public deployment await approval and security clearance.

### Cinematic Experience Elevation · Pass 2

The shared React chapter cut adds photographic continuity between matching plates and a directional title cue on other editorial links. Browser history stays native, and the established Explore passage remains intact. The original homepage line cues the shoreline arrival. Regional and destination interludes share CSS perspective choreography, and the gallery now keeps the current image and credit until the next file decodes. Credits renders the catalog photographs on the server and prioritizes its leading plate. No content or publication change accompanied this pass. See the cinematic progress and review documents for validation status and the separate mobile profiles.

*(Update `2026-12-18`: Restored the exact Pass 2 homepage hero baseline across all 9 viewports (`DIFF_COUNT: 0`), studied live `https://format.obys.agency/` via Chrome DevTools (`browser` subagent), and replaced the rejected dark/ivory passe-partout wipes with an original **5-Axis Daylight Horizon Prism & Kinetic `D Z Ö N G A` Dock** opening (`HomeClient.tsx`, `app/editorial-home.css`, `useMotionEffects.ts`, `phase8d1-homepage.spec.ts`) — **`78/78` Playwright tests passing**, `2296–2416 ms` throttled Pixel 7 LCP, `0.000176` CLS, awaiting owner visual approval; evidence in `.cache/intro-reset/` and [cinematic review](docs/reviews/PHASE_CINEMATIC_EXPERIENCE_REVIEW.md).)*

### Owner-approved introduction recovery

On December 18 the current photographic-panel introduction received creative approval. The inherited 79-test result was recovered. The pre-paint hold now releases for keyboard or scroll input before hydration, and the resting homepage remains accessible when the guard is blocked or startup times out. The theatrical sequence and settled hero geometry are preserved. Both production distributions are rebuilt locally. The progress and cinematic review documents link the validation and recordings. No checkpoint was created.

### Current handover

The owner reviewed and approved the stabilized photographic-panel introduction. Preserve its design, composition, typography, timing, transitions and pre-paint, interruption and fallback safeguards. The approved baseline is 82/82 Playwright tests, 49/49 routes in both production distributions, zero settled hero geometry differences at nine viewports, 1.82–1.86 s throttled mobile resting-hero LCP and zero measured CLS. Physical-device and manual screen-reader validation remain outstanding.

The next implementation task is website-wide creative immersion elevation. Consider FORMAT by Obys and Vita Travel as references for evaluating sequencing, continuity and interaction, while retaining DZÖNGA’s identity. Preserve approved static designs, the signature introduction, Five Treasures and the Living Atlas 2D map design. Use the [cinematic progress handover](docs/phases/PHASE_CINEMATIC_EXPERIENCE_PROGRESS.md#next-implementation) as the starting point. [Phase 12A–12P](docs/roadmap/PHASE_12_ECOSYSTEM_EXPANSION_ROADMAP.md) documents later ecosystem work and the subsequent launch roadmap. Accessibility and security remain active requirements throughout.

### Connected journey creative review

The owner rejected the first pilot for insufficient visible change. The revised pilot follows the homepage dispatches to Explore, the Ladakh destination and its regional monograph. It tests a shared photographic treatment through spatial plate changes, stepped route cuts and reversible scroll-led framing. Review remains limited to this journey. Preserve the approved opening, settled layouts, typography, palette, Five Treasures, Living Atlas 2D map and publication boundaries. Consult the [revised journey evidence](docs/reviews/PHASE_CINEMATIC_EXPERIENCE_REVIEW.md#revised-connected-journey) before extending the treatment. Public deployment remains pending security clearance.

The Explore Destination previews section for Ladakh, Alleppey and Cherrapunji is also protected. Preserve the owner-approved Expedition switch from checkpoint `bbc9e4d`, including its directional photograph cut, caption animation, timing, easing, layout, active indicator and Read chapter control. The newer strip animation was removed. This protection applies to switching previews within Explore. The existing cross-route chapter arrival remains in place.

The owner has approved the revised connected creative journey with the Expedition selector restored. Use it as the reference for the sitewide rollout. The signature introduction, Five Treasures, the original 460 ms photo and 340 ms caption selector, the 2D Living Atlas map, and the approved resting visual system remain protected. The next checkpoint requires owner review of the rollout. The ecosystem roadmap, draft publication and security clearance are separate milestones.

The [website-wide rollout review](docs/reviews/PHASE_CINEMATIC_EXPERIENCE_REVIEW.md#website-wide-creative-rollout) documents the shared route, interlude and gallery motion used by the published templates. The local review preview is `http://127.0.0.1:3196/`. Both builds generated the same 49 routes and all 88 Chromium regression cases passed, including coverage of all 36 monographs and isolation of all 33 drafts.

### Cinematic stabilization review

The owner approved all nine CIN-010 homepage return checks on port 3203 and locked the design, choreography and interaction. The closure preview uses port 3204. The [closure report](docs/reviews/PHASE_CINEMATIC_BUG_INVESTIGATION.md#final-cinematic-closure) records the retained Living Atlas stylesheet correction, script-disabled fallbacks and checkpoint scope. The owner confirmed that the push of `2f7b682` was intentional. Its failed Vercel status and pending security clearance remain public release blockers. Physical-device and manual accessibility review remain open. Repository organization awaits separate approval.

The closure build passed 112/112 browser tests and generated 49/49 routes in both production distributions. All 54 route and viewport comparisons matched direct-load homepage geometry, and all 33 destination drafts stayed isolated. The scoped local checkpoint is ready for owner approval on `main` at `2f7b682`. [Final regression](.cache/cinematic-closure/final-full.log)

## Repository organization

The [documentation index](docs/README.md) is the entry point for architecture, research, phase history and reviews. See the [repository organization review](docs/reviews/REPOSITORY_ORGANIZATION_REVIEW.md) for the move inventory and validation. The Editorial Film Choreography Audit remains paused until the organization checkpoint is approved and created.

## Editorial film and spatial refinement closure

The owner approved all eight creative review areas, including the connected editorial journey and the second website-wide spacing pass. The approved baseline now includes the Home → Explore → Ladakh destination → Ladakh monograph journey, Explore headline alignment, forward and reverse choreography refinements and the measured desktop section spacing corrections. Keep the signature introduction, Five Treasures, Explore preview switching, Living Atlas 2D map and homepage return behavior locked.

The [editorial film roadmap](docs/phases/PHASE_EDITORIAL_CHOREOGRAPHY_ROADMAP.md), [implementation review](docs/reviews/PHASE_EDITORIAL_FILM_IMPLEMENTATION_REVIEW.md) and [final spatial review](docs/reviews/FINAL_WHITESPACE_REFINEMENT.md) record the scope and evidence. Switzer provisioning remains at 43f4fcb and Next.js 16.5.3 at b0c6ff2. Physical-device performance, manual screen-reader review, Vercel prebuilt artifact verification and font provider-access licensing confirmation remain open.

Final closure validation passed 112/112 browser regressions, 24/24 repeated introduction checks and 49/49 routes in each production distribution. The active intro regression controls startup time in Playwright. Production timing and fallback behavior remain unchanged.

## Destination encyclopedia publication baseline

South Mainland Batch 1 is locally published for owner review. Hampi, Madurai, Araku Valley, Hyderabad and Puducherry join the three reference destinations for eight published and 28 draft entries. The catalogue retains 820 registered facts and 474 cleared photographs. The [publication review](docs/reviews/PHASE_9_10_DESTINATION_READINESS.md#batch-1-local-publication) records source verification and integration details. Keep the three approved Explore previews and the shared cinematic template. Checkpoint approval precedes any Batch 2 work.

## Destination Batch 2 review

Batch 1 publication is checkpointed at `366b96e03289a07b41cd6e514f037884cfb61d6f`. Batch 2 adds five refined private review chapters (`srinagar`, `spiti-valley`, `rishikesh`, `amritsar`, `rock-garden`) while preserving `8` published routes and `28` draft destinations (`54/54` production routes in both builds, **`113/113`** passing production Playwright tests, `0` targeted `axe-core` violations on `desktop1440`/`mobile390`, and `1,172–1,224 ms` Pixel 7 dev median LCP with max `0.000205` CLS measured separately from production). Refinement replaced Amritsar's legacy `MakeMyTrip` citation with `https://amritsar.nic.in/weather-conditions/`, retained its daylight hero (`'50% 42%'`), replaced Rishikesh's ashram signboard plate (`68492843`) with `68492849`, and replaced Rock Garden's overcast hero (`50686064`) with Nek Chand's ceramic-mosaic bridge (`87674220`, `'50% 42%'`). The working inventory has `842` facts and `484` cleared photographs. The [destination readiness matrix](docs/reviews/PHASE_9_10_DESTINATION_READINESS.md#batch-2-private-review) records the review and time-sensitive access limitations. Batch 2 publication and checkpointing require owner approval.

## Destination Batch 2 local publication

Owner-approved Batch 2 destinations (`srinagar`, `spiti-valley`, `rishikesh`, `amritsar`, `rock-garden`) are now published locally via `status: 'published'` in `data/destinations.ts` and integrated into `/living-atlas` (`13` sites / `26` lens targets, `padStart(2, '0')` index fix in `app/living-atlas/page.tsx`, northern label offsets & no-JS `:target` rules in `app/living-atlas/atlas.css`). Current catalogue totals: **`13` published destinations**, **`23` unpublished drafts**, **`842` registered facts**, **`484` cleared photographs**, **`59/59` static production routes** in both distributions (`.next` and `.cache/phase7-local`), **`53` sitemap URLs**, and **`113/113`** passing production Playwright tests (`5.0m`). Dedicated production checks confirmed `13` HTTP `200` / `23` HTTP `404`, `5/5` Explore shared-element transitions & Back focus restoration, `45/45` viewport checks (`1920..320`), `10/10` galleries, `10/10` targeted `axe-core` scans (`0` violations), and Pixel 7 throttled production median LCP of **`1,080–1,188 ms`** (max CLS **`0.000113`**). See [Batch 2 local publication](docs/reviews/PHASE_9_10_DESTINATION_READINESS.md#batch-2-local-publication). **Published locally — awaiting owner approval before checkpointing or starting Batch 3.**

## Destination Batch 3 local publication

Batch 2 is checkpointed at `eb79cf7`. Under autonomous nationwide completion authorization, Batch 3 (`old-delhi`, `kurukshetra`, `varanasi`, `jaipur`, `bodh-gaya`) is published locally with institutional HTTPS citations (`0` secondary sources), `+10` cleared Commons plates (`1` hero + `4` gallery each), and clean hover/focus/active-only Living Atlas markers (`18` sites / `36` lens targets, `bad: []` at `1440`/`390`). Totals: **`18` published**, **`18` drafts**, **`866` facts**, **`494` cleared photos**, **`64/64` static routes** in both builds, Pixel 7 medians **`1,072–1,300 ms`** (`max CLS 0.000260`). Proceeding to Batch 4 after checkpointing Batch 3.

## Destination Batch 4 local publication

Batch 3 is checkpointed at `949c342`. Batch 4 (`kutch`, `ajanta-ellora`, `old-goa`, `diu`, `khajuraho`, `chitrakote-falls`) is published locally with institutional HTTPS citations (`0` secondary sources), `+12` cleared Commons plates (`1` hero + `4` gallery each), and `/living-atlas` markers (`24` sites / `48` lens targets, `bad: []`). Totals: **`24` published**, **`12` drafts**, **`891` facts**, **`506` cleared photos**, **`70/70` static routes** in both builds, Pixel 7 medians **`1,108–2,132 ms`** (`max CLS 0.000485`). Proceeding to Batch 5 after checkpointing Batch 4.

## Destination Batch 5 local publication

Batch 4 is checkpointed at `0af4715`. Batch 5 (`konark`, `darjeeling`, `netarhat`, `havelock-island`, `agatti-island`) is published locally with institutional HTTPS citations (`0` secondary sources), `+10` cleared Commons plates (`1` hero + `4` gallery each), and `/living-atlas` markers (`29` sites / `58` lens targets, `bad: []`). Totals: **`29` published**, **`7` drafts**, **`911` facts**, **`516` cleared photos**, **`75/75` static routes** in both builds, Pixel 7 medians **`1,260–1,556 ms`** (`max CLS 0.000434`), `111/113` Playwright + `2/2` retest passed. Proceeding to final Batch 6 (`36/36`) after checkpointing Batch 5.

## Destination Batch 6 & Phase 9 + 10 final nationwide closure

Batch 5 is checkpointed at `4eb4b5e` and Batch 6 (`tawang`, `kaziranga`, `gangtok`, `loktak-lake`, `aizawl`, `kohima`, `agartala`) at `c9bf81a`. Final closure upgraded all weak commercial blogs on `ladakh`, `alleppey`, and `cherrapunji` (`478` destination source refs: **`0` blogs**, `11` corroborated Wikipedia refs, `1` dated regional press report), generated consolidated 36-destination desktop & mobile contact sheets (`.cache/phase9-10-final-closure/`), verified Living Atlas `72/72` pin usability (`1440` & `390`, keyboard focus/label/lens switching), and reconciled [PHASE_9_10_ENCYCLOPEDIA_REVIEW.md](docs/reviews/PHASE_9_10_ENCYCLOPEDIA_REVIEW.md). Final local baseline: **`36/36` published destinations**, **`0` drafts**, **`36/36` regional monographs (`404` chapters)**, **`936` verified facts** (`612` regional + `324` destination, `0` errors), **`530` cleared photographs** (`cc0=18, public-domain=6, cc-by=88, cc-by-sa=418`, `0` warnings), **`82/82` static production routes** in both `.next` and `.cache/phase7-local`, **`76` sitemap URLs**, `/living-atlas` **`36` sites / `72` targets** (`gangtok`/`darjeeling` `3px` micro-offset), **`113/113` Playwright passed (`5.5m`)**, Pixel 7 medians **`1,236–1,420 ms`** (`max CLS 0.000401`). All commits stay strictly local on `main` (no push or deploy). Pre-launch limitations (physical-device/manual AT checks, live advisory/permit/schedule rechecks, inherited `HeroMotionLab.tsx` warning, Vercel/security clearance, and Phase 11 documentary research) remain separate and open.

## Phase 11 — India in Motion

Phase 11 starts from the completed Phase 9+10 checkpoint `251e882` on `main`. The [documentary roadmap](docs/phases/PHASE_11_DOCUMENTARY_ROADMAP.md) defines the independent architecture, player, research, integration, archive and closure checkpoints. The [phase log](docs/phases/PHASE_11_PROGRESS.md) tracks evidence and coverage. Use the [rights policy](docs/operations/DOCUMENTARY_RIGHTS_POLICY.md) before adding any film to the registry. The approved cinematic and spatial experience remains the foundation, and public deployment remains held.

## Phase 10.5 repository architecture

Source organization now follows the [repository map](docs/architecture/REPOSITORY_STRUCTURE.md). The [restructuring review](docs/reviews/PHASE_10_5_ARCHITECTURE_REVIEW.md) records exact movements, preservation checks and the scoped local cleanup. Destination ordering and data are preserved through the compatibility entry point. Phase 11A remains intact. Phase 11B awaits owner approval after structure review.

Both production distributions generated 82/82 routes, and all 113 Playwright tests passed on the final production preview. The normalized catalogue and route inventories matched the baseline, with 36 published destinations, 36 regional monographs, 936 facts and 530 cleared photographs. The owner-approved lab archival and generated-file cleanup are recorded in the restructuring review.

## Phase 11B screening checkpoint

The reusable film chapter and deferred screening dialog are available on the opt-in local fixture. The owner manually confirmed live playback on normal YouTube, Google's official embedded player and the DZÖNGA documentary player. Automated mocks separately passed lifecycle checks. The prior isolated Chrome live stall is suspected to be environment-specific, with its precise cause unconfirmed.

The Phase 11C handover confirms final owner approval for the player design, opening and closing animation, and desktop and mobile layouts. The owner also confirmed live captions and immediate audio stop on closing. Candidate-specific verification remains required. See the [11B player review](docs/reviews/PHASE_11B_PLAYER_REVIEW.md) for the manual and automated evidence.

## Phase 11C nationwide documentary research

The [candidate inventory](docs/research/PHASE_11C_DOCUMENTARY_INVENTORY.md) and [coverage matrix](docs/research/PHASE_11C_DOCUMENTARY_COVERAGE.md) record research across all 36 regions and 36 destinations. The [research review](docs/reviews/PHASE_11C_DOCUMENTARY_RESEARCH_REVIEW.md) records deferred releases and verification priorities. The film registry remains empty and Phase 11D awaits owner approval.

Phase 11C.1 classified all 32 deferred candidates and prepared a [five-film owner viewing queue](docs/reviews/PHASE_11C_1_OWNER_VERIFICATION.md). The first checks are Choora and The Sewn Boats of Kerala. Public provider metadata confirms the exact upload durations and embed flags. Owner viewing and release-specific acceptance remain pending. The approved player is unchanged.

Phase 11C.2 records full owner viewing and editorial clearance for Choora and The Sewn Boats of Kerala. Their audited records are drafts, with zero published films. The opt-in review route uses the approved player for candidate-specific embed and caption verification. The [clearance review](docs/reviews/PHASE_11C_2_FIRST_DOCUMENTARY_CLEARANCE.md) records both source and provider evidence and the review links. Phase 11D awaits owner approval.

### Phase 11D.1 documentary pilot

Following the owner's eight manual candidate-specific embed checks, two films are published locally in three placements. Choora appears in the Lakshadweep tuna fishery chapter and Agatti's field encounters. The Sewn Boats of Kerala appears only in Kerala's coastal livelihoods chapter. The [pilot review](docs/reviews/PHASE_11D_1_DOCUMENTARY_PILOT_REVIEW.md) documents the surrounding photographic aperture, evidence and test results. The approved screening dialog, player lifecycle and protected site experiences remain in place. Nationwide film coverage and integration are still open.

### Phase 11D.2 regional documentary expansion

Following owner approval, four official-upload documentaries (`mon-shugu-habitats-trust` on Arunachal Pradesh `#ap-monpa-paper`, `sankirtana-unesco` on Manipur `#mn-performance-and-textiles`, `buddhist-chanting-ladakh` on Ladakh `#monasteries-palaces-and-festivals`, and `sohrai-murals-ichcap` on Jharkhand `#jharkhand-sohrai-khovar`) are published locally (`31cec4e`: **`6` published, `0` drafts**; **`7` public placements: `6` regions + `1` destination**). `StatePage.tsx` now passes chapter `categoryLabel`, and `film-chapter.css` sets ivory/obsidian hover contrast inside `.regional-band-obsidian`. Validation passed (`125 passed, 4 skipped` default Playwright; `4 passed, 1 skipped` opt-in mock review; `12 passed, 4 skipped` post-CSS-fix targeted run). See [Phase 11D.2 review](docs/reviews/PHASE_11D_2_EXPANSION_SHORTLIST_REVIEW.md).

### Phase 11D.3 + 11D.4 nationwide documentary expansion (consolidated review)

All **30 unpublished documentary drafts** (`11` Phase 11D.3 + `19` Phase 11D.4) are staged in `data/films.ts` (`36` total records: **`6` published**, **`30` drafts**; `status: 'draft'`, `availability: 'unverified'`, `captions.status: 'unknown'`). Exact-cut attribution for **Hampi – Valley of the Kings** (`cWhzd6YvpBQ`) is resolved via `substantialfilms.co.uk` and Indiecinema (Ramsay S. James & Tom Sands, 2012). Original 36 Phase 11C leads accounting: **`4` published, `5` staged drafts, `23` deferred, `4` rejected** (`+27` institutional additions across 11D.2–11D.4: `2` published, `25` drafts). If all 30 drafts clear owner screening, coverage reaches **`35 / 36` regions** (only **Haryana** remains honestly open) and **`13 / 36` destinations**. Per owner note (`2026-12-23`), live YouTube playback diagnostics were skipped and no unverified film was published. The `film-chapter.css` Git status flag was confirmed to be an empty-diff stat-cache mismatch (`73` identical `LF` lines). Validation passed: `tsc` `0`, `eslint` `0` errors, `audit:films` `36/6`, `npm test` `5/5`, `credits:sync` `530` unchanged, `audit:images` `530`, `audit:facts` `936`, `audit:publish` `36`, dual `82/82` + `ƒ /film-player-review` builds, full default Playwright **`125 passed, 4 skipped (4.9m)`**, and 36-record opt-in mock review Playwright **`4 passed, 1 skipped (44.3s)`**. See [Phase 11D.3 + 11D.4 consolidated owner verification](docs/reviews/PHASE_11D_CONSOLIDATED_OWNER_VERIFICATION.md). **Ready for Phase 11E after owner screening — no Phase 11D.5 expansion batch recommended.**

### Phase 11E — India in Motion & Phase 11F final validation (`2026-12-23`)

- **Public archive (`/films`):** Built `app/films/page.tsx`, `lib/films-view.ts`, `FilmsArchiveMotion.tsx`, `FilmsIndexClient.tsx`, `films-archive.css`, and `HomeFilmsBand.tsx` using DZÖNGA’s approved Switzer + Unbounded + Living Monograph palette (obsidian triptych opening with visible credits, deterministic featured `choora-ncf`, non-duplicate *Art & craftsmanship* / *Culture & communities* collections, URL-synced search/category/region ledger with full no-JS fallback, `6` verified `VideoObject` JSON-LD items, `/films` in `sitemap.xml` → **`77` URLs**). Integrated `Films` into `SiteHeader.tsx`, `SiteFooter.tsx`, `FilmChapter.tsx` (`/films?region=<slug>`), and a restrained band below Regional Atlas on `/` without altering protected sections.
- **Maintenance & health:** Added `scripts/audits/check-films-health.ts` (`npm run films:check`: live `6/6` `source=200 oembed=200` on `2026-12-23`) and [DOCUMENTARY_MAINTENANCE.md](docs/operations/DOCUMENTARY_MAINTENANCE.md).
- **Exact catalogue counts:** `36` registry records (**`6` published** / `7` public placements across `6` regions + `1` destination; **`30` unpublished drafts** covering `35/36` regions and `13/36` destinations if cleared; only **Haryana** remains honestly open). Providers: `youtube=36` (`provider-embed=36`); captions: `verified=5`, `absent=1`, `unknown=30`; total placements across registry: `49`.
- **Validation & performance:** `audit:images` `530` (`0` errors, `0` warnings), `audit:facts` `936` (`0` errors), `audit:publish` `36` (`0` errors), `audit:films` `36/6` (`0` errors), `npm audit --omit=dev --audit-level=moderate` **`0` vulnerabilities**, dual production builds **`83/83` static routes + dynamic `ƒ /film-player-review`**, Pixel 7 mobile LCP **`1,876 ms`** on `/films` (`CLS 0.000637`, `0` provider requests before Play; resolved `/films` mobile `0.14055` CLS and `360`/`320` 12-column grid gap overflow), `axe-core` WCAG A/AA **`0` violations** (`4/4` scans), full default Playwright **`131 passed, 4 skipped (5.5m)`**, and 36-record opt-in mock review Playwright **`4 passed, 1 skipped (45.4s)`**.
- **Pending closure boundary:** See [Phase 11E review](docs/reviews/PHASE_11E_INDIA_IN_MOTION_REVIEW.md) and [Phase 11F final validation](docs/reviews/PHASE_11F_FINAL_DOCUMENTARY_VALIDATION.md). Engineering and validation are complete locally, while mandatory owner live viewing and publication approval for the **30 unpublished drafts** remain pending (held by the external YouTube playback issue). No Phase 11D.5, Phase 12, push, or deployment started.

### Phase 11 contemporary documentary refresh

The owner approved the unified India in Motion catalogue and its existing design. Contemporary, Gen Z–friendly filmmaking is the preferred editorial direction, with exceptional archival work retained where it preserves distinctive knowledge. The [research matrix](docs/research/PHASE_11_CONTEMPORARY_FILM_REFRESH.md) evaluates all 36 inherited films and 36 region/guide pairs. The [single owner packet](docs/reviews/PHASE_11_CONTEMPORARY_OWNER_REVIEW.md) stages three private exact releases. The count is now 39 registry records, six published and 33 private. Seven placements across six regions and one destination remain public. Choora remains featured. Into the Depths is the first tentative challenger. Require full title-specific verification and owner selection before promotion. Phase 12 and public deployment remain on hold.

The contemporary shortlist now contains **15 candidates**. The [consolidated owner packet](docs/reviews/PHASE_11_CONTEMPORARY_OWNER_REVIEW.md) contains the three existing private previews and 12 additional official-source screenings. Its priority group covers mountains, food, street culture, marine ecology, youth and local livelihoods. The [research expansion](docs/research/PHASE_11_CONTEMPORARY_FILM_REFRESH.md#independent-film-expansion) records official release findings and the reserve decisions. Documentary registry and public counts stay at 39 records, six published and 33 drafts, with seven public placements. No change to the archive, player or technical architecture. The next decision is owner selection before additional player integration or publication.

## Contemporary integration checkpoint

The owner creatively approved all six priority films. Five new private records join the existing Into the Depths draft. The registry contains 44 records, six published films and 38 drafts. Public coverage remains seven placements across six regions and one destination. Choora remains featured. The [integration review](docs/reviews/PHASE_11_CONTEMPORARY_INTEGRATION_REVIEW.md) lists private links and the required title-specific clearance checks.

### Phase 11 selective cinematic curation

Use Kanishk Gupta’s place-led travel films as the primary creative reference. The [cinematic selection matrix](docs/research/PHASE_11_CINEMATIC_FILM_SELECTION.md) classifies all 44 records and sets the current 12-film private publication-review shortlist. Deferred and superseded drafts remain as research records. The six earlier releases and Choora’s featured position continue until relevant successors clear.

### Phase 11 final cinematic catalogue transformation

The [final transformation review](docs/reviews/PHASE_11_CINEMATIC_CATALOGUE_TRANSFORMATION.md) supersedes earlier retention and feature decisions. All 44 documentary records remain in the private registry. Zero are public and no title is featured. The unified archive remains available with an empty-state explanation. The build audit and public selector require documented full-release cinematic review before publication. Prior approvals and rights evidence remain historical records. Screen the 12 active candidates and require exact-release creative and publication clearance before promotion.

The owner confirmed live video and audio for the Changthang film in their DZÖNGA screening player and normal YouTube playback in their browser. The [final owner screening packet](docs/reviews/PHASE_11_FINAL_OWNER_SCREENING.md) consolidates the 12 exact releases and outstanding checks. Creative direction and the six prior creative selections are approved. Full viewing and film-level clearance remain prerequisites to public placement.

### Phase 11G clean catalogue reset

The active India in Motion registry starts from zero. The [Phase 11G reset report](docs/reviews/PHASE_11G_CATALOGUE_RESET.md) identifies the historical snapshot, retired IDs and screening evidence. The unified archive and opt-in screening player remain available. Future records need a travel-first editorial assessment before re-entry. The old documentary queue is historical and carries no automatic approval for the new catalogue.

### Phase 11G.2 cinematic travel film discovery (`2026-12-23`)

Completed one nationwide cinematic travel-film curation pass from baseline `194f2b0da2d545b424c1cd3387bc594814d1ec3c` using **Kanishk Gupta** (primary benchmark), **Ronnie & Barty** (secondary benchmark), and independent filmmakers (2022–2026). Verified `61` official YouTube uploads and registered **`35` private drafts** in `data/films.ts` (**`0` published**, **`0` retired records restored**, **`27 / 36` regions**, **`9 / 36` honestly unfilled**, **`17 / 36` destination guides**). Recommended featured film: **`cherrapunji-meghalaya-gupta`** (runner-up: `road-to-silence-tso-moriri`). All audits, `tsc`, `lint`, `npm test` (`5/5`), dual `83/83` + `ƒ /film-player-review` builds, default Playwright (**`121 passed, 7 skipped`**), and opt-in review mock Playwright (**`5 passed, 1 skipped`**, confirming `44/44` retired IDs return `404` and `35/35` new drafts mount exact deferred embeds) passed. See [Phase 11G.2 consolidated owner screening](docs/reviews/PHASE_11G_2_CINEMATIC_TRAVEL_SCREENING.md). All 35 entries remain private pending mandatory owner live viewing and publication clearance.

### Phase 11G.3 cinematic travel catalogue completion & publication (`2026-12-23`)

Completed nationwide coverage across all **36/36 regions** from checkpoint `fba999182d0480ea62457448bd8fe3c280bc9405` by adding **10 diverse-creator films** for the 9 remaining regions, resolving all **5 flagged covers** (`+4` cleared Commons plates archived under `_originals/phase11g3/` + Jodhpur caption update → **`534/534` cleared**, `0` warnings), fixing the hardcoded `"Island livelihoods"` eyebrow in `DestinationPage.tsx`, and distinguishing `cinematicReview.mode = 'owner-direct-authorization'` from `'full-screening'` in `audit-films.ts` (without fabricating viewing/caption/playback evidence). Published **`45 / 45` films** (`0` drafts, `36/36` regions, `21/36` destinations, `28` unique creators, featured: **`cherrapunji-meghalaya-gupta`**, `44/44` retired historical IDs isolated at HTTP `404`). Validation passed: `tsc` `0`, `lint` `0`, `npm test` `5/5`, `audit:images` `534`, `audit:facts` `936`, `audit:publish` `36`, `audit:films` `45/45`, dual `83/83` + `ƒ /film-player-review` builds (`77` sitemap URLs), default Playwright (`123 passed, 7 skipped` effective), opt-in mock review (`5 passed, 1 skipped`), `axe-core` `0` violations, `0` provider requests before Play, warm mobile LCP `488–612 ms` (cold `3,848–3,920 ms`, `CLS 0.000895`). See [Phase 11G.3 completion report](docs/reviews/PHASE_11G_3_CATALOGUE_COMPLETION.md). Default-mode local preview runs on `http://127.0.0.1:3397` (`DZONGA_FILM_REVIEW=0`). No push or deploy performed.

### Phase 11H final production readiness (`2026-12-23`)

Consolidated pre-deployment phase on `main` from `73a14400697c31f1e706745b6ab86fef9bc959f0`. Added **15 verified destination films** completing **`36/36` regions and `36/36` destination guides** (**`60` published films**, `0` drafts, `60/60` `source=200 oembed=200`, `0` overlap with `44` retired IDs; `owner-direct-authorization` mode, live footage/captions/sponsors remain unviewed). Visually audited all `40` culinary plates and replaced **`17` weak food photographs** with CC BY / CC BY-SA Wikimedia Commons upgrades archived under `_originals/phase11h/` (`534/534` cleared, `0` warnings; `lakshadweep-dweep-halva-20478946` retained honestly). Optimized `/films` (`FilmsIndexItem` without serialized `searchText`, `lazy`/`fetchPriority="low"`, shared mobile `w=640` featured candidate, `content-visibility: auto`): Pixel 7 throttled mobile median LCP **`1,160 ms`** (`4148, 1160, 1144 ms`, `CLS 0.000895`; `/` `1,712 ms`, `/explore` `1,264 ms`, `/states/kerala` `1,228 ms`, `/destinations/ladakh` `1,288 ms`). Hardened HTTP security headers (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`, `poweredByHeader: false`, `productionBrowserSourceMaps: false`), JSON-LD `<` escaping, canonical `/`, and `living-atlas` meta description (`0` vulnerabilities full/prod `npm audit`, `0` secrets across `91` commits, `0` CSP violations). Verified clean Git export Switzer fail-closed provisioning and `83/83` build (exact pinned SHA-256 `5c309f01fb81f005.p.woff2`). Fresh full Playwright **`123 passed, 7 skipped, 0 failed`**, opt-in mock review **`5 passed, 1 skipped`**, `axe-core` **`0` violations** (`10/10` scans). Verdict: **CONDITIONAL GO** via licensee-controlled prebuilt Vercel CLI workflow (automatic Vercel Git builds must stay disabled). See [Phase 11H production readiness report](docs/reviews/PHASE_11H_PRODUCTION_READINESS.md). No push, deploy, or Phase 12 started.

### Phase 11I.1 Manrope typography migration (`2026-12-23`)

Replaced **Switzer** (ITF FFL 2.0) with self-hosted **Manrope** (`SIL Open Font License 1.1`, `@fontsource-variable/manrope@5.3.2`, `app/fonts/manrope/` with `latin` `24.5 KB`, `latin-ext` `15.2 KB`, and verbatim `LICENSE.txt`; `unbounded` wordmark preserved), archived Switzer locally outside Git (`_originals/fonts-archive/switzer/`), and removed `check-switzer.mjs`, `provision-switzer.mjs`, `switzer-integrity.mjs`, and `prebuild`. Updated weight hierarchy (`--type-hero: 800`, `--type-title: 700`, `--type-section: 600`, `--type-chapter: 600`, `Manrope Fallback` `106.6% / 30% / 0%`). Verified clean Git export build with **zero** font provisioning (`83/83` routes, `534` cleared images, `60` published films, `936` facts), `tsc=0`, `eslint=0`, `npm test` `5/5`, `npm audit` `0` full/prod vulnerabilities, fresh full Playwright **`123 passed, 7 skipped, 0 failed`**, opt-in mock review **`5 passed, 1 skipped`**, `axe-core` `0` violations (`10/10` scans), `21/21` visual comparisons (`0` overflow, identical `h1` wrapping), and Pixel 7 mobile median LCPs (`/films` `1,112 ms`, `/` `1,840 ms`, `/explore` `1,344 ms`, `/states/kerala` `1,160 ms`, `/destinations/ladakh` `1,272 ms`, `0` external requests). **Resolves the Switzer Vercel/Git build blocker permanently.** See [Phase 11I.1 Manrope migration report](docs/reviews/PHASE_11I_1_MANROPE_MIGRATION.md). Local preview: `http://127.0.0.1:3399` (`DZONGA_FILM_REVIEW=0`).

### Phase 11I live production verification (`2026-12-23`)

**Verdict: `PASS` (Production Verified — with minor documented follow-ups).** Deployed `3b0b72f37c157e6c41fb6519c8a6ca9da171e605` (synced across local `HEAD`, `origin/main`, and remote `refs/heads/main`) via linked GitHub repo `irfanpc189/Dzango` (`main`) on Vercel `technodot/dzonga-five-treasures-infinite-india` (Node `24.x`, `NEXT_PUBLIC_SITE_URL` set in `Production`, `DZONGA_FILM_REVIEW` unset): deployment **`dpl_8d4NyXiU4gte2vAr4dhjzy4HgPHc`** (`READY`, `2026-12-23T11:42:02.021Z`), public URL `https://dzonga-five-treasures-infinite-indi.vercel.app/`. Confirmed `36/36` `/states/<slug>` (`200`; `19/36` inline `[data-documentary]`), `36/36` `/destinations/<id>` (`200`, `TouristDestination` JSON-LD, inline film), `/films` (`60` `VideoObject`, `60` rows, `0` iframes before Play, `0` leaked retired IDs), `17/17` Phase 11H culinary replacements live, `60/60` `audit:films` `owner-direct-authorization` (`0` errors), full security headers (`CSP`, `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, no `X-Powered-By`), `404` isolation on `/film-player-review` and retired IDs, `77` sitemap URLs + `robots.txt` + `/living-atlas` `noindex`, live `manrope` + `manropeExt` + `unbounded` + `Manrope Fallback` fonts (`0` Google Fonts/Fontshare/Switzer requests), `0` console/CSP errors, and cold-cache throttled HTTPS Pixel 7 mobile median LCPs (`/films` `1,676 ms`, `/states/kerala` `1,608 ms`, `/destinations/ladakh` `1,808 ms`, `/explore` `2,156 ms`, `/` `2,652 ms`, all **`CLS 0.000`**). Minor follow-ups documented in [Phase 11I production deployment report](docs/reviews/PHASE_11I_PRODUCTION_DEPLOYMENT.md): `4` film-only covers omitted from `/credits` (credited on `/films`) + `1` unused legacy image (`meghalaya-cherrapunji-waterfall`), `/` synthetic cold LCP `152 ms` above `2,500 ms`, `live-films-1440.png` mid-entrance capture timing, and live audiovisual/caption/sponsor screening remaining distinct from endpoint checks. Local preview remains on `http://127.0.0.1:3399`; `.cache/phase11i-backup/dzonga-0392bbe.bundle` verified OK.

### Phase 11J.1 nationwide audit & Phase 11J.2 India in Motion reimagination (`2026-12-23`, Approval Gate 2)

- **Phase 11J.1 Audit (approved):** Audited all `78` public routes × `9` viewports (`0` non-200s, `0` horizontal overflow, `0` heading skips, `0` eager broken images) and logged `26` issues (`J1-01`–`J1-26`) in [PHASE_11J_1_NATIONWIDE_EXPERIENCE_AUDIT.md](docs/reviews/PHASE_11J_1_NATIONWIDE_EXPERIENCE_AUDIT.md).
- **Phase 11J.2 Implementation (uncommitted, awaiting Gate 2 approval):** Resolved `J1-01`–`J1-04`, `J1-20`, and `J1-26`: added curated `displayTitle` on all `60/60` films (preserving verbatim original creator `title` in `VideoObject` JSON-LD & `FilmScreening` modal), replaced the `34,157 px` double-rendered catalogue with a full-bleed obsidian cinema opening + unified progressive Screening Room (**`4,738 px`**, `-86.1%`, `18` initial cards + `1` featured, **`0`** duplicate unfiltered cards, `Gallery` ↔ `Index` view toggle, `19` initial Play buttons vs `120`), fixed the `opacity: 1 → 0.1509` opening flash (`1 → 1 → 1`), deduplicated creator/caption metadata, updated `HomeFilmsBand` to a distinct 3-region obsidian filmstrip (`Rann of Kutch`, `Jodhpur`, `Lakshadweep Atolls`), and refined inline `FilmChapter`. Validated: `tsc=0`, `eslint=0`, `npm test` `5/5`, dual `83/83` builds, `21 passed, 7 skipped, 0 failed` targeted Playwright, cold mobile median LCP `/films` `1,248 ms` (`CLS 0.000567`), `/` `1,916 ms` (`CLS 0.000`), `0` external requests before Play. Local preview: `http://127.0.0.1:3399/films`. See [PHASE_11J_2_INDIA_IN_MOTION_REIMAGINATION.md](docs/reviews/PHASE_11J_2_INDIA_IN_MOTION_REIMAGINATION.md).
- **Recorded Owner Decisions for Phase 11J.3 (not implemented yet):** (1) Featured Dispatches: retain Ladakh; evaluate Hampi & Varanasi replacements with verified licensed photography; (2) add Atlas (`/living-atlas`) to desktop nav, mobile menu, and footer; (3) preserve Five Treasures interaction and fix Food plate with authentic cuisine photography; (4) preserve approved intro and Pangong Tso hero; (5) review bonus watermark catch `sikkim-yamtham-valley-136873013.jpg` (`"by angshuk"`) alongside Madurai's `"SHOT ON MI A2"`.

### Phase 11J.2R photography continuity

The [Gate 2R review](docs/reviews/PHASE_11J_2R_PHOTOGRAPHY_CONTINUITY_REVIEW.md) records the nationwide duplicate audit, ten film cover corrections, five new cleared photographs and inline photo fallback for immediate repeats. The owner approved Gate 2R before Phase 11J.3.

### Phase 11J.3 visual and editorial refinement

The [Gate 3 review](docs/reviews/PHASE_11J_3_NATIONWIDE_REFINEMENT_REVIEW.md) records the 26 audit dispositions, photography replacements, regional and destination reading changes, full-bleed interlude restoration, Alleppey framing fix, and validation (approved at Gate 3).

### Phase 11J.4 final cinematic validation & Gate 4 readiness (`2026-12-24`)

Validated the uncommitted Phase 11J.1–11J.3 candidate (`51` modified tracked + `15` untracked files incl. the Gate 4 report; `HEAD` `484b89fd491d62eb32cd2fd15cf6ffe6bcbdae1d`) without redesigns or Phase 12 work: **`702/702`** responsive visits (`0` issues, `324/324` full-bleed interludes), **`30/30`** `axe-core` WCAG 2.2 AA scans (`0` violations), **`9/9`** cold mobile CWV routes (`852–1,900 ms` median LCP, all CLS `< 0.001`), **`0`** npm vulnerabilities & **`0`** secrets, **`5/5`** private/retired `404` isolation, **`128/128`** active default Playwright (`7` skipped) + **`10/10`** opt-in `DZONGA_FILM_REVIEW=1` (`3` skipped), and isolated clean export (`825` source files → `83/83` static + `ƒ /film-player-review`). Minimal fixes: synchronous `frame.current?.removeAttribute('src')` on `FilmScreening.tsx` close and `2` strict-mode/disclosure selectors in `phase7c2-cinematic.spec.ts` / `phase8d5-destinations.spec.ts`. Final builds: `Hz-BR_OB2hMF7iMYss-fG` (local) / `ecT_TJ2k1UFYN6Ckd3ABe` (default). Live preview: `http://127.0.0.1:3399/`. Recommendation: **`APPROVE GATE 4`** (`PASS WITH DOCUMENTED LIMITATIONS`). See [PHASE_11J_FINAL_CINEMATIC_EXPERIENCE_REVIEW.md](docs/reviews/PHASE_11J_FINAL_CINEMATIC_EXPERIENCE_REVIEW.md). Await owner sign-off before commit, push, deploy, or Phase 12.

### Phase 11J.5 storage audit, 11J.6 cleanup & production release checkpoint (`2026-12-26`)

- **Owner approval:** Gate 4 approved with documented limitations; approved retaining `https://dzonga-five-treasures-infinite-indi.vercel.app` (no custom domain). No redesigns, additional cleanup, push, deploy, or Phase 12 work.
- **Phase 11J.5 (read-only audit):** Measured **`11.067 GiB`** (`11,883,448,822 B`, `87,971` files, `16,407` dirs, `0` symlinks/junctions/hard-link duplicates): `.cache/` `6,497.66 MiB` (`57.33%`, incl. two forgotten clean-export clones totaling `2.02 GB`), `_originals/` `3,290.26 MiB` (`29.03%`), `node_modules/` `454.94 MiB`, `.next/` `419.70 MiB`, `.git/` `336.20 MiB`, `public/` `305.47 MiB`. Flagged `.env.local` omitting `NEXT_PUBLIC_SITE_URL` so `lib/site.ts` fell back to `https://dzonga.in`.
- **Phase 11J.6 (verified Tier 1 cleanup):** Removed **`9`** literal canonical paths (`2,830,152,102 B` / `2.636 GiB`, `49,474` files): `next-security-1653/{clean,source.tar}`, `switzer-validation/{clean,source.tar}`, `cinematic-preserved-preview-20261216-155536`, `field-journey/approved-preview`, `.next/dev`, and `phase11j4-audit-{all,prod}.json` stubs. Skipped **`.next/cache/`** (`259.58 MiB`, active `next start` PIDs `3692`/`7880`/`21512` pre-restart) and **`playwright/.artifacts/`** (`4.25 MiB`, unique Gate 4 `report/index.html` + three `2026-12-10` PNGs). Workspace reduced **`11.067 GiB` → `8.432 GiB`** (`9,053,660,123 B`, **`-2.635 GiB` / `-23.81%`**; `0.35 MiB` / `+6` live cache files during smoke check). **`1,335 / 1,335`** protected SHA-256 hashes matched; all `66` uncommitted Phase 11J entries preserved.
- **Domain correction:** Updated `lib/site.ts:3` fallback from `https://dzonga.in` to **`https://dzonga-five-treasures-infinite-indi.vercel.app`** while preserving `process.env.NEXT_PUBLIC_SITE_URL` override support; `/living-atlas` `noindex` and `robots.txt` rules preserved.
- **Release validation (`N_wOOucJdxG6Pmieo-A-6`, `.next`, `DZONGA_FILM_REVIEW=0`):** `tsc=0`, `eslint=0`, `npm test` **`5/5`**, `audit:images` **`541/541`** (`cc0=18`, `public-domain=5`, `cc-by=90`, `cc-by-sa=428`, `0` warnings), `audit:facts` **`936/0`**, `audit:publish` **`36/0`**, `audit:films` **`60/60`** (`0` errors), `credits:sync --dry-run` **`541` unchanged**, `36` regional monographs / **`404`** chapters, `git diff --check` clean, secret scan **`0` hits**, `npm audit` **`0` vulnerabilities** (full & prod), single production build **`83/83` static + `ƒ /film-player-review`**. Live preview (`http://127.0.0.1:3399/`): **`99/99`** domain/canonical/OG/JSON-LD/`robots.txt`/`sitemap.xml` (**`77` URLs**)/security-header/`404`-isolation checks passed (`0` `dzonga.in` hits; `60` `VideoObject` entries; `0` iframes before Play).
- **Upstream advisory review (`2026-12-26`):** `Next.js 16.5.3` exceeds the Dec 15, 2026 `16.5.2` security release (`GHSA-4f2j-f7g9-g3gf`, `GHSA-rq6j-fh97-5944`); `React 19.3.1` patches `CVE-2026-126187` (Critical) & `CVE-2026-130165` (High); local `Node.js 24.20.0` predates Dec 9, 2026 `24.24.0` (`CVE-2026-143941`–`143948`; Vercel `24.x` manages prod runtime automatically).
- **Release manifest & remaining limitations:** **`67` approved files** (`52` modified incl. `lib/site.ts` + `15` untracked Phase 11J files; zero `.env*`, caches, builds, `_originals`, temp shots, or bundles). Remaining honest limitations unchanged: `60` films under `owner-direct-authorization` (live audiovisual/audio/captions/sponsors unverified), physical iOS/Android & manual VoiceOver/TalkBack/NVDA testing (`NOT TESTED`), real-user CrUX / field INP (`NOT TESTED`), `J1-17` return-plate reuse, `J1-23` `:has(:target)` fallback, `14` text-led film placements, `3` replaced legacy plates retained for provenance, `81 px` Living Atlas open-disclosure Back clamp, Chromium tap highlight, local Node `24.20.0` patch lag, and CSP `'unsafe-inline'`. Local commit created on `main` awaiting manual owner `git push origin main`.

### Phase 11 closure and Phase 12A commencement

The owner formally approved Phase 11 closure with documented limitations and confirmed Phase 11J.8 live production verification passed. The approved production baseline is `70206f8bc4efccfbb2f9cfa65d90b39a7b2576e9` at [the current Vercel domain](https://dzonga-five-treasures-infinite-indi.vercel.app/). Preserve 36 destinations, 36 monographs, 404 chapters, 936 verified facts, 541 cleared photographs and 60 films. Earlier status entries are historical. Read the [Phase 11 review](docs/reviews/PHASE_11J_FINAL_CINEMATIC_EXPERIENCE_REVIEW.md) for the accepted carry-overs.

Phase 12A establishes a nationwide architecture for eight equal ecosystem pillars and five equal creative pillars. See the [architecture](docs/architecture/PHASE_12A_UNIFIED_ECOSYSTEM.md), [roadmap](docs/roadmap/PHASE_12_ECOSYSTEM_EXPANSION_ROADMAP.md) and [owner decision register](docs/phases/PHASE_12A_PROGRESS.md). Phase 12A awaits owner approval. Phase 12A.1 remains separate and unimplemented.

### Phase 12A.R final architecture review

The approved architecture keeps public editorial on the root Next.js frontend and places the proposed NestJS API under `services/api`, with PostgreSQL, Kysely/pg, one migration owner and explicit versioned contracts. The [hosting review](docs/architecture/PHASE_12A_OPERATIONS_AND_MEDIA.md#progressive-infrastructure) establishes a local-first path, a capped and conditional Mumbai VPS pilot, and managed scaling by measured demand. The 21.992-second live homepage LCP outlier remains unexplained. The owner approved closure of Phase 12A.R and authorised separate Phase 12A.1 colour-only work. The private 12FND milestone precedes 12C identity, and 12B remains independently schedulable. All eight ecosystem pillars and all five creative pillars retain equal standing.

### Phase 12A.1 Deep Forest review

The owner approved the Phase 12A.1 Deep Forest colour direction. The [colour review](docs/reviews/PHASE_12A_1_DEEP_FOREST_REVIEW.md) records the semantic palette, contrast evidence and parity checks against the protected Phase 11 checkpoint.



### Phase 12A.1R sidebar, spatial efficiency & final checkpoint (`2026-12-26`)

- **Formal owner approval:** Approved **Phase 12A** (Unified Ecosystem Architecture), **Phase 12A.R** (Architecture Refinement), **Phase 12A.1** (Deep Forest Colour Refinement), and **Phase 12A.1R** (Spatial Efficiency & Editorial Scroll Corrections) for a local checkpoint on `main` from baseline `70206f8bc4efccfbb2f9cfa65d90b39a7b2576e9`. No backend implementation, new dependencies, pushes, deployments, branches, worktrees, or storage cleanup performed.
- **Preserved architecture & pillars:** All **8** nationwide ecosystem pillars (*Discover, Community, Experiences, Marketplace, Memories, Contribute, Plan, Connect*) and all **5** creative pillars (*Knowledge × Modern Design × Storytelling × Motion × Immersion*) remain equally mandatory. Approved backend architecture retained for future milestones: root Next.js frontend on Vercel, `services/api` NestJS modular monolith, PostgreSQL, Kysely + `pg` with single SQL migration owner, versioned OpenAPI contracts (`packages/contracts`), local Docker Compose infrastructure, progressive media/performance roadmap, and OWASP ASVS L2 trust/privacy/legal gates.
- **Preserved catalogue & domain:** `36` regional monographs, `36` published destinations (`0` drafts), `36/36` regional & `36/36` destination film coverage, `60` published films, `541` cleared photographs (`cc0=18`, `public-domain=5`, `cc-by=90`, `cc-by-sa=428`), `936` verified facts, `404` editorial chapters, `78` public HTML routes, `83` static build pages (+ `ƒ /film-player-review`), `77` sitemap URLs; domain retained at `https://dzonga-five-treasures-infinite-indi.vercel.app` (zero font provisioning; self-hosted SIL OFL 1.1 `manrope` & `unbounded` tracked in `app/fonts/`).
- **Checkpoint validation:** `tsc=0`, `eslint=0`, `npm test` **`5/5`**, `audit:images` **`541/541`** (`0` warnings), `audit:facts` **`936/0`**, `audit:publish` **`36/0`**, `audit:films` **`60/60`**, `credits:sync --dry-run` **`541` unchanged**, `git diff --check` clean, secret scan **`0` hits**, `npm audit` **`0` vulnerabilities** (full & prod). Dual current builds verified: default `.next` (**`Te9Tan_kLdVevDstiOWO5`**, `83/83`) and local `.cache/phase7-local` (**`VdqbHKZVJovGNwrmYoi8b`**, `0` newer files, live at `http://127.0.0.1:3454/`). Full live metadata/security sweep on `3454`: **`78/78`** HTTP `200`, **`77/77`** exact canonicals, `/living-atlas` `noindex`, `60` `VideoObject`, `0` iframes before Play, `0` retired IDs, `4/4` `404` isolation, full headers. **Uninterrupted** default Playwright suite (`3454`, `DZONGA_FILM_REVIEW=0`): **`132 passed, 7 skipped, 0 failed (5.4m)`** (zero cinematic-intro timeout). Sequential opt-in mock review Playwright (`DZONGA_FILM_REVIEW=1`, temp `:3455`): **`16 passed, 3 skipped, 0 failed (45.1s)`**.
- **Accepted limitations & next step:** Physical-device/touch QA, manual VoiceOver/TalkBack/NVDA testing, real-user CrUX / field INP, historical live `/` `21.992 s` LCP network-stall outlier, independently unverified film footage/captions/sponsors (`owner-direct-authorization`), local Node `24.20.0` behind `24.24.0`, and CSP `'unsafe-inline'` remain open. Next: manual owner `git push origin main` → live deployment verification → **`Phase 12FND — Private Local Backend Foundation`**. See [spatial efficiency review](docs/reviews/PHASE_12A_1R_SPATIAL_EFFICIENCY_REVIEW.md) and [Phase 12A register](docs/phases/PHASE_12A_PROGRESS.md).

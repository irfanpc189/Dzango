# Phase 8D.4 — States Cinematic Experience

## Phase 8D.4C · A Continent of Cultures

The owner selected this direct reset of States. The opening uses three registry-cleared photographs from Ladakh, Kerala and Meghalaya at distinct depths. The planes change perspective with document scroll and return with it. The reading room provides name search, state and union-territory filters, and a preview that pairs the selected region's existing introduction with a credited photograph where available. Direct links to all 36 records also work without scripting. Individual region pages share a typographic opening and a publication-aware coverage section. Regions without a cleared photograph use the existing text on a sand surface.

Explore Expedition was checkpointed at `bbc9e4d` before the reset, with its existing photographic handoff and scroll helper. The checkpoint contains no States files. The earlier rejected States implementation remains recoverable from the verified snapshot at `.cache/expedition-integration-backup/tree/`. This reset is available for creative approval on `main`.

To review locally, run from PowerShell:

```powershell
Set-Location 'C:\dev\DZONGA'
$env:DZONGA_LOCAL_DIST = '1'
npm run build
npm run start -- --hostname 127.0.0.1 --port 3198
```

Open [States](http://127.0.0.1:3198/states). Scroll past the opening and back. Use **Find a region**, try both region types and a name search, then open Kerala and Assam to compare the photographed and text-led pages.

Production generated 50 pages. TypeScript, targeted ESLint and all 48 existing Playwright tests passed, including the nine viewport sweeps. Audits returned 108 cleared images, 173 facts and three published destinations with zero errors. Additional Chrome journeys at 1440 × 900 and 390 × 844 passed the reversible-perspective check, 36/28/8 region counts, empty-query reset, keyboard and touch selection, regional navigation, reduced motion and overflow checks. Physical devices and assistive technology remain open for review.

[Desktop opening](../../.cache/states-reset-evidence/desktop-opening.png) · [Mobile opening](../../.cache/states-reset-evidence/mobile-opening.png) · [Desktop journey](../../.cache/states-reset-evidence/desktop.webm) · [Mobile journey](../../.cache/states-reset-evidence/mobile.webm) · [Additional regional screenshots](../../.cache/states-reset-evidence) · [Regression log](../../.cache/states-reset-e2e.log)

The sections below record the earlier implementation and its historical validation status.

## Scope and protected foundation

The States index and state routes now receive a contained cinematic refinement on top of the existing architecture. The 36-region data model remains the source of truth. No missing facts, destinations or photographs were invented, and draft/publication visibility remains unchanged. The original palette, Switzer, Unbounded wordmark, global navigation and shared Lenis configuration remain protected. Five Treasures, Homepage, Explore and the approved Living Atlas were not modified.

## Implemented

- Regional index links now carry numbered spatial anchors and a clearer 36-record orientation cue.
- State hero photographs use a bounded CSS view-timeline depth pass where supported, with the existing static image as fallback.
- State destination records use reusable view-timeline registration rather than a repeated JavaScript animation loop.
- Reduced motion disables depth and registration transforms.
- Existing empty-state and draft behavior remains intact.
- The design remains scalable across all 28 states and eight union territories without requiring regional content that is not yet verified.

## Phase 8D.4R refinement

- Added a composed “Three field notes” opening using only verified published imagery from Ladakh, Kerala and Meghalaya. The lead plate and two supporting plates create an editorial entry sequence before the complete regional index.
- Added explicit previous-region, regional-index and next-region navigation to every state page so pages do not terminate as isolated templates.
- Preserved limited-content states with the existing verified-content empty state and onward actions.

## Validation

TypeScript, targeted ESLint, content audits and production build passed after the refinement. Browser verification across the nine viewport sizes, forward/reverse gestures, keyboard/touch, reduced motion, history/focus, image loading, lifecycle and screenshots/recordings remains pending until an accessible fresh production preview is available. No unsupported perfect quality score is assigned.

## Limitations and owner gate

The experience intentionally remains a cinematic editorial States index, not a 3D terrain map or full encyclopedia. Regional history, cuisine, architecture, festivals and nature content remain future verified-content phases. Physical devices, assistive technology and non-Chromium engines remain unverified. The Awwwards Honorable Mention objective remains active. Stop for owner creative approval before Phase 8D.5.

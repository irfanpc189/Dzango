# Phase 8D.4 — States Cinematic Experience

## Scope and protected foundation

The States index and state routes now receive a contained cinematic refinement on top of the existing architecture. The 36-region data model remains the source of truth. No missing facts, destinations or photographs were invented, and draft/publication visibility remains unchanged. The original palette, Switzer, Unbounded wordmark, global navigation and shared Lenis configuration remain protected. Five Treasures, Homepage, Explore and the approved Living Atlas were not modified.

## Implemented

- Regional index links now carry numbered spatial anchors and a clearer 36-record orientation cue.
- State hero photographs use a bounded CSS view-timeline depth pass where supported, with the existing static image as fallback.
- State destination records use reusable view-timeline registration rather than a repeated JavaScript animation loop.
- Reduced motion disables depth and registration transforms.
- Existing empty-state and draft behavior remains intact.
- The design remains scalable across all 28 states and eight union territories without requiring regional content that is not yet verified.

## Validation

TypeScript, targeted ESLint, content audits, production build and automated regression tests are required after this change. Browser verification across the nine viewport sizes, forward/reverse gestures, keyboard/touch, reduced motion, history/focus, image loading, lifecycle and screenshots/recordings remains pending until an accessible fresh production preview is available. No unsupported perfect quality score is assigned.

## Limitations and owner gate

The experience intentionally remains a cinematic editorial States index, not a 3D terrain map or full encyclopedia. Regional history, cuisine, architecture, festivals and nature content remain future verified-content phases. Physical devices, assistive technology and non-Chromium engines remain unverified. The Awwwards Honorable Mention objective remains active. Stop for owner creative approval before Phase 8D.5.

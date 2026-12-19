# Phase 7C.5 + 7C.6 · Technical validation

**14 December 2026 · main · baseline `522e8346f21ac473c48d774e461a0de9093c8121`**

The technical closure resolves the Five Treasures ARIA ownership issue and the Explore narrow-width enlarged-text overflow. The diagnostic Hero Lab is private, the browser fallback icon resolves, and the required Switzer provisioning is documented and checked before a build. The owner’s design and motion freeze remains in force. Public release remains on hold pending Next.js security clearance and the remaining manual validation.

## Recovery and build

- The verified recovery point is `.cache/phase7c56-recovery-20261214-171508/`. It holds a complete, verified `main` bundle, a binary working-tree patch, and copies of all 34 initially untracked files verified by SHA-256. Ignored environment files and the restricted font binary remain at their existing paths.
- The inherited build reproduced 50/50 generated pages and included `/hero-lab` in the App Router manifest. A robots directive controls indexing. The lab source now lives in the private `app/_hero-lab/` folder and the candidate build excludes its route. The standalone Explore lab is outside the app router.
- The inherited TypeScript configuration combined generated types from two build outputs. When the lab stopped being routable, the default build failed on stale route validators under `.cache/phase7-local/`. The default build now uses the original `.next` type includes. Use one output for an active build and review any includes Next.js adds when switching outputs.
- Node 24.20.0, npm 11.19.0 and the installed dependency tree were inspected. The lockfile passed an offline `npm ci --dry-run --ignore-scripts --no-audit --no-fund` check. A fresh install and build in a separate directory were outside this validation. Git alone cannot provision the font.

### Switzer provisioning

Download the original variable WOFF2 from [Fontshare’s Switzer page](https://www.fontshare.com/fonts/switzer) and provision it at `app/fonts/switzer/Switzer-Variable.woff2` before running `npm run build`. The adjacent tracked [ITF Free Font License](../../app/fonts/switzer/FFL.txt) permits use on the licensee’s own websites, including commercial use and self-hosting, and restricts redistribution. Keep the binary out of Git and provision it through an authorized source on each build machine. Next serves the font from the site origin. The validated local asset is 43,220 bytes, with SHA-256 `D1BF801FFB1A6096DEF70A7C532255722AD87D948B13A8A586E342F7091F8EE4`. The new build preflight checks the WOFF2 signature and gives provisioning instructions on failure.

### Eventual checkpoint scope

| Category | Scope |
| --- | --- |
| Build reproducibility | `package.json` and `scripts/check-switzer.mjs`. Keep `app/fonts/switzer/FFL.txt` tracked and the font binary ignored. |
| Public route hygiene | `next.config.mjs` serves the same icon at the browser fallback URL. The diagnostic lab stays in a private folder. `playwright/phase6d.spec.ts` asserts the icon and the lab and draft status codes. |
| Existing suites | `package.json` and `scripts/next-navigation-test-shim.cjs` are coupled. The standalone altitude harness needs the App Router stub; the site does not load it. Include the responsive image decode update in `playwright/phase6d.spec.ts` and the inherited Explore and smooth-anchor specs to reproduce the documented 52 cases. |
| Local runner | `scripts/test-production-browser.ps1` and `playwright.config.ts` document the loopback runner and isolated browser selection. The runner supports the default distribution with `-DefaultDist`. |
| Inherited changes outside the checkpoint | Error and not-found focus targets, footer prefetch policy and additional ignore rules remain local. The staged source export excludes them. |
| Local-only material | Keep `app/_hero-lab/`, `scripts/explore-lab/`, probe scripts, debug logs, traces, binaries, caches, recordings and environment files out of this checkpoint. The private lab files were moved intact. Review inherited reports and generated agent guidance separately. |

For a default-distribution owner-local run after provisioning the font:

```powershell
Set-Location C:\dev\DZONGA
$env:DZONGA_LOCAL_DIST = '0'
npm run build
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/test-production-browser.ps1 -DefaultDist -Port 3259
```

## Security and deployment

Both npm audit scopes returned zero registry findings. Next.js still lists the coordinated security release for **15 December 2026**, including eight high-severity Next.js issues. The announcement names the 16.5.x patch line and defers affected ranges and patch details to publication. With 16.5.1 installed, the release-specific assessment remains open. Keep previews on loopback and maintain the public deployment hold until that review and the necessary validation are complete. [Next.js release notice](https://nextjs.org/blog/upcoming-nextjs-security-release-december-2026) · [Published Next.js advisories](https://github.com/vercel/next.js/security/advisories)

Git tracks no environment files. The key-marker scan found no matches in tracked paths; it is a limited check. Draft route visibility and public filesystem visibility are separate. Exact URLs can still serve draft photography stored in `public/`, as recorded in the creative assessment. The homepage’s inherited opt-in `?heroDebug` client instrumentation is separate from the private lab route and remains in the frozen motion source.

## Regression baseline and design preservation

The current content audits report 185 registered facts, 109 cleared photographs, and three published destinations. The catalogue retains 33 drafts. Credits dry run shows 109 unchanged entries. All four npm test suites passed. The inherited browser rerun returned 51/52, with a resource 404 reported during the six-record Living Atlas attribution test. The credit and image assertions themselves reached the final console-error check. Preserve this as an observed intermittent candidate until the final regression run is reviewed.

The retained trace identifies the 404 as the browser’s fallback request to `/favicon.ico`. Next now rewrites that path to the existing `/icon.svg`. The production route test checks that the icon resolves and that both the diagnostic route and a representative draft route return HTTP 404.

The three compiled stylesheets were byte-identical between baseline and candidate. Approved page and motion source stayed outside the correction. The inherited error-page and footer changes were preserved. Five Treasures, the homepage camera, Living Atlas, Explore and destination choreography remain frozen.

Final production build passed at **49/49** generated pages. The one-page reduction is the private lab. TypeScript passed, ESLint reported zero errors and the existing one private-lab image warning, all npm tests passed, and `git diff --check` passed. All **52 Playwright tests passed** on the final build, including the nine established viewport sizes, responsive image checks and overflow assertions, Five Treasures, reduced motion, navigation, history and focus. The logs are `.cache/phase7c56-favicon-build.log`, `.cache/phase7c56-final-e2e.log`, `.cache/phase7c56-final-unit.log` and `.cache/phase7c56-final-lint.log`.

## Matched performance profiles

Three cold browser contexts per route and device on each build, with an already-running loopback server. Chrome desktop used 1440×900. Pixel 7 emulation used 4× CPU slowdown, 100 ms network latency, 1.6 Mbit/s downstream and 0.75 Mbit/s upstream. The candidate in this table excludes the lab route and predates the favicon rewrite. No runtime optimization was attributed to the rewrite.

| Route | Desktop median LCP, ms | Throttled mobile median LCP, ms | Candidate maximum observed layout-shift sum |
| --- | ---: | ---: | ---: |
| Homepage | 172 → 188 | 2,392 → 2,456 | 0.000205 |
| Explore | 132 → 152 | 2,368 → 2,356 | 0.000132 |
| Living Atlas | 152 → 156 | 1,056 → 1,024 | 0.000278 |
| States | 124 → 124 | 2,400 → 2,320 | 0.000078 |
| Ladakh | 160 → 176 | 1,392 → 1,172 | 0.000136 |

All candidate medians met 2.5 s. One of three candidate mobile homepage runs exceeded it at 2,612 ms. The 60-frame wheel reversal sample had a median 95th-percentile frame interval near 17 ms across routes, with occasional gaps up to 50 ms desktop and 33 ms mobile. Mobile initial load still showed individual long tasks up to 307 ms. The short frame sample misses other choreography and does not establish consistently smooth physical-device scrolling.

Candidate median cold-route JavaScript transfer was approximately 199–213 KiB and total font transfer was 64,772 bytes per route. Compared with baseline, the candidate recorded one fewer initial resource and roughly 1.3 KB less transferred script per route. The image-initiator resource counter omitted preloaded imagery, so it cannot establish the full image budget. A loopback lab run cannot validate field INP, global network latency, or sustained thermal behavior. No visual or motion optimization was introduced on this evidence.

Raw samples are in `.cache/phase7c56-baseline.json` and `.cache/phase7c56-candidate.json`.

## Navigation and lifecycle

Chrome completed **32/32** cycles with eight iterations per journey. Each iteration exercised Back and Forward, opened and closed the menu where visible, and used the gallery dialog on destination journeys. Timings start before the Playwright click or tap and end at URL match and visible destination heading. Desktop figures use the eight-run upper median, and the mobile figures use three throttled runs.

| Journey | URL / heading, ms | Post-GC heap first → eighth cycle, MiB | DOM nodes / listeners first → eighth |
| --- | ---: | ---: | --- |
| Home → Explore | 54 / 61 | 5.58 → 6.25 | 665 / 589 → 669 / 589 |
| Explore → Ladakh | 75 / 81 | 5.18 → 5.79 | 467 / 536 → 467 / 536 |
| Living Atlas → Cherrapunji | 54 / 60 | 5.01 → 5.64 | 1,045 / 560 → 594 / 541 |
| States → Kerala | 55 / 59 | 4.87 → 5.34 | 505 / 585 → 488 / 585 |
| Throttled Pixel 7 Explore → Ladakh | 146 / 422 | — | — |

Each eighth-cycle sample reported two detached DOM entries and up to two pending animation frames in the origin page. Lenis remained active on return. Heap increased by roughly 0.47–0.67 MiB within each group and generally grew more slowly in the later samples. The stable or declining node and listener counts do not establish that the heap increase is a leak. Production GSAP timeline and ScrollTrigger registries were not exposed to this probe. Longer same-route runs and heap retaining-path snapshots remain open.

## Cross-browser and responsive verification

Each engine loaded nine public routes at 1440×900 and 390×844. The mobile pass used reduced motion. All 54 loads returned HTTP 200 with one main landmark, one H1, no measured document overflow, and no broken image among those that had completed loading. Each engine also exercised Escape in the menu and gallery, photo switching, and Explore → Ladakh → Back → Forward. The full nine-size regression ran in Chromium, while Firefox and Playwright WebKit ran the two-size smoke matrix.

| Engine | Focus, history, and observed issues |
| --- | --- |
| Chromium | First Tab reached the skip link. Menu and gallery focus returned at both widths. Explore Back restored focus and exact scroll position at both widths. |
| Firefox | Gallery focus and Explore Back/Forward passed at both widths. Desktop menu focus was sampled before it returned, and two desktop loads reported an error loading chunk 411. The same chunk exists on disk. A focused recheck awaited focus and reproduced neither issue across five passes through Explore, Living Atlas and Alleppey. |
| Playwright WebKit | Menu and gallery focus returned and Explore history and scroll restoration passed at both widths. First default Tab focused Menu instead of the skip link. Explicitly focusing the skip link and pressing Enter successfully focused the main landmark in WebKit and Firefox. Actual Safari keyboard preferences and physical iPhone behavior remain open. |

The cross-engine matrix establishes navigation and route-level geometry. The detailed visual and animation assertions, including the no-View-Transition fallback, were exercised by the Chromium suite. Cross-engine crop, sticky positioning and native transition choreography need visual follow-up. Raw results are in `.cache/phase7c56-extended.json` and `.cache/phase7c56-engines-recheck.json`. Desktop and mobile Chrome captures of the homepage, Explore and Ladakh are in `.cache/phase7c56-screenshots/`.

## Accessibility findings

- Five Treasures previously placed archive links alongside tabs inside a `tablist`, which triggered an ARIA ownership finding. The closure uses named groups of native pressed-state buttons and regular archive links, with a named preview region. Arrow keys, Home, End, focus movement, archive routes and the plate choreography retain their existing behavior.
- Initial contrast candidates clustered in photographic and reveal-driven sections. Scrolling the Kerala regional link and the three destination editorial asides into view produced full opacity and zero axe contrast findings in those sampled sections. Hero text against photography and other incomplete axe results still require manual contrast review. Focused results are in `.cache/phase7c56-contrast.json`.
- Explore’s preview button labels now wrap when the available inline space runs out. At 200% root text, document width fell from 366 to 320 px in the 320 px viewport and from 413 to 390 px in the 390 px viewport. Browser zoom and OS text scaling require separate validation.
- Some controls had bounding boxes below 24 CSS pixels in one dimension. The raw dimensions are a screening signal. Inline and spacing exceptions need checking before assigning WCAG target-size failures.

The axe results and text-scaling geometry are in `.cache/phase7c56-a11y.json`. These checks do not establish WCAG 2.2 AA conformance.

## Technical closure evidence

- Baseline and corrected Chrome probes at 320, 390 and 1440 CSS px returned identical measured normal-text geometry for the Explore arrival, preview controls, photograph and record, and the Five Treasures controls and photograph frame. The baseline reported axe’s `aria-required-children` violation at all three widths. The corrected build reported zero violations for the targeted ARIA ownership, attribute, button name and link name rules. Raw comparison files are `.cache/technical-closure-baseline.json` and `.cache/technical-closure-candidate.json`.
- The checkpoint source was exported from the staged index to an ignored directory and built with the existing installed dependencies and the authorized local Switzer binary. That export contains no local environment file, lab or unrelated inherited application modifications. A fresh dependency installation on an independent machine and its build remain unverified. The nested export caused a Next.js workspace-root warning, while the build completed.
- The scoped production build generated **49/49** pages. All **53 Playwright tests passed** across the nine viewport sizes, including the new enlarged-text test and updated Five Treasures keyboard and motion assertions. TypeScript, ESLint, all npm tests, all content audits and the credits dry run passed. Counts remain 185 facts, 109 cleared photographs, three published destinations and 33 drafts. The regression log is `.cache/technical-closure-final-e2e.log`; the scoped build and non-browser logs use the `.cache/technical-closure-export-` prefix.
- Physical-device and manual screen-reader checks, longer memory soak and mobile performance variability remain open. The earlier short soak did not establish a persistent memory leak. Next.js security clearance remains a public deployment gate.

## Manual device follow-up

- On physical iPhone and Android hardware, repeat trusted touch scrolling, rapid reversals, menu and gallery open/close, and history and scroll restoration after a destination transition.
- Use VoiceOver and NVDA to verify landmarks, heading order, announcement of dialogs, skip links, focus loops, and focus return across destination and Atlas navigation.
- Verify Safari and mobile browser zoom, OS font scaling, and reduced motion. Playwright WebKit provides engine evidence on Windows.
- Capture field Core Web Vitals after an approved launch. Lab LCP, CLS and interaction timing do not establish field percentiles or INP.

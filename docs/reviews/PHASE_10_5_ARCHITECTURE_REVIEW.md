# Phase 10.5 repository restructuring review

Baseline `026e67dcacf332cb2900fce9abc3baa6fd55c05e` on `main`. The owner supplied the Phase 10.5A investigation and approved its movement matrix. The preparation captured the production screenshots, route inventory, content snapshots, source asset manifests and recovery bundle references in `.cache/phase10-5/`.

## Directory trees

| Area | Before | After |
| --- | --- | --- |
| Application styles | `app/*.css` and route-local Atlas CSS | `app/styles/` for nine shared stylesheets. Global and route-local Atlas styles stay in place. |
| Feature code | `components/{destination,explore,home,state}/` and Atlas route folder | `components/features/{atlas,destination,explore,home,state}/` |
| Shared UI | `components/{images,layout}/` and destination primitives | `components/ui/` |
| Shared utilities | Motion and Explore helpers beside React components | `lib/motion/` and `lib/explore/`. Motion providers stay under `components/motion/`. |
| Destination data | One source file | `data/destinations/{types,index,<destination>.ts}` and original import compatibility entry point |
| Atlas records | `app/living-atlas/records.ts` | `data/atlas/records.ts` |
| Photography requests | Two JSON manifests in `data/` | `data/requests/` |
| Scripts | Flat operational entry points | `scripts/{audits,credits,fonts,media,tests}/` with existing shared `scripts/lib/` |
| Browser tests | `playwright/*.spec.ts` | `playwright/specs/`; artifact paths unchanged |

The destination extractor preserved evaluated record order and text, including the shape and contents of nested fields. The seed command now creates a module and appends it to the catalogue index. The public photograph paths, Credits ledger, root config locations and Switzer provisioning source path remain stable. Layout imports keep the established cascade. Historical documents may cite the pre-refactor paths.

## Exact file movement matrix

| From | To |
| --- | --- |
| `app/chapter-motion.css` | `app/styles/chapter-motion.css` |
| `app/destination-template.css` | `app/styles/destination-template.css` |
| `app/destination.css` | `app/styles/destination.css` |
| `app/editorial-home.css` | `app/styles/editorial-home.css` |
| `app/explore.css` | `app/styles/explore.css` |
| `app/image-fallback.css` | `app/styles/image-fallback.css` |
| `app/intro-transition.css` | `app/styles/intro-transition.css` |
| `app/living-atlas/AtlasScene.tsx` | `components/features/atlas/AtlasScene.tsx` |
| `app/living-atlas/records.ts` | `data/atlas/records.ts` |
| `app/states.css` | `app/styles/states.css` |
| `app/verified-facts.css` | `app/styles/verified-facts.css` |
| `components/destination/DestinationArrivalStage.tsx` | `components/features/destination/DestinationArrivalStage.tsx` |
| `components/destination/DestinationGallery.tsx` | `components/features/destination/DestinationGallery.tsx` |
| `components/destination/DestinationPage.tsx` | `components/features/destination/DestinationPage.tsx` |
| `components/destination/Primitives.tsx` | `components/ui/Primitives.tsx` |
| `components/explore/DiscoveryStage.tsx` | `components/features/explore/DiscoveryStage.tsx` |
| `components/explore/ExploreClient.tsx` | `components/features/explore/ExploreClient.tsx` |
| `components/explore/navigationWarmup.ts` | `lib/explore/navigation-warmup.ts` |
| `components/home/FiveTreasuresSection.tsx` | `components/features/home/FiveTreasuresSection.tsx` |
| `components/home/HomeClient.tsx` | `components/features/home/HomeClient.tsx` |
| `components/home/IdeaSection.tsx` | `components/features/home/IdeaSection.tsx` |
| `components/images/ImageCreditLine.tsx` | `components/ui/ImageCreditLine.tsx` |
| `components/images/RegistryImage.tsx` | `components/ui/RegistryImage.tsx` |
| `components/layout/EditorialIndex.tsx` | `components/ui/EditorialIndex.tsx` |
| `components/layout/SiteFooter.tsx` | `components/ui/SiteFooter.tsx` |
| `components/layout/SiteHeader.tsx` | `components/ui/SiteHeader.tsx` |
| `components/motion/homeReturn.ts` | `lib/motion/home-return.ts` |
| `components/motion/scrollLock.ts` | `lib/motion/scroll-lock.ts` |
| `components/motion/smoothScroll.ts` | `lib/motion/smooth-scroll.ts` |
| `components/motion/useMotionEffects.ts` | `lib/motion/use-motion-effects.ts` |
| `components/state/RegionReader.tsx` | `components/features/state/RegionReader.tsx` |
| `components/state/StatePage.tsx` | `components/features/state/StatePage.tsx` |
| `data/image-requests-published-galleries.json` | `data/requests/image-requests-published-galleries.json` |
| `data/image-requests.json` | `data/requests/image-requests.json` |
| `lib/motion.ts` | `lib/motion/tokens.ts` |
| `playwright/.stabilization-probe.mjs` | `scripts/tests/stabilization-probe.mjs` |
| `playwright/cinematic-pass2.spec.ts` | `playwright/specs/cinematic-pass2.spec.ts` |
| `playwright/cinematic-stabilization.spec.ts` | `playwright/specs/cinematic-stabilization.spec.ts` |
| `playwright/field-journey.spec.ts` | `playwright/specs/field-journey.spec.ts` |
| `playwright/home-return.spec.ts` | `playwright/specs/home-return.spec.ts` |
| `playwright/immersion-rollout.spec.ts` | `playwright/specs/immersion-rollout.spec.ts` |
| `playwright/phase6d.spec.ts` | `playwright/specs/phase6d.spec.ts` |
| `playwright/phase7c1-motion.spec.ts` | `playwright/specs/phase7c1-motion.spec.ts` |
| `playwright/phase7c2-cinematic.spec.ts` | `playwright/specs/phase7c2-cinematic.spec.ts` |
| `playwright/phase7c2p-atlas.spec.ts` | `playwright/specs/phase7c2p-atlas.spec.ts` |
| `playwright/phase8d1-homepage.spec.ts` | `playwright/specs/phase8d1-homepage.spec.ts` |
| `playwright/phase8d2-explore.spec.ts` | `playwright/specs/phase8d2-explore.spec.ts` |
| `playwright/phase8d2r-smooth-anchor.spec.ts` | `playwright/specs/phase8d2r-smooth-anchor.spec.ts` |
| `playwright/phase8d5-destinations.spec.ts` | `playwright/specs/phase8d5-destinations.spec.ts` |
| `playwright/phase9-10-regional.spec.ts` | `playwright/specs/phase9-10-regional.spec.ts` |
| `scripts/audit-facts.ts` | `scripts/audits/audit-facts.ts` |
| `scripts/audit-films.ts` | `scripts/audits/audit-films.ts` |
| `scripts/audit-images.ts` | `scripts/audits/audit-images.ts` |
| `scripts/audit-publish.ts` | `scripts/audits/audit-publish.ts` |
| `scripts/check-switzer.mjs` | `scripts/fonts/check-switzer.mjs` |
| `scripts/export-image-credits.ts` | `scripts/credits/export-image-credits.ts` |
| `scripts/fetch-commons-images.ts` | `scripts/media/fetch-commons-images.ts` |
| `scripts/import-image-credits.ts` | `scripts/credits/import-image-credits.ts` |
| `scripts/next-navigation-test-shim.cjs` | `scripts/tests/next-navigation-test-shim.cjs` |
| `scripts/prefill-image-credits.ts` | `scripts/credits/prefill-image-credits.ts` |
| `scripts/provision-switzer.mjs` | `scripts/fonts/provision-switzer.mjs` |
| `scripts/report-image-credits.ts` | `scripts/credits/report-image-credits.ts` |
| `scripts/seed-destinations.ts` | `scripts/media/seed-destinations.ts` |
| `scripts/switzer-integrity.mjs` | `scripts/fonts/switzer-integrity.mjs` |
| `scripts/sync-image-registry.ts` | `scripts/credits/sync-image-registry.ts` |
| `scripts/test-altitude-render.ts` | `scripts/tests/test-altitude-render.ts` |
| `scripts/test-audit-facts.ts` | `scripts/tests/test-audit-facts.ts` |
| `scripts/test-audit-films.ts` | `scripts/tests/test-audit-films.ts` |
| `scripts/test-image-pipeline.ts` | `scripts/tests/test-image-pipeline.ts` |
| `scripts/test-phase5b.ts` | `scripts/tests/test-phase5b.ts` |
| `scripts/test-production-browser.ps1` | `scripts/tests/test-production-browser.ps1` |

The compatibility entry point `data/destinations.ts` now re-exports the modular index and its types. The extracted destination modules, in catalogue order, are:

- `data/destinations/ladakh.ts`
- `data/destinations/alleppey.ts`
- `data/destinations/cherrapunji.ts`
- `data/destinations/varanasi.ts`
- `data/destinations/jaipur.ts`
- `data/destinations/hampi.ts`
- `data/destinations/amritsar.ts`
- `data/destinations/kutch.ts`
- `data/destinations/araku-valley.ts`
- `data/destinations/tawang.ts`
- `data/destinations/kaziranga.ts`
- `data/destinations/bodh-gaya.ts`
- `data/destinations/chitrakote-falls.ts`
- `data/destinations/old-goa.ts`
- `data/destinations/kurukshetra.ts`
- `data/destinations/spiti-valley.ts`
- `data/destinations/netarhat.ts`
- `data/destinations/khajuraho.ts`
- `data/destinations/ajanta-ellora.ts`
- `data/destinations/loktak-lake.ts`
- `data/destinations/aizawl.ts`
- `data/destinations/kohima.ts`
- `data/destinations/konark.ts`
- `data/destinations/gangtok.ts`
- `data/destinations/madurai.ts`
- `data/destinations/hyderabad.ts`
- `data/destinations/agartala.ts`
- `data/destinations/rishikesh.ts`
- `data/destinations/darjeeling.ts`
- `data/destinations/havelock-island.ts`
- `data/destinations/rock-garden.ts`
- `data/destinations/diu.ts`
- `data/destinations/old-delhi.ts`
- `data/destinations/srinagar.ts`
- `data/destinations/agatti-island.ts`
- `data/destinations/puducherry.ts`

## Archived tracked files

The explicitly approved files were archived from the baseline in `.cache/phase10-5/retired-development-files.tar` and its SHA-256 was recorded. The member list was verified before removal. The same source is recoverable from `026e67d`.

- `debug.log`
- `playwright/.anchor-list.mjs`
- `playwright/.anchor-probe.mjs`
- `playwright/.anchor-probe2.mjs`
- `playwright/.anchor-probe3.mjs`
- `playwright/.anchor-probe4.mjs`
- `playwright/.anchor-reps.mjs`
- `playwright/.destination-arrivals.mjs`
- `playwright/.expedition-integration.mjs`
- `playwright/.gsap-info.mjs`
- `playwright/.hero-info.mjs`
- `playwright/.home-8d1r.mjs`
- `playwright/.perf-diagnosis.mjs`
- `playwright/.perf-probe.mjs`
- `playwright/.scroll-probe.mjs`
- `playwright/.states-reset.mjs`
- `public/destination/andaman-and-nicobar-islands/.gitkeep`
- `public/destination/andhra-pradesh/.gitkeep`
- `public/destination/arunachal-pradesh/.gitkeep`
- `public/destination/assam/.gitkeep`
- `public/destination/bihar/.gitkeep`
- `public/destination/chandigarh/.gitkeep`
- `public/destination/chhattisgarh/.gitkeep`
- `public/destination/dadra-and-nagar-haveli-and-daman-and-diu/.gitkeep`
- `public/destination/delhi/.gitkeep`
- `public/destination/goa/.gitkeep`
- `public/destination/gujarat/.gitkeep`
- `public/destination/haryana/.gitkeep`
- `public/destination/himachal-pradesh/.gitkeep`
- `public/destination/jammu-and-kashmir/.gitkeep`
- `public/destination/jharkhand/.gitkeep`
- `public/destination/karnataka/.gitkeep`
- `public/destination/lakshadweep/.gitkeep`
- `public/destination/madhya-pradesh/.gitkeep`
- `public/destination/maharashtra/.gitkeep`
- `public/destination/manipur/.gitkeep`
- `public/destination/mizoram/.gitkeep`
- `public/destination/nagaland/.gitkeep`
- `public/destination/odisha/.gitkeep`
- `public/destination/puducherry/.gitkeep`
- `public/destination/punjab/.gitkeep`
- `public/destination/rajasthan/.gitkeep`
- `public/destination/sikkim/.gitkeep`
- `public/destination/tamil-nadu/.gitkeep`
- `public/destination/telangana/.gitkeep`
- `public/destination/tripura/.gitkeep`
- `public/destination/uttar-pradesh/.gitkeep`
- `public/destination/uttarakhand/.gitkeep`
- `public/destination/west-bengal/.gitkeep`
- `app/_hero-lab/HeroMotionLab.tsx`
- `app/_hero-lab/page.tsx`
- `scripts/explore-lab/check.mjs`
- `scripts/explore-lab/lab.css`
- `scripts/explore-lab/lab.js`
- `scripts/explore-lab/server.ts`

The optional stabilization probe was actively referenced by the manual production runner. It moved with that runner instead of being retired.

## Scoped cache cleanup

| Verified class | Entries | Bytes reclaimed |
| --- | ---: | ---: |
| Generated Next.js distribution | 8 | 1,457,242,298 |
| Byte-identical archived Commons cache blob | 27 | 159,088,651 |

The actual safe cleanup was smaller than the investigation estimate. Review screenshots, source exports, historical bundles, font copies, diagnostic findings, active build directories and unmatched Commons blobs were preserved. Only archived-identical Commons binaries and verified inactive build copies were removed. Generated production output was rebuilt. See the local cleanup manifests and inventories for absolute paths, byte totals and before/after counts.

## Validation

Both production builds generated 82/82 routes. The before and after prerender route lists are byte-identical. The normalized snapshot includes all ordered destination records, region records, the image registry and sitemap URLs. Its SHA-256 is AF82813EDDD386F816ED96F18F0A102816D877CD9963563B1EEF17370BE6F73D on both sides. It contains 36 published destinations, zero drafts, 36 monographs, 404 regional chapters and 76 sitemap URLs. The audits passed for 936 facts, 530 cleared photographs, 36 published destinations and the empty Phase 11A film registry. Credits synchronization reported 530 unchanged and zero missing.

The photograph comparison reproduced all original and public photograph digests and the two registry and credits digests, for 1,070 matching SHA-256 entries. The three recovery bundle refs and sizes matched, and the bundles remain available. The archive for removed tracked files has SHA-256 3D68C2B57AFCD4244284C2B868F518CF9018A0DD11F4743AFF4291D8D4403ABD.

At 1440 × 900 and 390 × 844, 12 of 14 paired reference screenshots were pixel-identical. The remaining differences were confined to the Ladakh Atlas label as its existing 150 ms opacity transition settled. The label reached opacity 1 on both final viewports. The Atlas stylesheet is byte-identical. No CSS bytes were added to the emitted static chunks (135,874 bytes before and after). Total emitted JS grew from 1,201,626 to 1,201,642 bytes. These are raw build totals, not per-route transfer measurements.

TypeScript, ESLint and the full unit suite passed. The retired Hero Lab accounts for the resolved lint warning. A separate seed fixture appended one draft module and linked it to its state, then skipped that entry on a repeat run.

The complete production Playwright suite passed 113/113 in 5.4 minutes. Coverage includes the nine established viewport sizes, all 36 regional routes, both Living Atlas lenses and their 72 marker targets, protected home interactions, gallery and navigation behavior, and no-JavaScript regional hero rendering. The local log is `.cache/phase10-5/e2e.log`.

The cleanup manifest records 1,616,330,949 bytes removed. Inventory snapshots excluding .git measured 93,292 files and 12,108,798,374 bytes before, and 91,327 files and 10,958,578,050 bytes after both builds regenerated output and while browser evidence was being collected. Retained review files, unmatched Commons binaries, authorized font assets and recovery snapshots explain the difference from the investigation’s estimate. The inventory is an observed workspace sample, not an estimate of permanent disk savings.

The local production preview on `http://127.0.0.1:3353/` returned HTTP 200 for Home, Explore, Living Atlas, Ladakh and Kerala. The pre-existing physical-device, manual assistive-technology and deployment gates remain outside this structural validation.

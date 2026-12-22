# Repository structure

| Area | Responsibility |
| --- | --- |
| `app/` | Next.js App Router pages, route styles, metadata, local fonts and publication entry points |
| `components/` | Feature and shared UI, including motion lifecycle and route choreography under `motion/` |
| `data/`, `lib/` | Publication and image registries, regional facts and records, shared content and motion utilities |
| `public/`, `_originals/`, `_quarantine/` | Served assets, retained source material and quarantined acquisitions |
| `scripts/` | Wikimedia acquisition, asset processing, audits, credits reconciliation and unit harnesses |
| `playwright/` | Production browser tests, with local artifacts outside the versioned documentation tree |
| `app/_hero-lab/`, `scripts/explore-lab/` | Experimental code, separate from approved production routes |
| `.cache/`, `.next/` | Local evidence, preview distributions and generated build output |
| `docs/` | Architecture, roadmap, phase progress, research and historical reviews |

Before organization, historical documentation shared the root with the framework configuration. The root now retains the README, agent instructions and living project context. Existing code, import paths, routing, CSS order, assets and tooling stay in their established locations. Local evidence links may require the original artifact directories.

## Local commands

Use `npm run dev` for development. `npm run build` runs publication, fact and image audits before creating the default production distribution. Set `DZONGA_LOCAL_DIST=1` for the isolated distribution and use the same setting for `npm run start`. See [browser QA](../../playwright/README.md) for the regression workflow.

## Future ecosystem boundaries

Phase 11 centralizes film records in `data/films.ts`. Film audit and tests sit in `scripts/`; the allowlisted embed URL helper is in `lib/film-providers.ts`. Existing destination, region and image registries remain the owners of geographic content and cleared covers. See the [documentary rights policy](../operations/DOCUMENTARY_RIGHTS_POLICY.md).

Keep the App Router as the delivery layer. When approved, add cohesive route families and colocated feature components for accounts and traveller profiles, editorial and documentary publishing, community stories and photography, social interactions, groups and messaging, travel planning, the Digital Travel Passport, and Personal Living Atlas. Keep authorization, moderation, privacy, persistence and the AI travel companion's server-side orchestration behind explicit server-side boundaries. Share presentation through existing components only when the same contract fits. The [ecosystem roadmap](../roadmap/PHASE_12_ECOSYSTEM_EXPANSION_ROADMAP.md) defines sequencing.

Design a future media boundary around originals, provenance, attribution, renditions and delivery. External storage is a future architecture decision. The current local asset paths and credits workflow remain the source of truth.

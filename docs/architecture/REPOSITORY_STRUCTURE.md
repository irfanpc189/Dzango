# Repository structure

| Area | Responsibility |
| --- | --- |
| `app/` | Next.js App Router pages, metadata, local fonts, shared styles under `styles/` and route-local Atlas styles |
| `components/features/`, `components/ui/` | Feature-specific layouts and shared presentation, including navigation, images and accessible editorial primitives |
| `components/motion/`, `lib/motion/` | React motion boundary and shared motion hooks, tokens and lifecycle utilities |
| `data/destinations/`, `data/regions/`, `data/atlas/` | Ordered destination catalogue, regional monographs and Atlas records |
| `data/`, `lib/` | Image and film registries, acquisition manifests and shared utilities |
| `public/`, `_originals/`, `_quarantine/` | Served assets, retained source material and quarantined acquisitions |
| `scripts/{audits,credits,fonts,media,tests}/` | Content audits, credits reconciliation, font provisioning, acquisition and test entry points. Shared helpers live in `scripts/lib/`. |
| `playwright/specs/` | Production browser specs. Local artifacts stay under `playwright/.artifacts/`. |
| `.cache/`, `.next/` | Local evidence, preview distributions and generated build output |
| `docs/` | Architecture, roadmap, phase progress, research and historical reviews |

The root retains the README, agent instructions, project context, credits ledger and framework configuration. The destination compatibility entry point preserves existing imports. CSS remains in its established cascade order. The Hero Lab and Explore Lab are recoverable at `026e67d` and in the verified local archive. Historical documents can still name retired paths. [Movement matrix and preservation evidence](../reviews/PHASE_10_5_ARCHITECTURE_REVIEW.md)

## Local commands

Use `npm run dev` for development. `npm run build` runs publication, fact and image audits before creating the default production distribution. Set `DZONGA_LOCAL_DIST=1` for the isolated distribution and use the same setting for `npm run start`. See [browser QA](../../playwright/README.md) for the regression workflow.

## Future ecosystem boundaries

Phase 11 centralizes film records in `data/films.ts`, derived public views in `lib/films-view.ts`, and the dedicated **India in Motion** archive at `app/films/page.tsx` (`components/features/films/`). The film audit (`scripts/audits/audit-films.ts`) and read-only health check (`scripts/audits/check-films-health.ts`) sit in `scripts/audits/`, test fixtures sit in `scripts/tests/`, and the allowlisted embed URL helper sits in `lib/film-providers.ts`. Existing registries remain the owners of geographic content and cleared covers. See the [documentary rights policy](../operations/DOCUMENTARY_RIGHTS_POLICY.md) and [maintenance workflow](../operations/DOCUMENTARY_MAINTENANCE.md).

Keep the App Router as the delivery layer. When approved, add cohesive route families and colocated feature components for accounts and traveller profiles, editorial and documentary publishing, community stories and photography, social interactions, groups and messaging, travel planning, the Digital Travel Passport, and Personal Living Atlas. Keep authorization, moderation, privacy, persistence and the AI travel companion's server-side orchestration behind explicit server-side boundaries. Share presentation through existing components only when the same contract fits. The [ecosystem roadmap](../roadmap/PHASE_12_ECOSYSTEM_EXPANSION_ROADMAP.md) defines sequencing.

Design a future media boundary around originals, provenance, attribution, renditions and delivery. External storage is a future architecture decision. The current local asset paths and credits workflow remain the source of truth.

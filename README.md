# DZÖNGA

DZÖNGA is an immersive digital atlas of India. Start with the [documentation index](docs/README.md), [project context](DZONGA_PROJECT_CONTEXT.md) and [agent instructions](AGENTS.md). The [repository map](docs/architecture/REPOSITORY_STRUCTURE.md) identifies the production boundaries and local development commands.

Destination chapters live in `data/destinations/`, in their established catalogue order. Regional monographs live in `data/regions/`. Use `npm run build` to run the content and film audits and build the production preview. Use `npm test` for unit checks and `npm run test:e2e` against a running local production preview. The root `image-credits.csv` remains the photography ledger.

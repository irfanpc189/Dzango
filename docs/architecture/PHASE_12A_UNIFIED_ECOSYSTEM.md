# Phase 12A — Unified ecosystem architecture

**Status:** Refined in 12A.R for explicit owner approval. Phase 11 is owner-closed with its recorded limitations. The protected production baseline is `70206f8bc4efccfbb2f9cfa65d90b39a7b2576e9` on `main`. [Production](https://dzonga-five-treasures-infinite-indi.vercel.app/) · [Phase 11 review](../reviews/PHASE_11J_FINAL_CINEMATIC_EXPERIENCE_REVIEW.md)

## Product and domain map

Discover, Community, Experiences, Marketplace, Memories, Contribute, Plan and Connect are equal pillars. Knowledge × Modern Design × Storytelling × Motion × Immersion are equally mandatory across them. Every pillar receives its own safety owner, accessibility and performance tests, and editorial and motion review. Technical sequencing is described in the [roadmap](../roadmap/PHASE_12_ECOSYSTEM_EXPANSION_ROADMAP.md).

| Pillar | Domain and connections | Experience and operating contract |
| --- | --- | --- |
| Discover | Editorial, Place, Search, Films and Calendar. Browse verified guides, travel logistics, Voices, Time Travel and responsibly curated Hidden India. | Preserve Explore, States, the public Atlas and screening. Date sourced travel advice. Geography and licensing disambiguate a story, a provider listing and a review. Keep sensitive sites coarse or omitted. |
| Community | Publishing, Social, Groups and Trust. Follow, save, review, vote, discuss, collaborate and discover. | Chapter-like reading and readable editorial provenance. Respect block, audience and authorship on direct links, feeds and attachments. Fast text-first feeds, little motion on controls. |
| Experiences | Organiser Studio, Event, Ticketing and Commerce. Search concerts, camps, trips, sport and cultural sessions. | Photograph-led listings with clear organiser, dates, prerequisites, capacity, total cost and cancellation. Stable checkout and accessible QR alternative. |
| Marketplace | Stays, Guides, Rentals, Local Businesses, Creator Services and Commerce. | Use service-specific availability and evidence. Present coverage, price, handover, condition, licensing and host responsibilities next to booking. Avoid layout shifts on prices. |
| Memories | Journey, Album, Passport, Personal/Group Atlas, Timeline, Replay and Challenges. | Scrapbook and shareable stories with optional motion, captioned photos and accessible route summaries. Precision defaults to private. Passport is a souvenir. |
| Contribute | Publishing, Volunteer, Host verification, Media and Moderation. | Clear provenance, rights and working expectations. Review processes work with keyboard and text, drafts save without animation blocking. |
| Plan | Journey, Costs, Inventory, Buddies, Companion and Offline. | One itinerary holds scoped references, schedules and obligations. Meaningful journey transitions respect history, reduced motion and native scroll. Show stale offline and advisory data explicitly. |
| Connect | Messaging, Notifications, Social graph, Groups and Trust. | Reader-focused conversation, opt-in presence, controlled previews, unread state and predictable focus. Never disclose hidden group or location context in notification payloads. |

Nationwide place identifiers support 28 states, eight union territories, districts, localities, attractions and venues. Use stable editorial IDs, aliases and local-script names, map precision policy and authoritative boundaries with provenance. Use IANA time zones, UTC instants, local event times, integer INR paise, localized formatters and explicit translation provenance. Scope filters and rollout eligibility independently of the geography model. Preserve 36 destinations, 36 monographs, 404 chapters, 936 facts, 541 photos and 60 films, plus the introduction, Five Treasures, approved layout, typography, motion, Atlas 2D and image continuity.

## System and module boundaries

```mermaid
flowchart LR
  Web["Next.js on Vercel"] --> API["NestJS modular monolith"]
  Web --> Editorial["Existing editorial registries and approved media"]
  API --> PG["Private PostgreSQL"]
  PG --> Worker["Outbox workers"]
  Worker --> Stores["Private media and provider adapters"]
  Worker --> Reads["Scoped search and notification projections"]
  API --> Pay["Hosted checkout"]
  Pay --> API
  API -. "12G onward" .-> Realtime["Socket.IO and durable message replay"]
```

Keep public editorial pages static and independent of the ecosystem backend. Import a versioned read projection of place IDs and published editorial references through a reproducible job, use stable IDs across slug redirects and keep provenance and publication gates in existing registries. New pages use the established visual and component vocabulary. A signed-in service outage must leave public editorial pages usable. Use a narrow same-origin Next server façade for browser account/API calls, no shared cache for authenticated responses. The Nest API owns validation and authorization, and external webhooks reach a separate allowlisted ingress path. Establish the session cookie contract and propagation in 12C before choosing a final custom-domain topology. Keep direct browser WebSocket origins explicit and validate current membership at subscribe, send and replay.

Each module owns its writes, schema and authorization policies. Controllers call application services, services depend on domain contracts, adapters implement those contracts. Cross-module use goes through service interfaces or committed events. Booking and Inventory may join a documented transaction through owned interfaces, while provider calls never run inside the transaction. Publish via transactional outbox and idempotent consumers. Shared media, search, financial ledger, communications, notification preferences, audit, safety and UI primitives carry references and scoped permissions. They do not create global read access. Audit events store actor ID, action, object ref, outcome and correlation ID, with redacted payloads. Platform analytics consume consent-aware, minimized events with classified dimensions. Extract media workers, search or socket gateways only if measured load, isolation or release cadence justifies it.

## Connected user journeys

1. A reader discovers Araku through a dated editorial guide, saves a place to a private shared itinerary, invites friends, finds a verified workshop and reserves seats. Tickets and host policy are attached as references. After attended check-in, a participant can submit a labelled review and choose which photos enter the group scrapbook.
2. A traveller uses Weekend Radar and accessibility filters, books a host stay and separately reserves a camera. Each supplies its own availability, deposit and cancellation policy. Offline plans cache minimum details. Refunds and availability remain server-authoritative. Pickup, return and condition evidence remain restricted to participants and authorised staff.
3. A volunteer reads a sourced conservation story, applies to a verified host, accepts agreed dates and safeguarding terms, and discusses arrangements in a membership-scoped conversation. The approved application can become an itinerary stop and a private Passport memory. Applications use neither ticket inventory nor payment checkout.
4. An artisan and photographer co-author a Voices story with separate credits. Moderators can review a reported item without reading unrelated private work. Featured creator services, collaborative albums and archived photographs retain distinct licence grants. A shared trip can be replayed without exposing exact location or people who declined sharing.

## Repository and ownership

Keep the current repository and the entire Next.js app at the root. The paths below are proposed for **12FND or later**, with independent npm lockfiles and CI commands. Root Vercel builds continue to use the existing frontend manifest. Explicitly scope root Next TypeScript and lint to the existing frontend and intended contract consumers, and build/lint the two additions independently. Keep backend files outside the Next module graph and frontend bundle.

```text
C:/dev/DZONGA/
  app/                         existing Next.js routes and public editorial experience
    api/ecosystem/[...path]/route.ts  future allowlisted same-origin façade
  components/  data/  lib/     existing UI, editorial sources and frontend adapters
  services/
    api/                       NestJS package, private OCI image and API CI
      src/
        main.ts                HTTP bootstrap
        worker.ts              optional same-image worker entry point
        modules/<domain>/      controller, application, domain and adapter boundaries
        platform/              DB pool, telemetry, jobs and provider integration infrastructure
      db/migrations/           ordered SQL migrations with one release owner
      test/                    contract, DB, isolation and recovery fixtures
  packages/contracts/          versioned OpenAPI source and generated frontend types
  ops/local/compose.yaml       isolated local API and PostgreSQL
  docs/                        architecture, roadmap and decisions
```

Use these initial module directories as capabilities arrive: `identity`, `geography`, `editorial-projection`, `publishing`, `media`, `social`, `groups`, `messaging`, `journeys`, `providers`, `experiences`, `inventory`, `commerce`, `volunteering`, `marketplace`, `memories`, `discovery`, `notifications` and `trust`. Commerce owns payments, refunds and ledger. Inventory owns allocation invariants. Marketplace uses separate stay, guide, rental and creator-service aggregates. Trust owns case permissions and audit policy. Assign a maintainer for contracts and one migration release owner. Domain modules propose DDL for their own schemas, the API migration owner reviews cross-schema constraints and orders releases. A separate privileged migration job applies versions once. Auth SQL generated by a library is reviewed into that sequence. Runtime API and workers have no DDL grants.

OpenAPI and generated client types are the frontend/backend boundary. CI validates the spec, detects breaking changes and stale generated types, and tests route contracts from both packages. Do not share persistence types, business services, cookies, environment secrets or provider DTOs with frontend code. The browser façade forwards an explicit method/path/media-type allowlist, uses an approved origin and session contract, and never forwards arbitrary upstream URLs, private cache responses or provider webhooks. Public editorial routes never fetch ecosystem data during build or request and render through the current static path during an outage.

## Proposed technology and adoption triggers

Cost categories and illustrative load budgets are in [Operations and media](PHASE_12A_OPERATIONS_AND_MEDIA.md). These are proposed choices, with a vendor commitment held for owner review.

| Technology | Use and timing | Trade-offs, operations and portability |
| --- | --- | --- |
| NestJS | One TypeScript API, explicit modules, OpenAPI, domain isolation. Begin in the private 12FND milestone before identity. | More framework conventions than a small HTTP service. Central guards and validated DTOs help consistency, while business authorization remains service-level. Low license cost. Keep models independent of decorators for extraction. [Modules](https://docs.nestjs.com/modules) |
| PostgreSQL and PostGIS | PostgreSQL system of record from first slice. Enable PostGIS when spatial search requires geography GiST indexes and distance queries. | Constraints, transactions and indexed search reduce moving parts. SRIDs, large geographic queries and extension upgrades need fixtures and limits. Portable SQL and logical exports. Managed DB costs more than self-hosting but reduces patch, recovery and failover burden. [PostGIS distance queries](https://postgis.net/docs/ST_DWithin.html) · [RDS PostGIS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Appendix.PostgreSQL.CommonDBATasks.PostGIS.html) |
| Kysely and pg | Recommend typed SQL and reviewed SQL migrations. Prisma is productive for CRUD, but advanced exclusions, spatial/index policies and financial constraints still require SQL and a single migration owner. | Typed queries plus explicit PostgreSQL semantics at the cost of schema typing and SQL skills. Bind parameters, restrict raw SQL in review, test against real PostgreSQL. SQL and generated types ease migration. [Kysely](https://kysely.dev/docs/intro) · [Prisma advanced SQL](https://www.prisma.io/docs/orm/prisma-client/using-raw-sql/safeql) |
| Better Auth | Candidate for 12C sessions, verified email and MFA. Evaluate direct supported handler vs the community Nest integration, session invalidation, mail abuse and release policy. Compare a managed identity vendor only if recovery/MFA operations cannot be staffed. | Self-managed identity saves per-MAU fees but has higher security burden. Keep account IDs separate from auth subjects and use provider-independent claims. Library changes may require reauthentication or safe credential migration. [Integration](https://better-auth.com/docs/integrations/nestjs) |
| Socket.IO | At 12G, a single API instance with authenticated rooms and persisted history. | Connection and room fanout add resource load. Recovery uses DB cursors and membership rechecks. Redis adapter only for multiple instances, evaluate sticky routing when polling enabled and adapter limitations. Keep API replay portable. [Adapter](https://socket.io/docs/v4/redis-adapter/) |
| Redis/Valkey and BullMQ | Defer until shared coordination or sustained queue backlog. Start with PostgreSQL outbox and a bounded worker. Validate client/engine compatibility and licensing before adoption. | Separate cache and reliable queues, dedicated private endpoints, TLS, ACLs, durable settings and no eviction for queues. Rebuild queues from DB outbox if moving providers. [Redis licences](https://redis.io/legal/licenses/) · [BullMQ production](https://docs.bullmq.io/guide/going-to-production) |
| Object storage and CDN | S3-compatible private/public separation from 12D. R2 candidate if residency and processing clear. Evaluate India-region S3 where location control is required. Keep public editorial Vercel delivery. | Object egress, cache behaviour, bucket policy, moderation and transform costs matter. Use independent object IDs and manifests, signed access plus derivative provenance, export through compatible interfaces. [R2 pricing](https://developers.cloudflare.com/r2/pricing/) · [Cloudflare Images](https://developers.cloudflare.com/images/pricing/) · [Vercel pricing](https://vercel.com/docs/pricing) |
| Docker and hosting | Compose for isolated local and CI data services. A small India-region VPS is a lean beta candidate only after recovery and operating checks. Managed containers and PostgreSQL are the upgrade path. | VPS patching and single-host recovery are operator-owned. Keep OCI images, SQL exports and open telemetry portable. Restrict runtime users, network routes and base-image versions. [Compose](https://docs.docker.com/compose/intro/compose-application-model/) · [Hosting comparison](PHASE_12A_OPERATIONS_AND_MEDIA.md#progressive-infrastructure) |

## Proposed API contract

JSON REST under `/api/v1`, documented OpenAPI and contract tests against the Next client. Validate exact input DTOs, lengths, enums, ISO dates, upload intents, and capacity and price versions server-side. Responses expose allowlisted projections, opaque stable IDs, timestamps and explicit versions. Use RFC 9457 problem responses with stable application codes and correlation IDs. Return 404 where revealing an object is itself sensitive, 409 for stale writes, inventory conflicts or non-matching reuse of a request key, and 429 with retry guidance. Use bounded cursor pagination with stable sort keys plus ID and scope-bound continuations. Start with PostgreSQL lexical/trigram and place filters, test Indian scripts and transliterations before advancing ranking, and enforce visibility on every read and hydration. External indexing may receive approved public records only.

Mutations such as booking, refund and notifications use operation-scoped idempotency. Require a key plus a normalized request fingerprint, replay the same result, reject a different request, persist alongside the resulting command and never treat client results as payment state. Verify webhook signatures on the original bytes using provider-approved code, enforce supported time/replay semantics, store unique provider event IDs, and acknowledge after durable capture. Process asynchronously with semantic deduplication, bounded retries, a dead-letter queue, reviewed replays and reconciliation. Channels use scoped IDs and monotonic conversation sequence. SSE or sockets can announce update availability, while authoritative state is retrieved from the API. Notifications fan out from committed events to in-app, email and optional SMS via preferences, deduplication and generic message text. Consent and blocking suppress discovery and communication at send and read time.

## Test and extraction requirements

Unit-test invariants and policy decisions. Integrate with real PostgreSQL and feature-matched extensions. Test races, retries, permission matrix, multi-lingual search, audit redaction, media quarantine, restore and replay. Run browser contract, reduced-motion, keyboard, fallback and baseline parity tests before enabling any change publicly. Maintain release telemetry by module and allow migration by public API/event contracts when repeated saturation or blast radius justifies extraction. Test continued access to the editorial site with the API deliberately unavailable.

Next, review the [logical data and commerce design](PHASE_12A_DATA_AND_COMMERCE.md), [trust architecture](../security/PHASE_12A_TRUST_AND_PRIVACY.md) and [decision register](../phases/PHASE_12A_PROGRESS.md).


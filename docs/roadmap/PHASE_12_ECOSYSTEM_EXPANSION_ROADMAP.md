# DZÖNGA — Phase 12 Ecosystem Expansion Roadmap

Phase 11 is owner-closed with documented limitations. **Phase 12A, 12A.R, 12A.1 (Deep Forest), and 12A.1R (spatial efficiency & editorial scroll corrections) are formally owner-approved and checkpointed locally on `main` (2026-12-26).** Discover, Community, Experiences, Marketplace, Memories, Contribute, Plan and Connect carry the same quality and security obligations. Each applies Knowledge × Modern Design × Storytelling × Motion × Immersion. Numbering identifies workstreams. The dependency graph determines build order, and public availability follows separate operational and owner approval. [Architecture](../architecture/PHASE_12A_UNIFIED_ECOSYSTEM.md)

## Subphase gates

Each row specifies its objective, dependencies, scope, recommended AI effort, distinctive security control, acceptance test and performance gate. Every row inherits the following **stop condition and owner gate**. Stop with isolated evidence that its scope and acceptance tests pass, or record verified blockers. Owner approves that subphase before publication or moving past its agreed review boundary. All rows require keyboard, focus, reduced motion, responsive and protected-route checks, plus applicable authorization, redaction, privacy and accessibility tests. Measure p95 API latency ≤250 ms in region for ordinary new reads unless a documented exception is approved. Preserve existing journey and page baselines, and use the separately measured Phase 13 render, media and field objectives. [Validation budgets and environments](../architecture/PHASE_12A_OPERATIONS_AND_MEDIA.md)

| Phase and effort | Objective, dependencies and scope | Security, acceptance tests and performance |
| --- | --- | --- |
| 12A High *(approved)* | Architecture, schema and transactions, governance, cost, design protection, release and decision register. Starts from Phase 11. | Reconcile all pillars, constraints, legal blockers, dependency paths and pricing assumptions. Documentation diff approved & checkpointed. |
| 12A.R Medium *(approved)* | Final architecture refinement following 12A. Confirm repository boundaries, affordability and decision timing. | Verify roadmap and diagram agreement, documentation links, provider pricing and scope. Owner-approved & checkpointed. |
| 12A.1 Medium *(approved)* | Deep Forest colour refinement after 12A.R architecture approval and separate owner approval. | Palette-only diffs, WCAG contrast across real sections/states, screenshot parity for layout/type/motion at nine sizes and no render-budget regression. Owner-approved & checkpointed. |
| 12A.1R Medium *(approved)* | Spatial efficiency & editorial scroll corrections: sticky Explore filter sidebar, empty-results cap, quick-facts track fit, section-contained sticky editorial headings, and States reader selector. | 702-visit sweeps, 3,888 editorial composition checks, `132 passed, 7 skipped` default Playwright + `16 passed, 3 skipped` opt-in review. Owner-approved & checkpointed. |
| 12FND Medium *(next after live verify)* | Private engineering foundation after Phase 12A production deployment verification and owner start instruction. Add isolated NestJS, PostgreSQL, Kysely/pg, versioned contracts and Docker workflows. | Local-only startup from clean source, synthetic fixtures, API liveness, reproducible schema flow, backup/restore and editorial outage independence. Pin supported patched Node, test connection limits and log redaction. Stop before creating real identities. |
| 12B Medium | Verified travel guides and journal, Voices of India, Time Travel, Hidden India, calendar, travel films. Work after 12A.R architecture approval, independently of palette and backend. Includes transport, stays, food, budgets, seasons, permits, etiquette and accessibility. | Source freshness, claim-level review, rights/consent and sensitive sites. Test labels, links, dates and offline-ready provenance. Render with current editorial budgets. |
| 12C High | Identity, registration, usernames, profiles, cover/photo placeholders, languages, interests, travel history, selective sharing, settings, consent, export/deletion. After 12FND acceptance and owner approval. Full cover/photo uploads activate after 12D media clearance. | Verify the candidate auth integration, MFA/recovery/session tests, private projections and deletion. Rate-limit authentication and test resource bounds while public routes remain independent. |
| 12D High | UGC stories, rich text, drafts, photography, albums, content provenance, credited collaborative publication. After 12C, with sharing extended by 12F. | Upload quarantine, licence and edit permissions, moderation and takedown. Test hostile files and sanitized render. Keep derivative delivery and fast reading under media budgets. |
| 12E High | Reactions, replies, ratings, reviews, helpful votes, bookmarks, collections, following, feeds, discovery, notifications and challenge discoverability. After 12C/D and use B content as applicable. | Blocking filters all read paths, report abuse, review provenance, notification choices. Test bounded cursor and fast list loads. |
| 12F High | Public/private/invite-only groups and travel clubs, profiles, roles, invitations, group stories, albums, planning and polls. After 12C/D. | Test invitation expiry, member departure, cross-group denial and contributor ownership. Bound group lists and fanout work. Group Atlas lands in Q. |
| 12G High | DM, group chat, channels, destination and trip discussions, replies, attachments, reactions, pins, unread and preferences. After 12C/E/F, with trip channels integrating once H is available. | Privileged access policy, blocking/reporting, retention, encryption disclosure. Test reconnect/resume, ordering and revocation under load, target visible delivery p95 ≤1s in-region in beta. |
| 12H High | Shared and personal plans, dates, routes, schedules, budgets, expenses, checklists, wishlists, travel requests, location sharing and votes. After 12C/F. | Consent purpose and expiry, trip visibility and money split invariants. Test races, conflicts, history and revocation, keep plans promptly navigable on mobile. |
| 12I High | Opt-in travel buddy matching with language, interest, dates and budget preferences. After 12C/G/H and safeguarding decision. | Distance fuzzing, allowlisted audience, reporting, blocking, age and abuse gates. Test privacy across contact and discovery. Cap recommendation query cost. |
| 12J High | Organiser Studio onboarding, verification, experience and inventory drafts, attendees, QR/check-in, analytics, refunds, settlements, disputes and compliance. After 12C/D, synchronize fulfilment and financial panels with K/L. | Scope venues, staff and financial grants. Test fake onboarding, audit, accessible check-in and bulk scan latency. Keep drafts private until K/L gates. |
| 12K High | Experiences and events nationwide including trips, stranger camps, backpacking, camping, nightlife, concerts/DJs, festivals, meetups, workshops, sport, wellness, food/culture and lawful custom categories. Weekend Radar, last-minute, budget, women-only events, clubs, group rides, photography walks, workations and waitlists. After 12B/E/J. | Review recurring sessions, participation, legal age and safety, private listing visibility and organiser restrictions. Test search, capacity display and policy. Pay/ticket flows wait for L. |
| 12L High | Shared bookings, free/paid tickets, pricing/discounts, capacity, policies, checkout, payments, QR, refunds, chargebacks, settlements, support and compliant gifting. After J/K and provider/legal/owner approval. | Idempotency, signed webhooks, race tests, refunds and reconciliation. Test load and failure paths, bounded holds and p95 booking responses, provider wait accounted separately. |
| 12M High | Nationwide volunteering and work exchange for NGOs, hostels, farms, conservation, cultural/community projects, education, animal welfare, events and skilled roles. After 12C/D and relevant J verification interfaces. | Verify qualified host, safeguards, consent, approvals, hours and meals/stay terms. Test approval concurrency and accessible application. Separate from L commerce even if another service is purchased. |
| 12N High | Social stays, hostels, homestays, treehouses, campsites, local guides, availability, bookings, reviews and Host Dashboard. After 12C/E/J/L as applicable. | Host licensing, confirmation, consumer rights and participant data scope. Overlap tests for nights and slots, bounded availability queries. |
| 12O High | Rentals for camping/trekking, mobility, cameras, adventure/watersport, accessories, event gear, winter clothing and lawful custom categories. Hour/day/week pricing, condition evidence, pickup/delivery, deposits, extensions, disputes, return and settlement. Add lawful ride coordination, local businesses, restaurants and artisans. After 12H/J/L, with verification controls from N as applicable. | State-specific legal/insurance checks, no unauthorized ride or transport brokerage. Test conflicting allocations, extensions, claims and cancellations. Page stock and bound date window loads. |
| 12P High | Creators and services, writer/photographer/filmmaker portfolios, booking and collaboration. After 12D/F and L where paid. | Rights, licences, attribution, client contracts and scoped access. Test draft/portfolio and service contract boundaries. Optimize media without automatic autoplay or eager uploads. |
| 12Q High | Personal and Group Living Atlas, private geography and group travel archive. After 12F/H and existing public map. | Explicit granular sharing and suppression of sensitive points. Privacy tests on exports, zoom and API. Set geometry and interaction budgets, preserve public 2D design. |
| 12R Medium | Digital Travel Passport scrapbook with photos, dates, stamps, notes, friends, experiences and volunteer memories. After 12D/H/Q, optionally link to M/K. | Share preview, moderation, rights and consent, souvenir presentation. Keyboard and export fidelity, lazy media. |
| 12S High | Journey Timeline, Travel Replay, collaborative albums, India Exploration Challenges and personal travel archive. After 12D/E/H/Q/R. | Revocable audience, removal of precise locations and minors/sensitive details where applicable. Smooth reversible and static/touch paths, resource cleanup. |
| 12T High | Smart AI Travel Companion, verified grounding, personal/group itinerary assistance and personalised discovery. After 12B/H. Later read integrations with E/K and Memories require scoped, optional approval. | Cite dates and sources, abstain from unsupported availability/safety, protect group data and resist injection. Test bounded context, latency/cost, safe text fallback and explicit write confirmation. |
| 12U High | Offline guides, itineraries, emergency info, selected maps and notes. After 12B/H, optional T integration. | Map rights, sensitive fields opt-in, expiry, sign-out, conflict and clear stale labels. Test interrupted networks, cache limits, screen-reader and read-only fallback, no offline checkout. |
| 12V High | Complete cross-pillar journeys and creative immersion, admin console, Safety Centre, consent-based sharing, reporting, moderation, fraud and disputes, support, notifications, accessibility, multilingual coverage, analytics and approved insurance integrations. Prerequisites all preceding capabilities and operational readiness. | Security, moderation and restore rehearsal plus cross-pillar end-to-end, full physical/assistive and measured production review. Keep feature-specific safety gates active throughout rather than waiting for V. |

```mermaid
graph LR
  A["12A architecture"] --> AR["12A.R refinement"]
  AR --> Gate["Owner architecture approval"]
  Gate --> Palette["12A.1 colour-only review"]
  Palette --> FND["12FND private backend foundation"]
  Gate --> B["12B editorial"]
  FND --> C["12C identity"]
  C --> D["12D publishing"]
  C --> E["12E social"]
  D --> E
  C --> F["12F groups"]
  D --> F
  C --> G["12G messaging"]
  E --> G
  F --> G
  C --> H["12H planning"]
  F --> H
  C --> I["12I matching"]
  G --> I
  H --> I
  C --> J["12J organiser"]
  D --> J
  B --> K["12K events"]
  E --> K
  J --> K
  J --> L["12L commerce"]
  K --> L
  C --> M["12M volunteering"]
  D --> M
  J --> M
  C --> N["12N stays and guides"]
  E --> N
  J --> N
  L --> N
  H --> O["12O rentals and rides"]
  J --> O
  L --> O
  D --> P["12P creators"]
  F --> P
  L --> P
  F --> Q["12Q personal and group Atlas"]
  H --> Q
  D --> R["12R Passport"]
  H --> R
  Q --> R
  D --> S["12S replay"]
  E --> S
  H --> S
  Q --> S
  R --> S
  B --> T["12T AI"]
  H --> T
  B --> U["12U offline"]
  H --> U
  I --> V["12V ecosystem integration"]
  M --> V
  N --> V
  O --> V
  P --> V
  S --> V
  T --> V
  U --> V
```

The diagram shows required gates across the full scope of each phase. No edge is required for optional links such as trip chat from H, volunteer and event memories in R, or AI assistance in U. N supplies reusable verification for O where applicable. 12V depends on every completed workstream through the shown downstream gates. The order from colour review to 12FND is the owner review sequence and does not impose a technical dependency between colour and backend code.

## Release sequencing and later phases

Private testing may release modules separately against India-wide IDs and locality boundaries, with synthetic data before real onboarding. Broader availability requires staffing and service-specific compliance, end-to-end protections, demonstrated nationwide architecture and explicit approval. Live money, rides, precise location, public UGC and matching get independent gates. Later stages are **13** SEO, advanced media optimisation and performance, **14** final accessibility and QA, **15** final security hardening and production readiness, **16** public ecosystem launch and Awwwards submission. Security, accessibility and performance remain active in every phase. Full flight/rail/bus ticketing, food delivery and general e-commerce remain outside this mandate.

**12A.1 applied tokens (owner-approved):** Deep Forest primary `#172D26`, secondary `#203B32`, dark `#10221C`, Soft White `#F5F5F0`, muted `#B2C4B8`, interactive sage `#A8D5BA`, borders `#365347`, and control boundary `#839E90`. See [Deep Forest review](../reviews/PHASE_12A_1_DEEP_FOREST_REVIEW.md).

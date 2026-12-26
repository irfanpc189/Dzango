# Phase 12A — Logical PostgreSQL model and marketplace integrity

Design proposal. Keys ending in `_id` are foreign keys to the named entity except external and historical subject references explicitly noted. Every mutable aggregate has UTC timestamps, version and required owner or membership scope. UUID primary keys are opaque. Natural keys, scoped uniqueness and idempotency are enforced by PostgreSQL. Timestamps for windows use half-open ranges and local display zones. Select one geo source and licence per dataset before import.

12FND establishes the empty PostgreSQL migration lifecycle and a synthetic restore exercise. Identity DDL starts only after the 12C auth decision. NestJS owns transactional writes. Kysely/pg invokes parameterized queries, and one API release owner reviews and applies ordered PostgreSQL SQL migrations using a dedicated credential. CI checks clean installation, upgrade from the preceding version, rollback compatibility and portability to managed PostgreSQL. Keep generated auth schema under the same migration owner, with the library-specific subject identifier mapped to a stable DZÖNGA account ID. Public editorial registry entries remain the existing publication source of truth. [Repository ownership](PHASE_12A_UNIFIED_ECOSYSTEM.md#repository-and-ownership)

```mermaid
erDiagram
  ACCOUNT ||--|| PROFILE : owns
  ACCOUNT ||--o{ SESSION : holds
  ACCOUNT ||--o{ GROUP_MEMBER : joins
  TRAVEL_GROUP ||--o{ GROUP_MEMBER : contains
  TRAVEL_GROUP |o--o{ JOURNEY : shares
  JOURNEY ||--o{ ITINERARY_ITEM : includes
  JOURNEY ||--o{ EXPENSE : tracks
  JOURNEY ||--o{ MEMORY : records
  PLACE ||--o{ EDITORIAL_REF : anchors
  PLACE ||--o{ LISTING : anchors
  PROVIDER ||--o{ LISTING : supplies
  LISTING ||--o{ SESSION_INVENTORY : schedules
  LISTING ||--o{ BOOKING : reserves
  BOOKING ||--o{ PAYMENT_ATTEMPT : funded_by
  PAYMENT_ATTEMPT ||--o{ REFUND : returns
  VOLUNTEER_OPPORTUNITY ||--o{ APPLICATION : receives
  ACCOUNT ||--o{ STORY_CONTRIBUTOR : authors
  STORY ||--o{ STORY_CONTRIBUTOR : credits
  CONVERSATION ||--o{ MESSAGE : contains
  CONVERSATION ||--o{ CONVERSATION_MEMBER : scopes
  MEDIA_ASSET ||--o{ MEDIA_USE : licenses
  JOURNAL ||--|{ JOURNAL_LINE : balances
```

| Module | Logical relations, integrity and useful indexes |
| --- | --- |
| Identity | account(id PK, status), credential/provider_subject(account_id, issuer, subject UQ by issuer, subject), session(id PK, account_id, expires, revoked_at), profile(account_id PK, handle_ci UQ, visibility), profile_interest, profile_language, account_role(account_id, role scoped composite PK), consent_event(account_id, purpose, policy_revision, decision, at). Auth schema owned by 12C adapter. Index active sessions by account and expiry. |
| Place and editorial | place(id PK, parent_id self FK, kind, stable_code UQ, timezone, public_precision, source_ref), place_name(place_id, language, name, normalized_name), destination(id PK, primary_place_id, slug UQ), editorial_ref(id PK, stable_key UQ, type, revision, publish_state), editorial_place(editorial_ref_id, place_id PK pair). Maintain aliases with uniqueness per namespace, an acyclic hierarchy and place-indexed publication state. PostGIS geography point and separate permitted boundary geometry GiST with indexed within-distance query. Restricted coordinates live in a separate access-controlled table. |
| Media and authorship | media_asset(id PK, owner_account_id, upload_intent, object_version UQ, status, visibility), media_derivative(asset_id, preset, version PK), rights_record(id PK, asset_id, creator, source, licence, changes, consent_or_grant_ref), story(id PK, owner account or group with exclusive owner check, visibility, state), story_revision(story_id, revision PK), story_contributor(story_id, account_id PK pair, role, credit), scoped media-use junctions with typed FK targets and display order. No cross-user deduplication signal. |
| Social | follow and block pairs with self-edge checks, bookmark(collection_id, target FK or validated editorial ref), reaction(subject FK, actor_id, kind UQ tuple), comment(story_id, parent_id same-story composite FK, author_id), review(id PK, verified booking_id or declared editorial subject, author_id, rating with range check, experience status), helpful_vote(review_id, voter_id PK pair). Feed is a revocable projection, indexed by audience, time and ID. |
| Groups and messaging | travel_group(id PK, visibility), group_member(group_id, account_id PK pair, role, state), invite(token_digest UQ, group_id, expiry), conversation(id PK, kind, group/trip scope), conversation_member(conversation_id, account_id PK pair, read_seq, state), message(conversation_id, sequence PK pair, authored_by, reply_to, revision), typed attachment, reaction and pin tables. Direct conversations have a unique canonical pair and explicit admission. Ordered cursor, per-member visible history policy and membership checked on every operation. |
| Plans | journey(id PK, accountable owner XOR group, visibility), journey_member, itinerary_item(journey_id, owner-projected reference, date, position), route_leg, checklist, wishlist, poll, vote(poll_id, member_id UQ if single choice), expense(journey_id, payer_id, amount_minor, currency), expense_share(expense_id, party_id PK pair, share_minor), match_preference, match_consent and expiring journey_share(link token digest UQ, grant scope). Expense shares must sum to cost in a transaction. Personal spending records and settlement ledger are separate. |
| Providers and fulfilment | provider(id PK, org/host/creator kind, status), provider_staff(provider_id, account_id PK pair, role), verification(id PK protected reference), listing(id PK, provider_id, place_id, service_kind, publication state), versioned policy and price. Typed detail tables for experience/session/ticket tier, stay/unit/night, guide/slot, rental/unit/condition/terms, and creator service/slot. Listing scope ties all booking references to their provider. |
| Inventory and applications | session_inventory(session_id, tier_id PK pair, total/held/confirmed counts with capacity bounds), unit_reservation(unit_id, span, active state), booking(id PK, purchaser_id, provider_id, listing_id, policy_revision_id, price/currency snapshot), booking_item, booking_hold(expires_at, state), ticket(id PK, event/session FK, booking_item_id, token_digest UQ), volunteer_opportunity and application(unique applicant/opportunity, status, agreement_revision). Use range exclusion for active unit allocations and row-lock capacity counters for fungible seats and shared stock. |
| Finance | payment_attempt(id PK, booking_id, provider, external_payment_id UQ when known, amount, currency, status), webhook_inbox(provider, external_event_id PK pair), refund(id PK, attempt_id, business_key UQ, provider_ref UQ when known), settlement(provider, external_settlement_id PK pair), settlement_line, dispute, ledger_account, journal(id PK, source_event UQ), journal_line(journal_id, line_no PK pair, ledger_account_id, currency, signed_minor). Post balanced journals atomically, one currency per journal, reverse by posting compensating entries. |
| Memories and operations | memory(id PK, account or group owner, journey_id, privacy), passport_page, stamp, travel_replay, album and album_member, notification(recipient_id, event_key UQ pair, status), notification_preference, report, moderation_case, case_assignment, moderation_action, incident, audit_event, data_request and outbox. Private accesses log actor, case, purpose and result. Partial indexes support pending work and expiry. |

Use scoped compound FKs for parent/child links where cross-scope references would be invalid. Keep separate role-aware DB credentials for migrations, API, jobs and analytics. Evaluate RLS for sensitive schemas as defence in depth with transaction-local identity and connection-pool leakage tests. Grant direct object reads only through an authorized service. Audit events use restricted pseudonymous identifiers rather than cascading deletes of required evidence. [PostgreSQL ranges and exclusion constraints](https://www.postgresql.org/docs/current/rangetypes.html)

## Transaction boundaries

1. **Hold** validates current price, policy, date and audience. Lock authoritative counters in deterministic order, atomically check remaining capacity, create hold and outbox intent. For unit rentals and stays, an exclusion constraint rejects overlapping active windows for the same item. Expiry changes state under the same lock, because time passing alone cannot remove a constraint. Reject stale allocation commands, retry transient serialization conflicts within a bounded policy.
2. **Capture** follows verified provider state, currency and amount. Lock the booking and attempt, deduplicate both event and semantic financial action, and confirm allocation or create a refund resolution if money arrived after expiry. Restore allocated quantity once on cancellation. Do not resurrect expired holds. Keep ticket issue, inventory conversion, journal posting and outbox in the same transaction for the supported flow.
3. **Refund and payout** reserve remaining refundable principal under lock, including pending refunds. Version the approved policy and record immutable transitions. Reconcile gateway exports, provider fees, reversals, withheld funds, settlements and bank deposits using matched IDs and explicit discrepancy cases. Quarantine unknown or conflicting entries, alert finance. Never amend posted journal lines. Test duplicate, delayed and out-of-order events and concurrent refunds.
4. **Travel terms** store agreements and applied policy revision at approval. Volunteer approval claims a separate opportunity slot. A rented item's extension checks adjacent allocations before accepting payment. Separate actual damage documentation, dispute and resolution from the deposit decision. A host cannot confirm their own payout.

## State machines and policy boundaries

| Aggregate | Core transitions and guard |
| --- | --- |
| Bookings | Requested where approval is required → held → pending payment → confirmed → fulfilled. Hold can expire. Confirmed can enter cancellation, then cancelled after allocation and refund decisions. Free bookings skip payment and preserve capacity rules. Stays use allocated nights, guide and creator services use scheduled slots, all with policy snapshots. |
| Tickets | Issued → redeemed once per permitted admission via DB compare-and-set, or voided on valid cancellation. Long random scoped tokens contain no personal data. Staff scope limits redemption to the correct session, and manual check-in is available. Offline QR scanning requires separate replay-risk design. |
| Volunteer applications | Submitted → reviewing → offered → accepted → active → complete. Withdraw, reject or cancel under explicit terms. Verified host, eligibility, safeguarding and separate hours/accommodation/meal agreements. |
| Rentals | Reserved → active on pickup → returned → inspected → closed. Extensions re-enter availability check. Late, damage and dispute states create separately auditable claims. Deposits and insurance terms are explicitly gated. |
| Payments | Created → provider pending → verified captured, failed or expired. A dispute or chargeback is a separate case with related reversal journal. Initiation is never evidence of payment. |
| Refunds | Requested → approved → provider submitted → settled/failed. Partial refunds repeat with independent IDs and a cumulative bound. |
| Settlements | Pending → provider reported → reconciled → closed, with discrepancy and reversal paths. Only authorised finance roles can approve manual exception handling. |

## Provider model, retention and recovery

Propose provider-hosted checkout with regulated marketplace settlements to verified third-party providers. Compare Razorpay Route and Cashfree Easy Split for precise Indian authorisation and KYC, UPI refunds, deposits/authorization support, partial and post-settlement refunds, chargebacks, statements, payout controls, cost, support and exit exports. The signed commercial agreement must match the actual merchant model. DZÖNGA stores provider tokens and references, never raw card data. Internal ledger is accounting evidence and does not represent withdrawable user balances. Escrow, aggregation, deposits, commissions, gifting and payouts need explicit legal/provider and owner approval. [RBI Directions](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12896) · [Razorpay Route](https://razorpay.com/docs/api/payments/route) · [Cashfree Easy Split](https://www.cashfree.com/easy-split/split-payment-gateway/)

Migrations follow expand → dual-read or backfill → verify → contract in separate releases. Schema checks and restore rehearsals use isolated data. User deletion revokes sessions, unpublishes personal projections, deletes private assets and clears search, offline grants and notifications. Shared content and financial history follow explicit retention and contributor policy with minimization and legal holds. Keep point-in-time recovery plus encrypted logically portable exports and test restoring both generations. Restore into isolation, replay deletion tombstones, validate hashes and financial invariants before reopening traffic. [PostgreSQL continuous archiving](https://www.postgresql.org/docs/current/continuous-archiving.html) · [Trust and retention](../security/PHASE_12A_TRUST_AND_PRIVACY.md)


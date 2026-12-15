# Phase 9 + 10 · Regional research progress

South India (Tamil Nadu, Karnataka, Andhra Pradesh, Telangana, Puducherry) is secured on `main` at `0536313426579fa17861dbda79875328b7452c64` (`0536313`). Kerala’s owner-approved reference is checkpointed at `41b7af1a1b256b7601bb663446b94c34ff01836d`. The initial baseline was `438381f4e29d6b2f3cbddc3155c51b75996ab7ef`. The recovery bundle, binary diff and hash-verified copies of 30 inherited untracked files are under `.cache/phase9-10-recovery-20261214-173821/`.

| Batch | Regions | Status |
| --- | --- | --- |
| Reference | Kerala | Owner approved. Nine chapters, 27 sourced records and nine photographs (`41b7af1`) |
| South India expansion + photography enrichment | Tamil Nadu (9 photos), Karnataka (9), Andhra Pradesh (9), Telangana (10), Puducherry (9) | Ready for owner review (`0536313` base + uncommitted +29 photography enrichment). All 60 Playwright tests passed |
| Himalayan North 1 | Ladakh | Ready for owner review. Eleven chapters, 18 sourced records and nine cleared photographs (`+5` photos). All 60 Playwright tests passed |
| Himalayan North 2 | Jammu and Kashmir | Ready for owner review. Twelve chapters, 16 sourced records and ten cleared photographs (`+6` photos; mobile CLS `0.000189`). All 60 Playwright tests passed |
| Himalayan North 3 | Himachal Pradesh | Ready for owner review. Eleven chapters, 17 sourced records and nine cleared photographs (`+5` photos; mobile CLS `0.000189`). All 60 Playwright tests passed |
| Himalayan North 4 | Uttarakhand | Ready for owner review. Eleven chapters, 17 sourced records and nine cleared photographs (`+5` photos). All 60 Playwright tests passed |
| Himalayan North (Atlas plains/UT remaining) | Punjab, Chandigarh | Paired with mountain states in homepage Regional Atlas `"Himalayan North"` group; encyclopedia research pending |
| Western and central states | Chhattisgarh, Goa, Gujarat, Madhya Pradesh, Maharashtra, Rajasthan | Existing records only; encyclopedia research pending |
| Plains & Northern states | Haryana, Uttar Pradesh, Bihar, Jharkhand | Existing records only; encyclopedia research pending |
| Eastern states | Odisha, West Bengal | Existing records only; encyclopedia research pending |
| Northeastern states | Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura | Existing records only; encyclopedia research pending |
| Remaining union territories | Andaman and Nicobar Islands, Dadra and Nagar Haveli and Daman and Diu, Delhi, Lakshadweep | Existing records only; encyclopedia research pending |

**Owner-approved regions for Phase 9 + 10: 6 of 36** (10 of 36 integrated including 4 Himalayan North entries awaiting review). “Existing records only” refers to the encyclopedia rollout and includes regions that already have destination storytelling and verified material. Note: In the homepage Regional Atlas UI (`app/page.tsx`), `"Himalayan North"` displays Ladakh, Jammu and Kashmir, Himachal Pradesh, Uttarakhand, Punjab and Chandigarh together; `Punjab` and `Chandigarh` remain queued with the northern plains/UT research pass without altering UI grouping.

The [Kerala quality review](PHASE_9_10_KERALA_QUALITY_REVIEW.md) replaces the incomplete review screenshots with fully decoded captures. It records the Pattanam capture-timing diagnosis, scroll verification, editorial observations and remaining gaps across all 14 substantive categories.

## Kerala reference record

`data/regions/kerala.ts` is the claim-level record. Each paragraph carries an anchor, category, original prose, supporting source links and review date. The existing regional page renders it on the server using the regional editorial styles. Facts are counted by the existing facts audit. The image audit checks that a regional photograph is cleared, has a geographic association and caption, and does not reference photography tied to a draft destination.

| Coverage | First-pass evidence | Still open |
| --- | --- | --- |
| Identity, geography, climate, livelihoods | Forest Department physiography, departmental climate statistics, FAO Kuttanad, coastal fisheries and Wayanad agriculture | More coast and upland coverage, especially community-authored accounts |
| History and architecture | Pattanam archaeology, 1936 Travancore proclamation, 1956 state formation and Kochi’s Mattancherry Palace | Additional pre-modern chronology, social history and built heritage |
| Language, culture and festivals | 2011 Census C-16 district counts for Kasaragod and Thiruvananthapuram, SCERT Tulu research, North Malabar Theyyam and Onam | Further district and community voices, religious and secular observances |
| Cuisine, arts and textiles | Sadya, Malabar kitchens, Kutiyattam, Balaramapuram handloom and Kannur crafts | Culinary exchanges, wider food geography, music, dance and additional textile practices |
| Nature, places, experiences and responsible travel | Forest Department protected areas and Responsible Tourism Mission; field links between Alappuzha, Kochi and Periyar | Deeper conservation coverage, current operator/access checks, ecologically specific travel guidance |
| Documentary readiness and sources | Claim anchors and themes for future Kuttanad, handloom and performance research. Public references and dates. | Film selection and rights review belong to Phase 11. |

The authority mix includes the Kerala Forest Department, Kerala Department of Economics and Statistics, India Code, Census of India, FAO, UNESCO and Kerala Tourism. Tourism sources describe local practices and documented visitor programmes. Some geographic, cultural and culinary summaries can be strengthened further with community-authored material and scholarship.

## Photography

The six-photo reference uses one reused photograph and five newly cleared images. The two follow-up photographs document the Balaramapuram Handloom House and Periyar Lake. Review used Commons original-file metadata, visual contact sheets and the existing acquisition and binary checks. The lighthouse has a destination association. The regional images use the existing `regionSlug` workflow, and their credits appear on Kerala and Credits. The Handloom House image documents the cooperative and its textiles at the storefront. A photograph of work at a loom remains a separate gap. Sources and derivative details are in the [batch review](PHASE_9_10_ENCYCLOPEDIA_REVIEW.md#15-december-follow-up).

## Continuation

The coastal fishing pass added the 2016 census, the Chellanam dried-fish case and a credited Kovalam photograph. The batch follow-up recovered and verified the full-resolution original, retaining the disclosed derivative used on the website. It also added photographs of the Pattanam Excavation Museum and Wayanad tea growing. [Owner-review evidence](PHASE_9_10_ENCYCLOPEDIA_REVIEW.md#kerala-owner-review-candidate)

The South India photography enrichment and the Himalayan North batch (`ladakh` 9 photos, `jammu-and-kashmir` 10, `himachal-pradesh` 9, `uttarakhand` 9) are in the working tree awaiting owner review. The [Himalayan North review](PHASE_9_10_ENCYCLOPEDIA_REVIEW.md#himalayan-north-owner-review) lists sources, cleared originals under `_originals/phase9-10/`, resolved mobile CLS metrics (`.cache/phase9-10-north-owner-review/metrics.json`, 24 runs, 8 screenshots, `0` targeted axe violations), and final `60/60` Playwright validation (`.cache/phase9-10-north-enrich-e2e.log`). Site audits hold **377 audited facts** and **200 cleared photographs** (`0` errors). **Exact next action:** Owner review of both photography enrichment passes and mobile CLS fix before creating batch checkpoints; do not push or start the subsequent regional batch yet. Manual screen-reader, physical-device, field performance checks and Next.js security clearance remain open. The catalogue preserves three published destinations and 33 drafts.

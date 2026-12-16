# Phase 9 + 10 · Regional research progress

South India (Tamil Nadu, Karnataka, Andhra Pradesh, Telangana, Puducherry) is secured on `main` at `0536313426579fa17861dbda79875328b7452c64` (`0536313`). Kerala’s owner-approved reference is checkpointed at `41b7af1a1b256b7601bb663446b94c34ff01836d`. The initial baseline was `438381f4e29d6b2f3cbddc3155c51b75996ab7ef`. The recovery bundle, binary diff and hash-verified copies of 30 inherited untracked files are under `.cache/phase9-10-recovery-20261214-173821/`.

| Batch | Regions | Status |
| --- | --- | --- |
| Reference | Kerala | Owner approved. Nine chapters, 27 sourced records and nine photographs (`41b7af1`) |
| South India expansion + photography enrichment | Tamil Nadu (9 photos), Karnataka (9), Andhra Pradesh (9), Telangana (10), Puducherry (9) | Base checkpoint `0536313`, photography enrichment in `2b72f11`. All 60 Playwright tests passed at the enrichment boundary |
| Himalayan North 1 | Ladakh | Ready for owner review. Eleven chapters, 18 sourced records and nine cleared photographs (`+5` photos). All 60 Playwright tests passed |
| Himalayan North 2 | Jammu and Kashmir | Ready for owner review. Twelve chapters, 16 sourced records and ten cleared photographs (`+6` photos; mobile CLS `0.000189`). All 60 Playwright tests passed |
| Himalayan North 3 | Himachal Pradesh | Ready for owner review. Eleven chapters, 17 sourced records and nine cleared photographs (`+5` photos; mobile CLS `0.000189`). All 60 Playwright tests passed |
| Himalayan North 4 | Uttarakhand | Ready for owner review. Eleven chapters, 17 sourced records and nine cleared photographs (`+5` photos). All 60 Playwright tests passed |
| Northern Plains | Punjab, Chandigarh, Haryana, Delhi, Uttar Pradesh, Bihar, Rajasthan | Owner approved and checkpointed at `5e8e276`. 122 sourced records, 67 cleared photographs, 62/62 Playwright and 49/49 production pages. Punjab mobile CLS dropped to 0.000121 |
| Western and Central India | Gujarat, Maharashtra, Goa, Madhya Pradesh, Chhattisgarh, Dadra and Nagar Haveli and Daman and Diu | Owner approved and checkpointed at `09d4dc3`. 66 chapters, 90 sourced records, 58 cleared photographs, 63/63 Playwright and 49/49 production pages |
| Eastern India | Odisha, West Bengal, Jharkhand | Owner approved and secured on `main` at `a59eda1dc580ccd45180ca3d12e61c7451036f0a`. 40 chapters, 49 sourced records, 35 cleared photographs, 65/65 Playwright and 49/49 production pages |
| Northeastern states | Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura | Ready for owner review (uncommitted on `main`). 98 chapters, 125 sourced records, 81 new + 2 reused cleared photographs (83 regional plates), 66/66 Playwright and 49/49 production pages |
| Remaining union territories | Andaman and Nicobar Islands, Lakshadweep | Existing records only; encyclopedia research pending owner authorization |

**Twenty-six regions have explicit owner approval and 34 of 36 are integrated.** “Existing records only” refers to encyclopedia coverage. The homepage retains its existing Atlas grouping, which includes Punjab and Chandigarh with the Himalayan North.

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

The South India photography enrichment and Himalayan North entries are secured at `2b72f1134eaef0665abdf188345b634a2a78327c`. The [Himalayan North review](PHASE_9_10_ENCYCLOPEDIA_REVIEW.md#himalayan-north-owner-review) records the 377-fact, 200-photo checkpoint and its 60 passing browser tests.

The owner approved the Northern Plains content, attribution, fallback correction and regression coverage. The scoped checkpoint on `main` is `5e8e2769fa9f16531ec6017baedc776e37bd2867`. That baseline contains 499 facts and 267 cleared photographs. The catalogue remains at three published destinations and 33 drafts. See the [Northern Plains review](PHASE_9_10_ENCYCLOPEDIA_REVIEW.md#northern-plains-owner-review) for counts, photographic provenance and evidence.

Eastern India (Odisha, West Bengal, Jharkhand) is owner-approved and secured on `main` at `a59eda1dc580ccd45180ca3d12e61c7451036f0a` (no duplicate Eastern checkpoint created). Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim and Tripura form the current Northeast India batch (98 chapters, 125 sourced records, 81 new cleared photographs plus 2 reused published Cherrapunji gallery photographs = 83 regional plates), bringing site totals to 34 encyclopedia entries, 763 registered facts and 441 cleared photographs while keeping all Atlas groupings, the 3 published destinations (`ladakh`, `alleppey`, `cherrapunji`) and the 33 draft destinations isolated. `StatePage` now applies the handheld `q=45 <= 1080px` `<picture>` hero optimization matching `DestinationPage`, cutting Meghalaya throttled mobile median LCP from 2,508 ms to 1,292 ms while preserving desktop `q=75`. The [Northeast India review](PHASE_9_10_ENCYCLOPEDIA_REVIEW.md#northeast-india-owner-review) records the sources, license provenance, validation runs and research limitations. Northeast India content, web photographs, registry updates, `StatePage` mobile hero optimization, regression tests and documentation stay uncommitted until owner review; Andaman and Nicobar Islands and Lakshadweep remain pending owner authorization. Manual screen-reader, physical-device, field performance and Next.js security clearance remain open.

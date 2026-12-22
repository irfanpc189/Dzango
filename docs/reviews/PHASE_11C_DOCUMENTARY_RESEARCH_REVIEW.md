# Phase 11C documentary research review

The nationwide research pass starts from `38210f523fa26a6252c1cf2c8b68bc08e3dc550b` and preserves the screening player at `a42784c`. The owner approved the cinematic design, opening and closing animations, and desktop and mobile layouts. The owner also confirmed YouTube, Google’s official embed and the DZÖNGA player could play live, with working captions and audio stopping on close in the reviewed player. Those checks apply to the review session. The documentary release checks below are separate.

## Coverage and decisions

The six geographical batches screened 36 unique film leads and exclusions against all 36 administrative regions and 36 destinations. There are **32 deferred, four rejected and zero accepted** for integration. Deferred prospects are associated with 29 regions and 18 destinations. Zero regions and zero destinations have accepted coverage. The unique total includes the non-documentary exclusions so the same misleading search results need not be checked again.

| Candidate category | Screened |
| --- | ---: |
| Landscape and geography | 2 |
| History and heritage | 12 |
| Culture and communities | 13 |
| Food and agriculture | 2 |
| Art and craftsmanship | 2 |
| Nature and wildlife | 4 |
| Journeys and exploration | 1 |

The exclusions are a monitoring trailer, two narrative releases and a Madurai film whose published synopsis fails the project's representation standard. Institutional listings, producer catalogues, official uploads and archives establish varying degrees of provenance. They leave many exact upload credits and durations unresolved. One reviewed Commons copy has a documented CC BY 3.0 source licence. That copy is deferred while component rights and editorial suitability are unresolved. The other 35 records lack cleared reuse rights or were screened out on editorial grounds. No record is cleared for embedding, link-only integration, adaptation or rehosting, and no public-domain or permission-based rights decision was made.

English narration is credited for the catalogue version of *The Sewn Boats of Kerala*. The GOOD DOCS listing documents Malayalam audio and English subtitles for *Have You Seen the Arana?*, and Apple lists English (US) SDH for *Revealed: Rann of Kutch*. PBS labels its Darjeeling episode CC and provides an English transcript. None of those tracks was exercised in live playback. The prior Yoga probe did not find available captions. Other source-reported and unknown values remain in the inventory, with archive and watch-version metadata distinguished.

No full film or partial moving footage was viewed. The PBS transcript excerpts informed the Darjeeling assessment, but the official page reported video unavailable. Other evaluations relied on publisher, production, archive or catalogue evidence, including indexed source metadata where necessary. The Phase 11B YouTube playback configuration was not rerun. A separate test activated Wikimedia Commons’ official player for the open-licence Ladakh copy. Chrome reported 503.581 seconds, ready state 4 and an unpaused player, but sampled time stayed at about 0.02 seconds over three samples. No text tracks were exposed in those samples. The stall therefore also reproduced outside YouTube and DZÖNGA in the isolated environment. Its exact cause is unconfirmed. The owner-confirmed Phase 11B player pass remains separate evidence. Local diagnostic evidence is `.cache/phase11c/commons-live-player.json`.

## Release verification priorities

1. Start with *The Sewn Boats of Kerala* for Kerala’s coastal livelihoods chapter and *Choora* for Lakshadweep’s tuna fishery chapter. A dated watch-version review should cover the full credits, runtime, relevant languages and caption tracks, actual fishing or boatbuilding locations and the appropriate cover. Avoid placing either on the paired destination page before confirming its locality.
2. For *Durga Puja in Kolkata*, UNESCO’s upload description credits Meghdut Rudra and Ramprashad Gain and gives **9:14** with DVD ID **0070300006**. UNESCO’s archive uses the same source reference, describes a nine-minute English archival item and attributes the directors and producers. The earlier official player reading of **632.521 s** is about 78.5 seconds longer than the DVD runtime in the description. The common identifier is evidence of a shared archive reference. Whether the long upload is an extended cut or a metadata discrepancy remains unresolved. Check the exact upload’s on-screen credits, runtime, sound and captions before reconsidering it. [UNESCO archive](https://www.unesco.org/archives/multimedia/document-5613) · [Official upload](https://www.youtube.com/watch?v=Az8SGiqk9-o)
3. Keep *Yoga, India* unassigned pending release credits, caption verification and geographic evidence. *Ladakh - A Cradle of Buddhism* is a source-licence lead that still requires a viewing, historical assessment and authorised release decision. [UNESCO Yoga item](https://ich.unesco.org/en/video/36562) · [Commons licence record](https://commons.wikimedia.org/wiki/File:Ladakh_-_A_Cradle_of_Buddhism.webm)
4. Revisit destination-level gaps first where regional films could suggest misleading coverage, especially Agatti versus another atoll, Kohima versus Pangti, and Sohra versus a Garo festival. The coverage matrix identifies the remaining geography and placement questions. For a candidate without accessible current playback, follow up through the named producer or archive and retain its deferred status until evidence is sufficient.

## Records and validation

- [Single candidate inventory](../research/PHASE_11C_DOCUMENTARY_INVENTORY.md)
- [Regional and destination coverage](../research/PHASE_11C_DOCUMENTARY_COVERAGE.md)
- [Player approval and evidence](PHASE_11B_PLAYER_REVIEW.md)

The research records are kept outside the app and production registry. No new routes, integrations, dependency changes or media assets were introduced. Phase 11D awaits owner approval.

TypeScript, ESLint, unit tests, the film/image/fact/publication audits and Credits dry-run passed. Both production builds generated 82/82 static routes. The inventory cross-check matched all 36 published destinations, 36 monographs and 404 chapters. The audited site contains 936 facts, 530 cleared photographs and zero registered films. Three opt-in mock-player tests passed separately. Those tests exercise application behavior and do not add live availability evidence.

The ordinary production Playwright run passed all 114 expected tests in 5.5 minutes. The three mock-player tests were skipped as expected in that production run and passed on the opt-in preview. Browser and build logs remain local under `.cache/phase11c/`.

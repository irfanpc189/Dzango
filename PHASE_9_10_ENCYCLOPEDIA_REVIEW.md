# Phase 9 + 10 · Living Encyclopedia of India

## Kerala reference batch · 14 December 2026

The first reference entry adds five sourced editorial chapters to the approved Kerala page. It covers all 14 substantive categories at introductory depth and publishes references alongside the material. Documentary readiness is recorded as research themes in the [regional progress matrix](PHASE_9_10_PROGRESS.md). Kerala remains in progress, and the other 35 regions retain their existing records.

### Factual verification

- **202 registered records** in the expanded audit, comprising the existing 185 destination facts and 17 Kerala regional records. Each regional record is a sourced paragraph with a stable claim anchor and verification date. The CLI checks the structure, dates and anchors. The researcher checked the claims against the cited material.
- For Alleppey, official lighthouse and Coir Board records and Kerala Tourism material replace encyclopaedic citations on harbour heritage, boatbuilding, coir and food. The regional entry uses institutional sources for state formation, physiography, the 2011 Census, agricultural heritage and Kutiyattam. See the [claim record](data/regions/kerala.ts).
- Several culture and cuisine sections use government tourism material. Community-authored sources, scholarly histories, deeper district coverage and practical verification remain part of the reference gate. Cultural practices are placed in specific settings such as North Malabar, Kannur and Balaramapuram.

### Photography and attribution

| Scope | Total | CC BY-SA | CC BY | CC0 |
| --- | ---: | ---: | ---: | ---: |
| Previous registry | 109 | 82 | 26 | 1 |
| Reference-batch registry | 112 | 84 | 27 | 1 |

- Kerala’s new chapters reuse Bibin das’s cleared Kuttanad photograph. Commons identifies the photographer and CC BY-SA 4.0 licence. The page displays the source, licence and resize disclosure. [Kuttanad source](https://commons.wikimedia.org/wiki/File:Kuttanad_beauty.jpg)
- The newly cleared lighthouse photograph is by Avinash Singh. Commons records Flickr’s CC BY 2.0 licence review. The full composition is shown with attribution on Kerala and in Credits. The original is archived under `_originals/phase9-10/kerala/` with SHA-256 `807d91820459c628bd11bc6c7339dda16884d88c9acc4e776af9f5b2722d5ead`. The 2,632,377-byte original was resized without cropping and recompressed to a 1600 × 2400, 671,344-byte web master. Next serves responsive variants. [Lighthouse source](https://commons.wikimedia.org/wiki/File:Alleppey_Alappuzha_Lighthouse_(29029437323).jpg)
- Varghesepunnamada’s Onam sadya is CC BY-SA 4.0 and Shagil Kannur’s Theyyam photograph is CC BY-SA 3.0. Both retain their full composition and original licences. The uncropped web masters measure 1440 × 3044 at 376,109 bytes and 1620 × 1080 at 328,133 bytes. Both originals are archived in `_originals/phase9-10/kerala/`, with hashes `7b09b623c7168ceea4d0f175b2db627ae77fcb8fac6692685bb4b87816eb58fa` and `df99a8682db7188199b1dfec4a1fbb3e5d900e5d00947b94964f8ffe191a4a51` respectively. The pipeline accepts an explicit `regionSlug` for these records. Their state attribution does not assign them to the published Alleppey destination. [Onam sadya source](https://commons.wikimedia.org/wiki/File:Kerala_onam_sadya.jpg) · [Theyyam source](https://commons.wikimedia.org/wiki/File:Theyyam_of_Kerala_by_Shagil_Kannur_(120).jpg)
- One candidate failed the existing minimum width. Of three sufficient lighthouse alternatives, the contact-sheet review selected the clear, full-height view with usable foreground. The dry-run metadata and contact sheets are in the ignored cache. Exact `File:` lookups reuse the hardened pipeline and record API errors that arrive with HTTP 200. The original free-text Wikimedia search returned a temporary CirrusSearch error.

The regional chapters load their photographs lazily and leave the existing hero priority in place. Expansion priorities include additional performing arts, crafts, cuisine, architecture, forests, hill agriculture and livelihoods. The planning estimate of 684–1,008 images remains flexible.

### Publication and launch

The site retains 28 state and eight union-territory entries, 36 destination records, three published destinations and 33 drafts. The inventory found a cleared first image, fact fields, an editorial object and a gallery in all 33 drafts. Those fields and asset flags are a starting point for individual reviews. Practical details, editorial depth, claim support and production navigation still require individual checks. This batch upgrades citations in an existing published destination. No new candidate is recommended for promotion yet.

The visual and motion freeze includes Five Treasures, the static Regional Atlas, Explore, Living Atlas and the unified destinations. Public deployment remains on hold pending security clearance. Independent clean installation, manual screen-reader and physical-device validation, extended memory testing and field performance remain open.

### Initial reference build evidence

The four-photo build passed all 54 Playwright tests and generated 49/49 production pages. TypeScript, unit tests, ESLint, content audits, credits synchronization dry run and Git diff checks passed. ESLint reported the existing private-lab image warning. The focused Kerala test at 320, 390, 768 and 1440 CSS px verified source links, dates, decoded lazy images, credits and the production draft boundary. Focused axe checks at 390 and 1440 CSS px reported zero violations against the selected heading, image text, link naming and ARIA ID rules.

Three cold Chrome samples per condition gave desktop median LCP of 128 → 160 ms and throttled Pixel 7 median LCP of 1,772 → 1,720 ms. The layout-shift sums stayed at approximately 0.000023 desktop and 0.000131 mobile. Navigation transfer grew from 4,646 to 10,312 bytes, and measured script transfer grew by 42 bytes. No new photograph was requested in the initial sampling window. These are loopback lab measurements with 4× CPU slowdown and 1.6 Mbit/s downstream on the emulated phone. Raw results are in `.cache/phase9-10-kerala-baseline.json`, `.cache/phase9-10-kerala-candidate.json` and `.cache/phase9-10-kerala-a11y.json`.

### 15 December follow-up

The Kerala reference adds sourced accounts of Balaramapuram’s registered geographical indication and Periyar’s village eco-development programme. It now contains six chapters and 19 regional records. The site registry holds 204 fact records and 114 cleared photographs, with 85 CC BY-SA, 28 CC BY and one CC0. [Geographical indications registry](https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/152) · [Periyar Tiger Reserve](https://www.periyartigerreserve.org/Knowmore)

| Regional photograph | Creator and licence | Uncropped web derivative | Archived original SHA-256 |
| --- | --- | --- | --- |
| [Balaramapuram Handloom House](https://commons.wikimedia.org/wiki/File:Balaramapuram_Handloom_House.jpg) | Amr vignesh · CC BY-SA 4.0 | 2400 × 1351, 557,966 bytes | `d35c8e7818d621cc418f8ede86ebc29f2f8b77154efec43ecfd2c07a2d67ac1e` |
| [Periyar Lake](https://commons.wikimedia.org/wiki/File:Periyar_Tiger_Reserve,_Periyar_Lake,_Kerala.JPG) | Adhyaru19 · CC BY 4.0 | 2400 × 1604, 394,358 bytes | `0b119425baf10d06c529a1f8bdea29b4427a8ea31d0c86c5e340764d0c858509` |

Both originals are in `_originals/phase9-10/kerala/`. The browser shows their source links, licence and resize disclosure. The performance numbers above describe the four-photo reference build.

The follow-up generated 49/49 production pages and passed all 54 Playwright tests. The regional test checked six chapters and six decoded photographs at four widths, along with both new Credits entries and the draft route boundary. TypeScript in the production build, unit tests, content audits and the credits dry run passed. ESLint reported only the existing private-lab warning. Logs use the `.cache/phase9-10-kerala-followup-` prefix.

The six-photo build repeated the three-run Chrome lab check under each setup. Median Kerala LCP was 156 ms desktop and 1,704 ms on throttled Pixel 7. Maximum measured layout-shift sums were approximately 0.000023 and 0.000131. The navigation transfer was 14,354 bytes, the script transfer matched the four-photo build, and none of the five newly acquired photographs loaded in the initial observation window. Raw samples are in `.cache/phase9-10-kerala-followup.json`.

### Coastal livelihoods continuation

Kerala has seven chapters and 21 regional records. The two new records distinguish fishing villages from landing centres in the 2016 marine census and document a dried-fish enterprise run by three Chellanam women in the 2022 Economic Review. [ICAR–CMFRI census](https://eprints.cmfri.org.in/17497/) · [Kerala State Planning Board, Box 3.4.2](https://spb.kerala.gov.in/sites/default/files/inline-files/ER_2022_Eng.pdf#page=157)

The new coastal photograph shows fishers tending their nets at Kovalam. The photographer is Ishtihaar and the licence is CC BY-SA 4.0. The pipeline obtained a 3840 × 2880 Commons derivative. It did not retrieve the full-resolution original. The acquired file is archived with SHA-256 `2dd41f0ed4bcd18cbf6d4f290e4c8c5904c56f883160b5c541ca01c5fc9f212c`; the displayed, uncropped 2400 × 1800 JPEG is disclosed as a resized and recompressed web copy. [Commons file and licence](https://commons.wikimedia.org/wiki/File:Fishermen_repairing_their_fishing_net.jpg)

The catalogue now has 206 fact records and 115 cleared photographs (86 CC BY-SA, 28 CC BY and one CC0). The seven-photo build generated 49/49 pages, passed all 54 Playwright tests and passed the content audits, credits dry run and Git diff check. ESLint retained only the existing private-lab warning. Logs use the `.cache/phase9-10-kerala-coast-` prefix. The previously measured mobile LCP describes the six-photo build.

## Kerala owner-review candidate

The combined entry contains nine chapters, 27 sourced records and nine photographs. This pass covered district language figures, early maritime archaeology, Travancore social history, Wayanad agriculture and a visitor experience. It maintains the existing regional layout and adds no motion. Kerala is ready for comprehensive owner review. Community-authored coverage, more regional perspectives and operator checks for specific visits remain opportunities for expansion. No other region moved into implementation.

### Census verification

The figures come from the named mother-tongue rows in the 2011 C-16 Kerala workbook, column H (Total, persons), filtered to the district totals with subdistrict code `00000`. Kasaragod is district code `588`, rows 256, 267 and 307. Thiruvananthapuram is `601`, rows 4514, 4533 and 4588. Parent language totals were excluded. The historical counts measure reported mother tongue and do not estimate present-day language use. The locally retained workbook has SHA-256 `c10008cc4069c2bc8c4275c6703611e4cb0cba3c5bd1b3707daca0bcaab819ef`. [Census workbook catalogue](https://censusindia.gov.in/nada/index.php/catalog/10209) · [SCERT Kerala Tulu research](https://scert.kerala.gov.in/wp-content/uploads/2023/06/National-Conclave-abstract_English.pdf#page=79)

The archaeology text distinguishes the evidence of trade from the proposed identification of Pattanam with Muziris. The 1936 account keeps the proclamation within Travancore’s jurisdiction. The Wayanad chapter distinguishes its documented Robusta and mixed coffee–pepper cultivation from the tea landscape shown in the photograph. [Antiquity ceramic evidence](https://www.antiquity.ac.uk/projgall/tomber315/) · [Proclamation facsimile](https://490kdbtemples.org/wp-content/uploads/2016/11/the-travancore-temple-entry-proclamation-12-11-1936.pdf) · [Coffee Board growing regions](https://coffeeboard.gov.in/coffee-regions-india.html)

### Photography and counts

| Photograph | Creator and licence | Uncropped web derivative | Archived original SHA-256 |
| --- | --- | --- | --- |
| [Pattanam Excavation Museum](https://commons.wikimedia.org/wiki/File:Pattanam_Excavation_Museum,_Pattanam.jpg) | Vinayaraj · CC BY-SA 4.0 | 2400 × 1800, 736,366 bytes | `bd61c2d719c4105e73cc719f7ee34ff4794730561a40ea6dd019a623ab291bf0` |
| [Wayanad tea plantation](https://commons.wikimedia.org/wiki/File:Tea_plantation_at_Wayanad.jpg) | Sneha G Gupta · CC BY-SA 4.0 | 1600 × 1200, 410,211 bytes | `a7d5ac5101b588f3b3170cdecc71b1e608e1045841054ff392559d2c1b17fca2` |

Full-resolution Kovalam original recovered from the Commons file page. The 4096 × 3072 JPEG is archived at `_originals/phase9-10/kerala/fishermen-repairing-their-fishing-net-146115332.jpg`, SHA-256 `733d40418695c0ed727e99d31e3d0fc10b7eae257e19b24e5142e8e97371157e`. Its previous Commons derivative remains archived because it is the source of the current web copy. [Original file page](https://commons.wikimedia.org/wiki/File:Fishermen_repairing_their_fishing_net.jpg)

Site totals are 212 facts and 117 cleared photographs (88 CC BY-SA, 28 CC BY and one CC0). Publication stays at three destinations and 33 drafts.

### Review and validation

The assembly passed its targeted fact, image, credit, TypeScript and source checks. The subsequent production build generated 49/49 pages and the full suite passed all 54 Playwright tests. The regional test checked nine chapters, the census year and selected counts, decoded photographs, Credits and draft visibility at the review boundary.

Three fresh Chrome contexts per condition gave median LCP of 184 ms desktop and 1,700 ms on the throttled Pixel 7. The maximum layout-shift sum was below 0.001 in both conditions. Navigation transfer increased from 14,354 bytes for the six-photo build to 19,874 bytes for the nine-photo build. Measured script transfer held steady, and none of the newly acquired photographs loaded in the initial observation window. The focused axe scan of the regional chapter area reported zero violations in the selected rules on desktop and mobile. Physical devices and manual screen readers remain outside this check. Evidence is in `.cache/phase9-10-kerala-owner-review.json` and the `.cache/kerala-owner-review-*.png` screenshots.

To review the existing production build locally:

```powershell
Set-Location C:\dev\DZONGA
$env:DZONGA_LOCAL_DIST = '0'
npm run start -- -H 127.0.0.1 -p 3070
```

Open [Kerala](http://127.0.0.1:3070/states/kerala) or [Credits](http://127.0.0.1:3070/credits). Review the nine chapters as a single entry, including how the sourced text and the photographic plates follow the approved regional arrival.

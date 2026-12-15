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

## Tamil Nadu expansion

Kerala’s accepted reference is checkpointed at `41b7af1`. Tamil Nadu uses the same approved server-rendered chapter and attribution components, with no new layout or motion. Its eight chapters cover all 14 substantive categories at introductory depth. The 2011 census is distinguished from present-day language usage, and Chettinad’s tentative status is distinguished from the inscribed World Heritage properties. Documentary leads include delta cultivation, loom work and the Nilgiri railway. They remain editorial research leads for Phase 11.

| Coverage | Depth and review gaps |
| --- | --- |
| Identity, languages, climate and livelihoods | State renaming, Tamil learning resources, 2011 census context and rice seasons. District language figures, dryland crops and work beyond the delta remain thin. |
| History, architecture and places | Pallava Mamallapuram, Chola temples and Chettinad courtyards. Coastal exchange, modern social history and living community perspectives need deeper treatment. |
| Culture, arts, cuisine and festivals | Toda embroidery, Kancheepuram silk, Chennai performance training, Chettinad and Nanjil cuisines and Pongal. More community-authored sources and regional festivals remain priorities. |
| Nature, experiences and practical access | Pichavaram, Gulf of Mannar, the Nilgiri railway and practical access guidance. Verify operator details independently. Missing regional image subjects include agriculture, food, ceremony and the Nilgiri uplands. |

Contact sheets were reviewed in `.cache/tamil-nadu-commons-contact.jpg`. Four uncropped web copies appear with creator, original-file link and licence. Originals are held in `_originals/phase9-10/tamil-nadu/`.

| Photograph | Credit and licence | Web size | Original SHA-256 |
| --- | --- | --- | --- |
| [Shore Temple](https://commons.wikimedia.org/wiki/File:Shore_Temple,_Mahabalipuram,_Tamil_Nadu.jpg) | I.mhr · CC BY-SA 4.0 | 2400 × 1596 | `8cd7d3e7f46ee335b1ede809e2333bddc54df00c73f47b72c2a4b5fdacb17e5c` |
| [Brihadisvara Temple](https://commons.wikimedia.org/wiki/File:Brihadeeswara_Temple_-_Thanjavur.jpg) | Jayadev Sai Challa · CC BY-SA 4.0 | 1877 × 2400 | `4f43b4bf2d3dc52eacb5bea5964eca878b41899e0decf321e89b82687cbaadb4` |
| [Sari loom](https://commons.wikimedia.org/wiki/File:Silk_Sari_Weaving_at_Kanchipuram,_Tamil_Nadu.jpg) | McKay Savage · CC BY 2.0 | 2400 × 1800 | `2cd8bc1482a870f1e0646ad5fc05710e75329e6fcb81196c1f5ecdda21f963c2` |
| [Pichavaram](https://commons.wikimedia.org/wiki/File:Pichavaram_Mangrove_Forest.jpg) | Satdeep Gill · CC BY-SA 4.0 | 2400 × 1601 | `6dfd1813c450be241d57783015a5d2b9f572920c57721e1905a534ce0ed05f77` |

The Madurai destination remains draft. The Tamil Nadu page describes regional places independently of the destination publication list.

The Tamil Nadu boundary passed all 55 Playwright tests and the 49-page production build. Image and fact audits recorded 121 cleared photographs and 230 facts. The regional browser test checks widths of 1440, 390 and 320 px, source links and dates, all four decoded images, Credits and draft isolation. Logs are `.cache/tamil-nadu-build.log` and `.cache/tamil-nadu-e2e.log`.

## Karnataka expansion

Seven chapters cover the relationships among coast, coffee hills, the Deccan interior, temple precincts, workshop craft and regional kitchens. The 2011 mother-tongue table is treated as a historical record. The Hampi draft stays unpublished. Further depth should include district language data, Bengaluru and coastal livelihoods, additional communities, public access and wildlife guidance confirmed with local operators. Documentary leads about workshop processes, coffee cultivation and coastal theatre are for Phase 11.

Three licensed regional photographs cover a coffee plant in Kodagu, Pattadakal’s Virupaksha temple and a craftsperson at work. Contact sheet `.cache/karnataka-commons-contact.jpg` and originals under `_originals/phase9-10/karnataka/` preserve the provenance. Photo gaps include food, live performance and differentiated Western Ghats habitats.

| Photograph | Creator and licence | Web size | Original SHA-256 |
| --- | --- | --- | --- |
| [Coffee fruit in Kodagu](https://commons.wikimedia.org/wiki/File:COFFEE@COORG.jpg) | Dr.himshree · CC BY 4.0 | 2400 × 1582 | `756f19b09751c280ee58a9b5119a5134525910b76a302f405aaad493d2831f75` |
| [Pattadakal Virupaksha Temple](https://commons.wikimedia.org/wiki/File:Pattadakal,_Virupaksa_Temple_(9842959473).jpg) | Arian Zwegers · CC BY 2.0 | 2400 × 1600 | `f467c3c5ccdba8bd646a9e6e887a20ddf55d88213c6927005d4165895523a5f7` |
| [Channapatna wood-turning](https://commons.wikimedia.org/wiki/File:Channapatna_artist_making_toy.jpg) | KartikMistry · CC BY-SA 4.0 | 1800 × 2400 | `2ad92a45b21eeb35a86134af2717e323834ed9488e2ba7e7fd0b99cb88722fc4` |

The Karnataka build generated 49/49 production pages and passed all 56 Playwright tests, including the regional geometry, photograph and draft checks at 1440, 390 and 320 CSS pixels. The site totals at this boundary were 245 facts and 124 cleared photographs. Logs are `.cache/karnataka-build.log` and `.cache/karnataka-e2e.log`.

## Andhra Pradesh expansion

Six chapters cover the 2014 administrative change, the 2011 Census boundary, the delta wetlands, Eastern Ghats coffee, Buddhist Amaravati, Vijayanagara Lepakshi, workshop craft, dance and regional kitchens. The text distinguishes tentative UNESCO status and the pre-reorganisation census geography. It keeps Araku Valley unpublished. Source gaps include district languages mapped to current boundaries, Rayalaseema histories and community-authored accounts of fishing and upland farming. Documentary leads include kalamkari workshops, coffee growing and mangrove habitats.

The first Araku candidate was rejected in contact-sheet review because the photograph primarily shows a road. A separately verified plantation view was selected. Contact sheet `.cache/andhra-commons-contact.jpg` and originals in `_originals/phase9-10/andhra-pradesh/` record the batch:

| Photograph | Creator and licence | Web size | Original SHA-256 |
| --- | --- | --- | --- |
| [Lepakshi temple entrance](https://commons.wikimedia.org/wiki/File:Front_side_of_Veerabhadra_Temple,_Lepakshi.jpg) | Bikashrd · CC BY-SA 4.0 | 2048 × 1363 | `5e1caf47a5053011e9eb6d45a3e27414e2a24732e5a62620ee46a6a984f0e093` |
| [Araku coffee understory](https://commons.wikimedia.org/wiki/File:Coffee_plantation_in_Araku_Valley_02.jpg) | Pinakpani · CC BY-SA 4.0 | 2400 × 1800 | `5f48e4b97ad6502516723dd911782d229d9bbbcba30d972cf176489dbd9a6065` |
| [Coringa mangrove canopy](https://commons.wikimedia.org/wiki/File:Coringa_wildlife_sanctuary.jpg) | Tejalee · CC BY-SA 4.0 | 2400 × 1800 | `bc346fa5a3aa4ef980e8737334e88c1a1a19e5178cfba1f45d2097f20724b0a5` |

Andhra Pradesh passed its 49-page build and all 57 Playwright tests. The new test checks the regional reading sequence, decoded images at three viewport widths, the regional Credits entry and the unchanged Araku draft boundary. Site totals reached 260 facts and 127 cleared photographs. Logs are `.cache/andhra-build.log` and `.cache/andhra-e2e.log`.

## Telangana expansion

Six chapters connect the plateau river basins and 2014 state formation with Kakatiya Ramappa, Hyderabad’s market streets and cooking, Pochampally ikat, Bathukamma, Bonalu, Medaram and the tiger reserves. The Census of India source uses the undivided Andhra Pradesh boundaries of 2011. UNESCO, state and district sources support the period and place claims. Further research should add district language figures aligned with historical boundaries, more accounts from outside Hyderabad, community-authored festival and textile sources, and independent access verification. Photography gaps include working looms, Deccan ecology and everyday rural livelihoods.

Visual contact sheet `.cache/telangana-commons-contact.jpg`. Originals are archived under `_originals/phase9-10/telangana/`.

| Photograph | Creator and licence | Web size | Original SHA-256 |
| --- | --- | --- | --- |
| [Ramappa Temple complex](https://commons.wikimedia.org/wiki/File:Ramappa_Temple_complex,_UNESCO_World_Heritage_Site_at_Palampet_29.jpg) | Pinakpani · CC BY 4.0 | 2400 × 1600 | `8c017b76e735177957c8e2c255927be47e1e5eff11a91a7b66f7a7ca1ee0bccc` |
| [Charminar from Laad Bazaar](https://commons.wikimedia.org/wiki/File:View_of_Charminar_from_Laad_Bazzar,_Hyderabad_(10320).jpg) | PJeganathan · CC BY-SA 3.0 | 1800 × 2400 | `baa09c26664fa4d47f2cf112a29d5ea226cbcf0e20fb398b21134bc32e9fff2e` |
| [Bathukamma gathering](https://commons.wikimedia.org/wiki/File:Bathukamma_Celebrations_At_Ramalayam_Temple_Kukatpally.jpg) | Chanduclicks · CC BY-SA 4.0 | 2400 × 1349 | `2226042d78d747e30ea5fc67c93856e4c2c203dc227c04f933225cb46fbff247` |

The Telangana boundary built 49/49 pages and passed all 58 Playwright tests. Its regression checks the three decoded photographs, credits, horizontal overflow at 1440, 390 and 320 px, and the Hyderabad draft route. Site totals reached 275 facts and 130 cleared photographs. Logs are `.cache/telangana-build.log` and `.cache/telangana-e2e.log`.

## Puducherry expansion

Six chapters treat the four separated regions on their own terms. Coverage includes the distinction between the 1954 administrative and 1962 legal transfers, the capital’s street plan and Arikamedu, the Cauvery at Karaikal, Mahe’s shrine and October gathering, Yanam’s river and cuisine, and Oussudu and Villianur’s terracotta. The gazetteer distinguishes the transfer dates more clearly than shorter official summaries. The Wildlife Institute of India supports the shared Oussudu geography. District and tourism sources help establish seasonal traditions and visitor context. The short dishes, language and craft entries need deeper accounts from practitioners. Coastal livelihoods, environmental trends and current access also need more research. Cleared photographs of Villianur craft, food and local habitats remain gaps.

One image documents each region. Visual contact sheet `.cache/puducherry-commons-contact.jpg`. Originals are archived under `_originals/phase9-10/puducherry/`.

| Photograph | Creator and licence | Web size | Original SHA-256 |
| --- | --- | --- | --- |
| [Street in the capital](https://commons.wikimedia.org/wiki/File:Pondicherry,_Street,_India.jpg) | Vyacheslav Argenberg · CC BY 4.0 | 2400 × 1600 | `6ea8412e83bfb01cb1df78d9f85d987dd2ae66733a39b0bcad92ba4ebbaa8de5` |
| [Karaikal Beach](https://commons.wikimedia.org/wiki/File:Karaikal_beach.jpg) | Jassimjazz · CC BY-SA 3.0 | 2304 × 1728 | `ad49d8b8cf00b408d925eef38470653cfde86752459493521c8e3d4f4a1d8797` |
| [St. Theresa Shrine, Mahe](https://commons.wikimedia.org/wiki/File:St._Theresa_Shrine,_Mahe.jpg) | Davidjose365 · CC BY-SA 4.0 | 2400 × 1800 | `75cf3e1b9c31224faba97ba8adcd3b5e4316b69ef3857dd73c175dc95334d541` |
| [Godavari ghat, Yanam](https://commons.wikimedia.org/wiki/File:Yanam_Godavari_Ghat.jpg) | Sudha1985 · CC BY-SA 4.0 | 2400 × 1800 | `f6ac99a455b3a5e5be38338bf2441d433dcdcc41ec35041a956d11dc77b73784` |

## South India owner review

| Region | Chapters | Claim-level records | Regional photographs | Coverage at this pass |
| --- | ---: | ---: | ---: | --- |
| Kerala | 9 | 27 | 9 | Owner-approved reference. All 14 substantive categories represented |
| Tamil Nadu | 8 | 18 | 4 | All 14 represented. Temple orders, crafts, delta, coast and uplands |
| Karnataka | 7 | 15 | 3 | All 14 represented. Coffee, monument complexes, coastal traditions and workshops |
| Andhra Pradesh | 6 | 15 | 3 | All 14 represented. Wetlands, upland farming, historic precincts and craft |
| Telangana | 6 | 15 | 3 | All 14 represented. River basins, Kakatiya and Hyderabad histories, festivals and crafts |
| Puducherry | 6 | 16 | 4 | All 14 represented. A four-region reading across the Bay of Bengal and Malabar coasts |

The five pending entries add 33 chapters, 79 claim-level records and 17 cleared photographs. The site audits count 291 facts and 134 cleared photographs (100 CC BY-SA, 33 CC BY and one CC0). Claim links draw on census records, registries, conservation authorities, UNESCO, district documentation and cultural institutions. Tourism pages support only the subjects they describe. The 14 tags establish breadth at introductory depth. Climate, district languages, community authorship, food and craft processes, and current access remain uneven. The selected images document specific claims and places. Culinary, performance, livelihood and landscape photography remain priorities in the regions indicated above.

### South India performance & accessibility evidence

Three cold Chrome runs per region and device (`1440×900` desktop; throttled Pixel 7 with 4× CPU slowdown, `1.6 Mbps` down / `0.75 Mbps` up, `100 ms` latency) against `.next` (`DZONGA_BASE_URL` loopback) recorded `status: 200`, `overflow: 0`, `pageErrors: []`, and `0` axe violations across `heading-order`, `image-alt`, `link-name`, `duplicate-id-aria`, and `region` for all five expansion regions (`metrics.json`, 36 runs total):

| Region | Desktop median LCP (ms) | Mobile median LCP (ms) | Max CLS (desktop / mobile) | Max mobile long task (ms) | Initial new photo reqs (desktop / mobile) | JS transfer (desktop / mobile, bytes) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Kerala | 148 | 1,700 | 0.000023 / 0.000131 | 229 | 0 / 0 | 220,919 / 218,844 |
| Tamil Nadu | 140 | 1,008 | 0.000202 / 0.000152 | 302 | 0 / 0 | 228,522 / 223,574 |
| Karnataka | 132 | 992 | 0.000128 / 0.000150 | 221 | 1 / 1 | 228,522 / 223,574 |
| Andhra Pradesh | 116 | 984 | 0.000136 / 0.000183 | 237 | 1 / 0 | 228,522 / 223,574 |
| Telangana | 128 | 960 | 0.000128 / 0.000152 | 211 | 1 / 0 | 228,522 / 223,574 |
| Puducherry | 136 | 976 | 0.000132 / 0.000160 | 206 | 0 / 0 | 228,522 / 223,574 |

Decoded regional screenshots (`.cache/phase9-10-south-owner-review/*-desktop.png` and `*-mobile.png`) and `.cache/phase9-10-south-final-e2e.log` (`59/59` passed) confirm the final state.

The three published destination routes and 33 drafts remain in their existing states. Madurai, Hampi, Araku Valley, Hyderabad and Puducherry were checked as unavailable destination routes where applicable. Draft readiness and approval require separate source, practical access, photography and publication review. The approved regional layout, motion and other production experiences require no changes for the batch.

### Final production validation

The build generated 49/49 pages and passed TypeScript. Image, fact and publication audits reported zero errors. Registry sync reported 134 unchanged assets and zero missing references. The unit suite passed. Repository-wide ESLint exited successfully with one inherited warning for a native image in the private hero lab. The production Playwright suite passed all 59 tests and includes the nine established viewport sweeps. The five new regional regressions check widths of 1440, 390 and 320 px, actual scrolling and decoding of every new regional photograph, chapter geometry, attribution and draft boundaries. The final logs are `.cache/puducherry-build.log` and `.cache/puducherry-e2e.log`.

For local review, use the preview command above and open [Tamil Nadu](http://127.0.0.1:3070/states/tamil-nadu), [Karnataka](http://127.0.0.1:3070/states/karnataka), [Andhra Pradesh](http://127.0.0.1:3070/states/andhra-pradesh), [Telangana](http://127.0.0.1:3070/states/telangana) and [Puducherry](http://127.0.0.1:3070/states/puducherry).

### Remaining limitations

Field performance, physical-device testing, manual screen-reader testing and an independent clean installation remain open. The local run uses the owner-provisioned Switzer font. Originals, diagnostics and evidence stay in ignored local directories. The new southern batch is uncommitted pending owner review. Public deployment remains blocked pending security clearance. Documentary production and rights clearance remain for Phase 11.

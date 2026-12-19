# Kerala reference quality review

## Blank photograph diagnosis

The earlier screenshot jumped straight to the Wayanad heading and captured the viewport before the preceding Pattanam image decoded. Its explicit image-decode wait applied only to the later Wayanad plate. The reserved area above the Pattanam caption was therefore visible before its image pixels.

I reproduced that sequence on the current production build in clean Chrome contexts with a throttled network. The table compares Pattanam at the same scroll position before and after decoding. The image optimizer returned HTTP 200. There was no hidden ancestor, opacity change or dimension change.

| Viewport | Reserved frame | At capture | After decode |
| --- | ---: | --- | --- |
| 1440 × 900 | 640 × 480 px | `complete=false`, `naturalWidth=0`, opacity 1 | `complete=true`, `naturalWidth=640`, opacity 1 |
| 390 × 844 | 347.13 × 260.34 px | `complete=false`, `naturalWidth=0`, opacity 1 | `complete=true`, `naturalWidth=351`, opacity 1 |

In separate desktop and emulated-mobile sessions with normal motion, trusted wheel input brought all nine chapter photographs and the existing arrival photograph into view. All ten decoded and displayed on each viewport. Every image response was HTTP 200, there were no image request failures or page errors, and document width matched viewport width. The review captures were taken after scrolling and verifying each photograph’s decoded dimensions. The investigation found a capture-timing issue. Application code, lazy loading and reserved dimensions were preserved.

| Evidence | Desktop | Mobile |
| --- | --- | --- |
| Full page after decoding | [1440 px](../../.cache/kerala-photo-qa/desktop-full.png) | [390 px](../../.cache/kerala-photo-qa/mobile-full.png) |
| Pattanam chapter | [Desktop](../../.cache/kerala-photo-qa/desktop-pattanam.png) | [Mobile](../../.cache/kerala-photo-qa/mobile-pattanam.png) |
| Wayanad chapter | [Desktop](../../.cache/kerala-photo-qa/desktop-wayanad.png) | [Mobile](../../.cache/kerala-photo-qa/mobile-wayanad.png) |
| Coastal chapter | [Desktop](../../.cache/kerala-photo-qa/desktop-coastal.png) | [Mobile](../../.cache/kerala-photo-qa/mobile-coastal.png) |
| Same-scroll reproduction | [Before decode](../../.cache/kerala-photo-qa/desktop-before-decode.png) · [After decode](../../.cache/kerala-photo-qa/desktop-after-decode.png) | [Before decode](../../.cache/kerala-photo-qa/mobile-before-decode.png) · [After decode](../../.cache/kerala-photo-qa/mobile-after-decode.png) |

Raw measurements are in `.cache/kerala-photo-qa/results.json`. Full-page screenshots are large and use CSS-pixel output. Screenshots remain outside tracked production assets.

The existing Kerala Playwright regression passed against production build `jQW3sr1lhqviDI3eJKM56`. Fact and image audits, the credits synchronization dry run and the Git diff check passed. The latest full suite remains the 54-test run on this same build. This pass changed review documentation and capture tooling only, so the build and full suite did not need to be repeated.

## Editorial review

The regional arrival, navigation and motion stay as approved. The encyclopedia chapters use the existing State page sections and approved prose and credit patterns.

| Concern | Review |
| --- | --- |
| Desktop space and text proportion | At 1440 px, Pattanam’s chapter region is 1282 px wide, its prose is 498 px, and its plate is 640 px. At 390 px, the chapter, prose and plate measure about 347 px. The right-hand desktop area remains after photographs load. |
| Heading hierarchy | Chapter landmarks are named by H3 headings below the regional knowledge H2. Measured sizes are 24 px for the H2, 18.72 px for the H3 and 16 px for prose. The visual step is modest. |
| Vertical rhythm | Existing section margins and per-paragraph source blocks make some chapter transitions feel long. The tall portraits also introduce more vertical distance than the landscape plates. |
| Photo placement | Photos follow the relevant chapter prose. Images retain their native ratio and have a visible caption, creator, source and licence. The modern Pattanam museum exterior illustrates the site today. It provides no visual evidence of the ancient wharf or excavated ceramics. |
| Source repetition | Evidence appears immediately after each claim so the reader can see which source supports it. Some institutional links and verification dates repeat across a chapter. |

The approval scope for this pass preserves these layout and typography choices. No editorial layout changes are proposed for implementation in this pass.

## Coverage against the 14 substantive categories

| Category | Chapters and evidence | Missing or thin |
| --- | --- | --- |
| 1. Identity and introduction | From the Ghats to the backwaters; The state and the port. Landscape transect and state formation. | A stronger account of how northern, central and southern Kerala differ, including urban Kerala. |
| 2. Geography, landscapes and climate | From the Ghats to the backwaters; Farms on the Wayanad uplands. Physiography, monsoons and paddy upland contrast. | Major river basins, estuarine ecology, and district-specific climate data from IMD or an equivalent authority. |
| 3. History and historical significance | The state and the port; Reading the coast through pottery. Early trade, Travancore’s 1936 proclamation and state formation in 1956. | Medieval polities and trade, colonial and labour histories, and post-1956 developments. |
| 4. Culture and traditions | Ritual, theatre and making; Banana leaves and Malabar kitchens. North Malabar Theyyam and practices around Onam. | Community-authored perspectives and a wider range of religious and secular practices. |
| 5. Cuisine and culinary heritage | Banana leaves and Malabar kitchens; Fishing work on the coast. Sadya, Malabar foodways and dried-fish livelihoods. | Ingredient histories, cooking methods beyond the examples, and community-specific culinary traditions outside the two anchors. |
| 6. Festivals and celebrations | Banana leaves and Malabar kitchens; Ritual, theatre and making. Onam and the local observances around Theyyam. | Vishu and other festival traditions, with sources that distinguish household, temple and community practice. |
| 7. Languages and linguistic diversity | The state and the port. Explicitly dated 2011 mother-tongue counts for Kasaragod and Thiruvananthapuram, plus research on Tulu learning support. | More districts and evidence on additional languages and present-day usage. |
| 8. Communities and livelihoods | From the Ghats to the backwaters; Farms on the Wayanad uplands; Ritual, theatre and making; The handlooms of Balaramapuram; Fishing work on the coast; Places to read in the field. | First-person and cooperative sources, and more account of inland, Adivasi and urban livelihoods. |
| 9. Arts, crafts, music and dance | Ritual, theatre and making; The handlooms of Balaramapuram. Kutiyattam, Theyyam, handloom and bell-metal work. | Dedicated coverage of music, dance and additional craft practices, with practitioner sources. |
| 10. Architecture and built heritage | The state and the port; Reading the coast through pottery. Mattancherry Palace, the Alappuzha lighthouse, and excavation evidence. | Buildings and construction traditions outside these examples, including vernacular and living religious architecture where sourced. |
| 11. Nature, wildlife and conservation | Places to read in the field. Periyar, Thattekad and village eco-development. | Habitat-specific ecology, species and pressures, other protected areas and guidance from their managing authorities. |
| 12. Significant destinations | Places to read in the field; The state and the port; Reading the coast through pottery; Farms on the Wayanad uplands. A small selection of field stops. | Northern coastal and southern heritage coverage. Destination records retain their existing publication status. |
| 13. Regional experiences | Farms on the Wayanad uplands; Places to read in the field; The handlooms of Balaramapuram. Tea, cooperative crafts and responsible-tourism visits. | More community-led options and current access verification for individual hosts. |
| 14. Practical information and responsible travel | Places to read in the field; Farms on the Wayanad uplands; Ritual, theatre and making. Host permission, changing access and weather guidance. | Verified transport, physical accessibility and operator-specific information. |

All 14 categories have material in the reference. The table records gaps in depth and representation for a later, separately reviewed content pass. This pass makes no new factual claims in the application.

## Photography coverage

The nine regional images cover a Kuttanad canal, Alappuzha Lighthouse, the Pattanam Excavation Museum exterior, Wayanad tea, Onam sadya, Theyyam, the Balaramapuram Handloom House, Kovalam fishing work and Periyar Lake. The pre-existing Alleppey arrival photograph is a separate tenth image on the page.

The library is 10–19 regional plates below the planning range of approximately 19–28. Coverage gaps give a better acquisition brief than the count. High-value candidates include actual Pattanam artefacts with cleared museum photography, handloom work with consent, another coastal livelihood such as fish processing, non-plantation upland agriculture, and a distinct habitat or wildlife subject beyond a second lake view. Accept updates only where location, subject, creator and licence can be independently verified. The nine existing plates and their attribution remain intact.

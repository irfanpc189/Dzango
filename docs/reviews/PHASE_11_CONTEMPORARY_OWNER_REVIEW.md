# India in Motion contemporary screening packet

The owner approved the existing unified archive, layout, typography, motion and screening player. This packet is for film selection. The six already approved public releases remain available. The three new releases are private and need title-specific clearance before publication. The [refresh research](../research/PHASE_11_CONTEMPORARY_FILM_REFRESH.md) reviews the 36 earlier records and the nationwide leads, holds and potential replacements.

## First screenings

| Order and exact release | Why to screen it | Evidence and intended placement |
| --- | --- | --- |
| 1. **Into the Depths** (16:44) · Roundglass Sustain · 8 Nov 2024 | A diver’s perspective, a night dive and conversations with a marine biologist provide a concrete way into reef ecology. First featured challenger if filmmaking, accessibility and editorial checks support it. | Samreen Farooqui, with marine biologist Diksha Dikshit. The publisher identifies the Andaman Sea. Propose Andaman and Nicobar Islands, `an-coral-ecosystems`. No Havelock placement. Wildlife/ecology. [Official source](https://www.youtube.com/watch?v=lZEkOATLKJ8) · [Private preview](http://127.0.0.1:3382/film-player-review?film=into-the-depths-roundglass) |
| 2. **Ajrakh: Timeless Prints of Kutch \| A documentary by Fashion Communication at IIAD** (11:40) · UDIT / IIAD · 6 Sep 2025 | A student-made process film with named photography, editing, writing and sound credits. Review artisan voices, cutting rhythm and craft accuracy. | Directed and produced by IIAD Fashion Communication students, with individual credits in the official description. Propose the Kutch guide and Gujarat archive filter. Keep out of the region’s Patan patola chapter. Craft. [Official source](https://www.youtube.com/watch?v=9uLvFrqTZq4) · [Private preview](http://127.0.0.1:3382/film-player-review?film=ajrakh-timeless-prints-iiad) |
| 3. **Life in India’s Most Remote Place \| Himalayan Nomads of Changthang Ladakh** (22:40) · Kanishk Gupta · 18 Oct 2024 | Structured around daily work, herds and the people doing that work. The longer runtime is justified for review by the variety of activities and the prospect of seeing the same community beyond a brief profile. | Filmed and published by Kanishk Gupta. The creator identifies Changthang in Ladakh. Propose `changpa-herding-and-pashmina-wool` only. It complements the current Buddhist chanting film and leaves the destination guide assignment open. Communities. [Official source](https://www.youtube.com/watch?v=p_4o2haEQsE) · [Private preview](http://127.0.0.1:3382/film-player-review?film=changthang-nomads-gupta) |

Total runtime **51:04**. With time for just one film, start with *Into the Depths*. A separate independent Delhi short, *Shab-Parak*, is the first reserve. Its source is available, with a suitable contextual cover and English subtitle usability still open. [Official Nagari release](https://www.youtube.com/watch?v=HkCnK6uhsyY)

## Evidence by release

Official sources and public metadata checked 23 December 2026. All three watch pages and their public oEmbed endpoints returned HTTP 200, with the provider advertising embeddability on each release. This supports provider-player review only. It leaves live local and eventual production-origin playback, actual captions and spoken-language verification open. The refresh supplied no new viewing or transcript evidence.

A single live Chrome attempt opened the approved private embed for *Into the Depths* and pressed the provider's Play control. Four samples over eight seconds reported a playhead of 0, `paused=false`, and media ready state 1. The precise cause remains unconfirmed. Full viewing, live captions and audio cleanup still need owner-local verification for all three exact releases. No additional live stall diagnostics were run.

| Film | Provider metadata | Contextual cleared cover | Candidate-specific screening questions |
| --- | --- | --- | --- |
| Into the Depths | English edition. English GB track listed alongside English ASR. Advertised rendition height up to 1080. Publisher links to a separate Hindi cut, outside this review. | Andaman reef, Ritiks, CC BY-SA 3.0. [Commons](https://commons.wikimedia.org/wiki/File:The_Coral_Reef_at_the_Andaman_Islands.jpg) | Is the diver-and-scientist exchange coherent for a new audience? Does English CC cover the marine terminology and audible speech? Confirm closing production credits, dive sites if mentioned, and whether the footage models responsible reef interaction. |
| Ajrakh: Timeless Prints of Kutch | Hindi ASR advertised. No English selectable track found in metadata. Spoken languages and any embedded translations remain open. Advertised height up to 720. | Prag Mahal in Bhuj, Sangita Pujara, CC BY-SA 3.0. This is a labelled regional cover for review. Prefer a cleared craft-specific photograph for publication. [Commons](https://commons.wikimedia.org/wiki/File:Prag_Mahal_Bhuj_Kutch.jpg) | Are artisan voices translated clearly? Identify workshop geography and speakers. Check the uploader description’s 4,000-year claim against what the cut says and how it is sourced. Confirm the named rolling credits, audio balance and image clarity. |
| Himalayan Nomads of Changthang Ladakh | English (India), Bengali, Marathi, Nepali, Tamil, Telugu, Tibetan and Urdu listed in addition to Hindi ASR. Advertised height up to 2160. Neither the track list nor description establishes all spoken languages. | Pashmina goat and kid, Rahul Ajmera, CC BY-SA 4.0. [Commons](https://commons.wikimedia.org/wiki/File:Pashmina_Goat_and_kid.jpg) | Can the audience understand the herders’ own speech? Flag reductive “remote” or “dying lifestyle” framing and identify any commercial segment. Confirm credits and avoid treating any mountain activity as advice. |

All three covers come from the approved image registry. They are contextual photographs with their own credits. No provider stills were acquired.

## How to report screening results

For each film, watch the exact linked cut in full and note any concerns with picture, sound, pacing, geographical claims, cultural context, travel or wildlife behaviour, sponsorship or creator attribution. Use the private preview to verify playback through the ending, seek and resume, identify caption type and usability, and confirm that closing immediately stops the sound. Record the actual spoken languages, any translation gaps, final credits and the desired placement. Note a timestamp for anything the editorial team should review. A useful outcome is **approve, hold or exclude**, with a separate decision on whether *Into the Depths* should challenge Choora for the feature.

Use the existing localhost-only review route. If the review process is no longer running, start the verified local distribution in an independent PowerShell window.

```powershell
Set-Location C:\dev\DZONGA
$env:DZONGA_LOCAL_DIST = '1'
$env:DZONGA_FILM_REVIEW = '1'
npx next start -H 127.0.0.1 -p 3382
```

Leave the review flag unset on normal production. The three private films never enter normal archive, metadata or chapter discovery. Publication and feature changes await owner viewing and approval.

## Technical evidence

- TypeScript, ESLint and all five unit-test commands passed. The film audit reported 39 records and six published, with zero errors. The provider health check reported zero issues across all 39 public source/endpoint pairs.
- Both distributions generated 83 static routes and retained the existing dynamically gated review endpoint. The sitemap returned 77 entries. The content audits reported 936 facts, 530 cleared photographs and 36 published destinations with zero errors. Credits dry-run left 530 records unchanged.
- Production Playwright passed 131 tests with four opt-in tests skipped. The isolated review suite passed four mock tests with its production-only test skipped. The production suite checked archive search, geography, featured selection, nine viewports, no-JavaScript access, published placement and all 33 draft boundaries. The mock suite checked all 39 covers and provider IDs, deferred playback, keyboard dismissal, focus restoration, history and stall recovery.
- The inherited registry records, publication selector, public archive, player and styling are intact. A scan of both build distributions’ public static assets found none of the three new draft IDs or provider video IDs.
- The six private-coverage screenshots under `.cache/phase11-refresh/` show each cover at 1440×900 and 390×844. Chrome measured zero horizontal overflow, zero page errors and zero provider requests before Play. The longest titles wrap on mobile. The packet shows exact source titles for screening, with eventual catalogue naming open at publication review.
- Phase 11F’s mobile archive baseline remains historical evidence (LCP 1.876 s and CLS 0.000637). This is a private-registry change with the same published archive and assets, so there is no new public performance comparison.

# Phase 11 contemporary integration review

Starting point: `175bd05`. Owner approval covers the creative selection of the six films listed below and the existing unified archive and player. It leaves title-specific licensing, English accessibility and live player verification open.

| Approved film | Registry and private preview | Proposed placement | Release-specific open checks |
| --- | --- | --- | --- |
| Raat ki Jagmag | [New draft](http://127.0.0.1:3385/film-player-review?film=raat-ki-jagmag) | Gujarat, Ahmedabad neighbourhoods | Gujarati dialogue, English translation, vendor credits and exact release permission. |
| Shab-Parak | [New draft](http://127.0.0.1:3385/film-player-review?film=shab-parak) | Delhi regional discovery. No Shahjahanabad or Old Delhi assignment. | Identify spoken languages and usable translation. Find a cover relevant to the night bus before publication. |
| Into the Depths | [Existing draft](http://127.0.0.1:3385/film-player-review?film=into-the-depths-roundglass) | Andaman and Nicobar Islands, coral ecosystems | English track usability, final credits and dive-site verification before any guide association. The earlier private embed playhead stayed at zero. |
| Janwaar | [New draft](http://127.0.0.1:3385/film-player-review?film=janwaar-skateboarding) | Madhya Pradesh regional discovery, Janwaar near Panna | Confirm official distributor authority, full credits, English translation, portrayal of children and caste, and source a Janwaar cover. |
| West Sikkim journey | [New draft](http://127.0.0.1:3385/film-player-review?film=west-sikkim-ronnie-barty) | Sikkim, Rabdentse chapter | English translation for local contributors, filming consent and commercial disclosures. No Gangtok assignment. |
| The Last Honey Hunter | [New draft](http://127.0.0.1:3385/film-player-review?film=last-honey-hunter-wui) | Nagaland regional discovery, Wui, Noklak | Verify Wui speech translation, end credits and community framing, and seek Wui-specific photography. No Kohima assignment. |

See the [owner screening packet](PHASE_11_CONTEMPORARY_OWNER_REVIEW.md) for official sources, verified dates, runtimes and creators. Existing cleared covers support private contextual review and are credited separately from the film. Three proposals remain regional discoveries without an inline chapter because the existing chapters concern other localities or subjects. No new destination associations were added.

All six selections remain private. Full exact-release viewing and usable captions, playback through the ending with sound, seeking, native controls and immediate audio stop on dismissal need confirmation for each exact embed. Provider health checks establish source availability and eligibility signals. Mock-player tests establish application lifecycle and isolation. Neither supplies live clearance. Use approved provider delivery only. No repeat stall investigation is needed without new evidence.

## Catalogue disposition

| Measure | Previous | Now |
| --- | ---: | ---: |
| Total registry records | 39 | 44 |
| Published | 6 | 6 |
| Private drafts | 33 | 38 |
| Contemporary shortlist registered | 3 | 8 |
| Public placements | 7 | 7 |
| Published regional coverage | 6 | 6 |
| Published destination coverage | 1 | 1 |

Zero films were newly cleared, published or replaced. Retain Choora, The Sewn Boats of Kerala, Mon Shugu, Sankirtana, Buddhist Chanting of Ladakh and Sohrai Murals. Choora remains featured. Into the Depths is the proposed challenger once clearance is complete. The other nine shortlisted films retain their research dispositions, including the two already registered in the earlier refresh.

## Local review

Start the built local distribution on loopback with the review flag enabled.

```powershell
Set-Location C:\dev\DZONGA
$env:DZONGA_LOCAL_DIST = '1'
$env:DZONGA_FILM_REVIEW = '1'
npx next start -H 127.0.0.1 -p 3385
```

Leave the review flag unset on normal production. Phase 11 stays open pending title-level clearance.

## Live playback evidence

Isolated Chrome opened the official embeds and activated the provider Play control once for each newly registered film. In all five cases the media clock read 0 immediately after activation and still read 0 after five seconds. Four were at media ready state 1 and West Sikkim was at ready state 4 at the final sample. The cause is unknown. A dismissal snapshot showed the iframe absent for Raat ki Jagmag, West Sikkim and The Last Honey Hunter. The immediate snapshot still showed it for Shab-Parak and Janwaar, with no settled live dismissal or audio evidence from that probe. Into the Depths retains the earlier separately recorded zero-clock result. Full live playback, sound, captions, seeking and cleanup remain owner checks. No footage was downloaded or viewed in full.

## Technical evidence

- Both builds generated 83 static routes and 77 sitemap URLs. Build audits reported 530 cleared images, 936 verified facts, 36 published destinations and 44 film records with zero errors. Credits dry-run matched all 530. Official endpoint health checks passed for all 44 records.
- All six opt-in links returned HTTP 200 at port 3385. The standard archive returned HTTP 200 at [port 3384](http://127.0.0.1:3384/films), with Choora featured and the review route returning HTTP 404. No new draft IDs were found in the public static assets of either build.
- TypeScript, ESLint and five unit suites passed. Production Playwright passed 131 tests with four opt-in tests skipped. The separate review suite passed four mock tests with the production-only test skipped. The mock review verified cover decoding and exact embeds for all 44 records. Archive tests covered draft isolation, source-only/no-JavaScript access, filtering, nine viewports and feature selection. Mock dismissal and focus restoration passed.

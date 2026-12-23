# Final cinematic catalogue transformation

The [final owner screening packet](PHASE_11_FINAL_OWNER_SCREENING.md) records later owner-confirmed Changthang video and audio playback and gives one set of links for all 12 films. The isolated-browser observations below describe the earlier validation environment.

The owner's mandatory standard takes precedence over earlier retention decisions. The [comparison of all 44 titles](../research/PHASE_11_CINEMATIC_FILM_SELECTION.md) distinguishes evidence-backed screening priorities from creative approval after viewing. Cinematography, grading, sound, editing and overall contemporary quality were not established through full new viewing. Earlier creative selection or rights clearance alone cannot qualify a film under the new standard.

| Measure | Before | After |
| --- | ---: | ---: |
| Registry records preserved | 44 | 44 |
| Public films | 6 | 0 |
| Private drafts | 38 | 44 |
| Public placements | 7 | 0 |
| Public regions / destinations with a film | 6 / 1 | 0 / 0 |
| First-line candidates | 12 | 12 |

Removed six previously public films: Choora, The Sewn Boats of Kerala, Mon Shugu, Sankirtana, Buddhist Chanting of Ladakh and Sohrai Murals. The three older specialist releases (Sewn Boats, Sankirtana and Buddhist Chanting) remain deferred in the curatorial review. Choora, Mon Shugu and Sohrai are eligible for renewed screening, pending full creative evidence. No other films were promoted. The former regional and destination assignments, historical availability and rights evidence are preserved in the private registry. No film is featured.

The single `/films` archive remains an accessible navigation destination. Film panels, posters, player controls, filters and video structured data are absent when there are no published films. The archive explains the pause and links to the atlas. The existing populated composition and screening player remain available for approved releases. Publishing now requires a dated `cinematicReview` entry backed by full exact-release viewing. The registry audit rejects a missing review and the public selector does not expose a release without that record.

## Clearance order

Screen the [12 active private candidates](../research/PHASE_11_CINEMATIC_FILM_SELECTION.md#active-editorial-queue), beginning with Changthang, West Sikkim, Into the Depths, Shab-Parak, Raat ki Jagmag, Janwaar and the Wui honey short. The [screening and integration records](PHASE_11_CONTEMPORARY_INTEGRATION_REVIEW.md) preserve prior metadata, placement and licensing findings. These are screening priorities rather than publication credit. Full viewing, verified soundtrack and grading, pace, factual framing, translated speech, rights and production-origin access, playback with sound, seeking and dismissal remain required for the applicable release. Prior isolated Chrome tests of the six priority selections showed stalled playback clocks. The precise cause remains open.

In this pass, isolated Chrome activated the exact official embeds of Choora and the Changthang film through the private player. Both playheads remained at zero after five seconds. The iframe cleared on each dismissal, with no evidence of live audio having started. No footage from either film was reviewed for creative clearance. The provider endpoint health check found zero issues across all 44 records.

## Verification

- Both production distributions generated 83 static routes. TypeScript, ESLint, unit tests and the image, fact, destination and film audits passed. The Credits dry-run matched all 530 records. The registry audit reported 44 films and zero published, with zero errors.
- The [production preview](http://127.0.0.1:3389/films) returned HTTP 200 with the empty catalogue message. The same server returned 404 for the private review route. The [private Choora preview](http://127.0.0.1:3390/film-player-review?film=choora-ncf) uses the existing opt-in player. No withdrawn provider ID was found in either build’s public static assets.
- Production Playwright passed 121 with six skipped. Four skips are opt-in review tests and two are exercises of formerly public film controls on now-empty placements. The opt-in suite passed all four mock-player tests, including exact cover and embed checks for 44 records, with one production-only test skipped. Nine-viewports and no-JavaScript checks passed for the empty archive. Mock results do not establish live playback.

# Phase 11B screening review

## Application

The reusable FilmChapter renders a cleared still, separate photographic and film credits, language, duration, captions where verified, and the original source. FilmScreening uses a native modal dialog, an intentional provider-labelled trigger, a short scale transition and reduced-motion handling. The application leaves playback and fullscreen controls with the official provider. It loads no iframe until activation. On close or navigation it removes the frame, and after dismissal focus returns to Play. The original source remains available with scripts disabled. The load deadline covers a frame that does not finish loading. A provider error shown inside a loaded cross-origin frame remains the provider's own UI, with the original-source link always available outside it.

The synthetic review record is separate from the film catalogue. The review endpoint returns 404 unless the server is explicitly started with the local review flag. Leave that flag unset on deployed servers. For local review of the production build:

```powershell
Set-Location C:\dev\DZONGA
$env:DZONGA_FILM_REVIEW = '1'
npm run start -- -H 127.0.0.1 -p 3357
```

Open [the local screening review](http://127.0.0.1:3357/film-player-review). Cover and metadata are labelled as a sample. The button contacts the official YouTube API example player when exercised outside the automated mock. The page is not listed in the sitemap.

## Live playback

The owner manually confirmed three live playback passes on the Phase 11B baseline `a42784cc1ec32a00582751f84cba812aacd06ee9`.

| Manual check | Owner result |
| --- | --- |
| Normal YouTube playback | PASS |
| Google's official embedded player | PASS |
| DZÖNGA documentary player | PASS |

These results establish live playback in the owner's environment. The automated browser evidence still consists of mock lifecycle passes and the earlier stalled live probes. The stall is suspected to be specific to the isolated Chrome environment. Its exact cause remains unconfirmed.

An isolated Chrome comparison used trusted clicks in the official privacy-enhanced iframe, a loopback referrer, and Google's API reference upload as the control. Embed and media requests succeeded. All three initial uploads had an unpaused media element at readyState 4 and about 20–23 seconds buffered. Across three samples their playheads stayed near 0.02 seconds. Chrome reported VP9 and AVC support. This reproduces the stall independently of DZÖNGA and on a non-UNESCO upload. It does not isolate the host media clock, automation configuration or a provider-side cause. The additional mute-control attempt did not change the sampled mute state and is inconclusive. No restrictions, consent pages or entitlement checks were bypassed. [Official YouTube API reference](https://developers.google.com/youtube/iframe_api_reference)

| Upload | Verified from provider or archive | Open |
| --- | --- | --- |
| Durga Puja in Kolkata | UNESCO upload player reported 632.521 seconds. The nine-minute archive record credits Meghdut Rudra and Ramprashad Gain as directors and producers, with India's Ministry of Culture as coproducer or sponsor. [Archive](https://www.unesco.org/archives/multimedia/document-5613) · [Upload](https://www.youtube.com/watch?v=Az8SGiqk9-o) | Archive and upload are different durations. Exact upload credits, caption language and sustained playback remain unverified. |
| Yoga, India | UNESCO upload player reported 69.781 seconds. The earlier browser check did not find available captions. [Archive](https://ich.unesco.org/en/video/36562) · [Upload](https://www.youtube.com/watch?v=NN7TtWOkA1g) | Verify release credits, caption availability and geographic relevance after sustained playback is available. |
| Kutiyattam, Sanskrit Theatre | Alternate UNESCO upload player reported 263.021 seconds. It reproduced the same stall. [Archive](https://ich.unesco.org/en/video/41572) · [Upload](https://www.youtube.com/watch?v=sHGfu-wdVfw) | Exact credits and captions remain open. |
| Sankirtana, ritual singing, drumming and dancing of Manipur | Preliminary archive lead. UNESCO credits the listed version to Sangeet Natak Akademi, 2009. [Archive](https://ich.unesco.org/en/video/20499) | Match the exact upload and verify duration, credits, captions and playback. |

The Phase 11C handover records the owner's final approval of the player design, opening and closing animations, and desktop and mobile layouts. The owner also confirmed live captions and that audio stopped immediately after closing on the reviewed player. These are manual checks in the owner's environment. Candidate-specific captions, exact release duration and attribution, and production-origin consent and availability still require documentary-level evidence. The cause of the isolated Chrome stall remains unconfirmed.

## Browser evidence

Three mock lifecycle tests passed. They checked zero eager provider requests, desktop and mobile activation, focus on Close, Escape and restored focus, iframe removal, Back restoration, timeout, retry and reduced-motion handling. The review cover had zero unintended horizontal overflow across all nine established viewport widths and the original source was visible with JavaScript disabled. Live audio cleanup and manual screen-reader checks remain open.

The existing axe-core scanner reported zero WCAG 2.0 and 2.1 A/AA violations across four scoped checks, covering the chapter and open dialog at 1440 px and 390 px. The mobile check opened the dialog with touch emulation. The embedded provider controls were simulated in these scans.

The desktop and mobile mock recordings, paired screenshots, delivery logs and measured browser data are under `.cache/phase11b/`. Home made zero film or provider requests in both builds. One paired mobile-width sample counted 207,763 versus 214,557 encoded JavaScript bytes (+6,794 bytes). No film iframe or film route request was observed on Home. This transfer snapshot does not establish a timing regression.

Three matched 390 × 844 resting-home runs per build with 4× CPU slowdown and a 1.6 Mbps downlink measured median LCP of 1.436 s before and 1.440 s on the candidate build, with maximum measured CLS of 0.000176 on each. The subsequent cover-path correction was confined to the opt-in film route. The photo is now verified to decode in the desktop and mobile mock cases before screenshots are taken.

Both final production distributions generated 82/82 static routes. TypeScript, ESLint, unit tests and image, fact, publication and film audits passed. The Credits dry-run left all 530 records unchanged. The full final production Playwright run passed 114 tests in 5.4 minutes, including the existing 113 checks and the review-route 404 check. The three opt-in scenarios were skipped on ordinary production and all passed separately on the review server. The review server returned HTTP 200 and both sitemaps retained 76 URLs. Final screenshots are in `final-review-tests/` and the mock recordings are `final-screening-1440.webm` and `final-screening-390.webm` within the local evidence directory.

# Phase 11 documentary review

11A establishes the registry and the rights boundary. The film audit checks source and evidence URLs, duplicate IDs and provider records, attribution, registration date and availability, cover provenance, geographic references and published playback eligibility. Regression fixtures exercise acceptance and rejection without third-party network calls or real media.

The application continues to serve the approved destination and regional catalogue. Public film integration, visual comparison, playback, external network timing, captions, nationwide coverage and archive routes will be assessed in later subphases. The [phase progress log](../phases/PHASE_11_PROGRESS.md) records the recovery point.

## 11A verification

Both production builds generated 82/82 routes. The full Playwright suite passed 113/113, including all 36 published destinations, 36 regional monographs and both Atlas lenses. TypeScript, unit tests and the image, fact, publication and film audits passed. ESLint produced the existing hero lab image warning and zero errors. The audits reverified 936 facts and 530 cleared photos. The zero-film registry did not change the 76 sitemap URLs or add a public route.

## Preliminary player evidence

Loopback Chrome embeds returned HTTP 200 and displayed the official UNESCO player and an opening frame after activation. Playback stalled near the first frame despite a 30-second wait. Isolated headed Chrome reproduced the Durga Puja stall. The player reported roughly 10:33 for the current Durga Puja cut, while the UNESCO archive lists nine minutes. Its player had a caption control, but the language and actual captions were not verified. The 1:10 Yoga upload reported no captions. No complete film was watched or cleared. The candidate evidence and the remaining checks are in the [phase progress log](../phases/PHASE_11_PROGRESS.md). Raw browser evidence remains local under .cache/phase11a.

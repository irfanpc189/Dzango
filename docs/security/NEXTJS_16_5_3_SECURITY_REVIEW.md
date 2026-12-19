# Next.js 16.5 security patch review

The approved Switzer workflow is secured at `43f4fcb4ab9a47fdc50e1bb08ba186d6d2ce120e`. Its recorded baseline is 112 Playwright passes, 49 production routes in each distribution and 14 exact typography comparisons. Vercel Build Output API generation remains blocked on linked settings and was not part of that verification. The provider-access licensing question remains open. [Switzer workflow](../operations/SWITZER_PRODUCTION_BUILD.md)

## Selection and coverage

Upgrade both `next` and `eslint-config-next` from 16.5.1 to 16.5.3. The framework release is in the same stable minor series and includes the 16.5.2 security fixes. The publisher's advisory index and releases checked during this review did not identify a newer applicable fix for this stable line. The npm manifest requires Node ≥20.9.0 and accepts React and React DOM 19.x. The verification runner uses Node 24.20.0 and React/React DOM 19.3.1. No React, GSAP, Lenis or Playwright version changes are included. The lockfile changes are the two direct Next packages, their Next environment and ESLint-plugin packages, and platform SWC artifacts. An unrelated `fastq` update proposed by npm was excluded. [Release 16.5.3](https://github.com/vercel/next.js/releases/tag/v16.5.3) · [Advisory index](https://github.com/vercel/next.js/security/advisories)

All eight December 15 entries below list `>=16.0.0, <=16.5.1` as the affected stable 16.x range and 16.5.2 as the first fixed version. This table tracks package-version exposure. Each advisory lists configuration or application-specific conditions for exposure.

| Severity | Area | Official advisory |
| --- | --- | --- |
| High | App Router Server Action credential disclosure | [GHSA-4f2j-f7g9-g3gf](https://github.com/vercel/next.js/security/advisories/GHSA-4f2j-f7g9-g3gf) |
| High | Build-directory exposure | [GHSA-rq6j-fh97-5944](https://github.com/vercel/next.js/security/advisories/GHSA-rq6j-fh97-5944) |
| High | Streaming route handler denial of service | [GHSA-88fg-wmqf-r2vf](https://github.com/vercel/next.js/security/advisories/GHSA-88fg-wmqf-r2vf) |
| High | TIFF image optimization denial of service | [GHSA-8887-pcm3-cj28](https://github.com/vercel/next.js/security/advisories/GHSA-8887-pcm3-cj28) |
| High | Self-hosted image optimization denial of service | [GHSA-7v27-pfr2-q832](https://github.com/vercel/next.js/security/advisories/GHSA-7v27-pfr2-q832) |
| Moderate | App Router link prefetch XSS | [GHSA-v7pf-f7p7-pj9g](https://github.com/vercel/next.js/security/advisories/GHSA-v7pf-f7p7-pj9g) |
| Moderate | Proxy authorization bypass | [GHSA-v3w4-h9c5-whmh](https://github.com/vercel/next.js/security/advisories/GHSA-v3w4-h9c5-whmh) |
| Moderate | Turbopack font fetch trust | [GHSA-ccxq-p9j9-rxm5](https://github.com/vercel/next.js/security/advisories/GHSA-ccxq-p9j9-rxm5) |

## Build and browser verification

Full and production-only npm audits both returned zero findings against the final lockfile. The package advisory review above independently establishes the selected version's coverage. TypeScript, all four unit suites, and ESLint passed. ESLint reported zero errors and the existing private hero-lab image warning.

A Git export of the font checkpoint had no local font, configuration secrets, build caches or dependencies. The export received only the pending package manifests and the authorized Switzer WOFF2 through the checkpointed provisioning command. A locked install and both production builds passed. Each distribution generated 49 routes and emitted the exact approved font. The image, fact and publication audits returned 474 cleared photographs, 820 facts, and three published destinations. Credits dry-run confirmed 474 unchanged records and zero missing references. [Default build](../../.cache/next-security-1653/default.log) · [Isolated build](../../.cache/next-security-1653/local.log) · [Credits](../../.cache/next-security-1653/credits-final.log)

The baseline and upgraded Chrome previews matched all 81 comparisons across nine route families or representative pages at nine viewport sizes. The measured elements covered the headline and its line boxes, selected editorial and gallery frames, navigation, body width, colors, padding and margins. Every comparison used the same approved Switzer bytes with no observed Fontshare requests. Application source, styles, assets and framework configuration stayed outside the upgrade. [Resting geometry and typography](../../.cache/next-security-1653/resting-parity.json)

The complete suite passed **112/112**. Coverage included the nine viewport sweeps, all 36 regional monographs, isolation of all 33 draft destinations, the signature introduction, Five Treasures, the protected Explore selector, the Living Atlas, gallery focus and navigation, and exact homepage return and history restoration. Both distributions had identical route manifests. The upgraded preview matched all 49 baseline HTTP statuses, including 47 successful routes and the expected 404 and 500 framework error routes. [Playwright log](../../.cache/next-security-1653/e2e.log) · [Route responses](../../.cache/next-security-1653/route-status.json)

## Matched mobile performance

Three fresh Pixel 7 Chrome contexts per route and version used the same loopback machine at 4× CPU slowdown, 150 ms RTT and 1.6 Mbps download. Server image caches were warm. These six samples per route indicate lab differences and do not measure physical-device performance or frame delivery.

| Route | Median LCP 16.5.1 | Median LCP 16.5.3 | Maximum CLS, both versions | Longest task, previous → updated |
| --- | ---: | ---: | ---: | ---: |
| Home | 1,872 ms | 1,900 ms | 0 | 212 → 212 ms |
| Explore | 1,444 ms | 1,436 ms | 0.00052 | 214 → 235 ms |
| Ladakh | 1,108 ms | 1,076 ms | 0.00009 | 206 → 216 ms |

All three medians stayed below 2.5 seconds. The largest observed layout shift total was below 0.1. Explore's longest observed task increased by 21 ms in this small sample. [Raw lab samples](../../.cache/next-security-1653/performance.json)

## Release boundary

The owner approved the local checkpoint `fix: patch Next.js security advisories`. Public deployment remains on hold pending owner release approval and two separate checks:

- Verify and inspect the Vercel prebuilt artifact on a runner with authorized project settings.
- Confirm the font licensing terms for any third-party provider access.

Desktop and mobile lab checks do not replace physical-device and manual accessibility review.

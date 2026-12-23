# Switzer production build provisioning (Historical — Superseded by Manrope)

> **Superseded in Phase 11I.1:** DZÖNGA migrated from Switzer (ITF FFL 2.0) to self-hosted **Manrope** (`SIL Open Font License 1.1`, `app/fonts/manrope/`). The `font:provision` script, `check-switzer.mjs` prebuild gate, and manual font provisioning steps below are **no longer active**. This document is retained strictly as a historical record.

## Local workflow

From a clean checkout on the licensee-controlled runner, extract the original upright variable WOFF2 from the official Fontshare download. Keep that authorized source outside the checkout. In PowerShell:

```powershell
npm ci
npm run font:provision -- 'C:\path\to\Switzer-Variable.woff2'
npm run build
```

Provisioning accepts a local file only. It checks the original WOFF2 signature, size and pinned SHA-256 before writing to the ignored build path. An existing valid copy is accepted. An existing invalid copy is reported and left in place for the operator to inspect. The normal npm prebuild checker independently verifies the same pin, so direct manual copies cannot substitute a different font. Keep the private source, archive and machine-specific path out of version control and shared logs.

For the second Next.js production distribution, set `DZONGA_LOCAL_DIST=1` before building. For a Vercel prebuilt artifact, use the default distribution settings and the official `vercel build` command on the authorized, linked runner. Confirm the project build command invokes `npm run build` so the npm prerequisite and content audits execute. Inspect the artifact locally before requesting upload approval. Linking a Vercel project, obtaining its environment settings and uploading an artifact are separate authorized actions.

## Confirmed cause and integrity

Vercel reports ENOENT for the ignored Switzer source file. The npm prebuild lifecycle calls [the prerequisite checker](../../scripts/fonts/check-switzer.mjs), which originally checked only the four-byte WOFF2 signature. The root layout uses the file through Next.js local font compilation. A clean Git checkout contains the license and requires an explicit provisioning step.

An isolated copy of the actual checker failed with ENOENT and exit 1 without the file, then passed with exit 0 when provisioned. The existing approved local file is 43,220 bytes. Its SHA-256 is `d1bf801ffb1a6096def70a7c532255722ad87d948b13a8a586e342f7091f8ee4`. That matches the project-context pin, the WOFF2 member of the existing Fontshare archive, and the font emitted by the current local production distribution. A fresh download was not accepted on the owner's behalf. The official page presents an explicit license agreement at download. The pinned byte identity is stronger evidence for visual reproducibility than either a filename or the current header check.

## License and hosting boundary

The live Fontshare license rendered in Chrome and identifies ITF Free Font License 2.0 dated 17 August 2026, consistent with the [bundled license](../../app/fonts/switzer/FFL.txt). The live Switzer page classifies the family as closed source under that license. Sections 01 and 02 permit commercial use and self-hosting the official font for the licensee's own website. They restrict modification and redistribution. Sections 02 and 04 require third parties or providers requiring the font itself to obtain their own copy directly under the license. Keep the approved bytes and do not subset, convert, mirror or distribute the font as a separate archive. A private bucket, CI secret or repository does not itself establish redistribution permission. [Official family](https://www.fontshare.com/fonts/switzer) · [Official license](https://www.fontshare.com/licenses/itf-ffl)

## Recommended production workflow

Build from a clean checkout in a licensee-controlled environment with the exact publisher-supplied WOFF2, then use Vercel's prebuilt-output workflow to serve the finished DZÖNGA site. Keep automatic Git source builds disabled. This uses the permitted website embedding and avoids passing a separate font package, source checkout containing the binary, or font secret to Vercel as a build provider. Review the actual Build Output API artifact. The hosted site necessarily serves its compiled webfont, and allowed use is limited to rendering DZÖNGA. If the hosting arrangement requires provider access to font software beyond serving the finished site, get written confirmation or have the provider independently obtain and license the copy before production. [Vercel build](https://vercel.com/docs/cli/build) · [Prebuilt deployment constraints](https://vercel.com/docs/cli/deploy#prebuilt)

A Vercel Git-build alternative would need independently authorized use and a supported official, version-stable download path for the build. This investigation did not establish such a source or authorization. Fontshare's website API is optional, can change, and a runtime integration would change the current build contract. Encoding the approved font in an environment variable takes 57,628 Base64 bytes before the variable name and other configuration. That consumes most of Vercel's 64 KB aggregate limit and still leaves the separate-copy license issue. [Vercel limits](https://vercel.com/docs/limits#environment-variables)

## Validation and release plan

1. Pin the approved commit, Node version and lockfile on a clean, licensee-controlled runner. Provision the unchanged upright variable WOFF2 obtained directly under the Fontshare terms. Retain the license and provenance. If the official archive changes, stop at the checksum mismatch and ask ITF for the verified edition or explicitly approved archival arrangement.
2. Add a fail-closed verification of the expected SHA-256 and size before the existing WOFF2 prerequisite. Test missing, corrupt, wrong-version and valid fixtures. Keep the Git ignore and current Next.js font declarations.
3. Produce a local production build and a Vercel Build Output API artifact without uploading it. Verify the emitted Switzer hash, successful fonts and no runtime Fontshare calls. Compare desktop and mobile headline wraps, baseline layout and CLS. Re-run the content audits and all 112 existing regressions, checking 49 routes and isolation of 33 draft destinations. Verify Vercel-specific build settings and system environment requirements locally.
4. Obtain authorization for any Vercel settings and a separate approval for a protected preview or production release. Inspect the artifact to confirm it excludes the download archive, ignored source tree, environment files and credentials.

## Independent Next.js release requirement

The installed version remains 16.5.1. The official 16.5.2 release is the minimum carrying the published fixes, and 16.5.3 is the current stable patch candidate verified in npm. For a separate approved change, review current advisories again, pin `next` and `eslint-config-next` to the selected patch, regenerate the lockfile, then perform a clean locked install, full and production dependency audits, both builds, Vercel artifact inspection, and the 112-test browser suite. Retest image optimization, route transitions, publication boundaries and font geometry before release clearance. [Next.js 16.5.2 security notes](https://github.com/vercel/next.js/releases/tag/v16.5.2) · [Next.js 16.5.3 release](https://github.com/vercel/next.js/releases/tag/v16.5.3)

## Local implementation evidence

A clean Git export of `cdbda81` with the pending workflow files overlaid started without a font, environment file, Vercel project settings, dependency directory or build cache. The original WOFF2 was extracted separately from the licensee's archived official package. The missing prerequisite and a same-size modified WOFF2 failed. Repeated valid provisioning passed, and an existing wrong file remained intact after rejection. See [missing-file result](../../.cache/switzer-validation/missing.log) and [hash rejection](../../.cache/switzer-validation/wrong-hash.log).

Using Node 24.20.0 and npm 11.19.0, the locked install and both Next.js builds succeeded. Each build generated 49 routes. The audits reported 474 cleared images, 820 facts and three published destinations. Both distributions emitted exactly one file matching the approved Switzer SHA-256, with a corresponding production CSS reference. Isolated Chrome fetched those bytes and matched headline size, weight, wrapping and geometry exactly across 14 desktop and mobile route comparisons against the approved preview. No Fontshare runtime requests were observed in those comparisons. TypeScript, unit tests and lint passed, with the existing hero-lab image warning. [Default build](../../.cache/switzer-validation/default.log) · [Isolated build](../../.cache/switzer-validation/local.log) · [Browser measurements](../../.cache/switzer-validation/browser-parity.json)

The full Playwright suite passed 112/112 against the clean export's isolated production build. It covered the nine viewport sweeps, all 36 regional monographs, protected motion and navigation, and isolation of all 33 draft destinations. [Full regression log](../../.cache/switzer-validation/e2e.log)

The official Vercel CLI 69.5.1 returned `project_settings_required` before building. This runner lacks linked project settings. No Vercel prebuilt artifact was generated, and the hashes above refer to genuine Next.js production output. Complete the artifact check on an authorized runner with synced project settings, retaining the independent licensing and release gates. [Vercel local build requirements](https://vercel.com/docs/cli/build)

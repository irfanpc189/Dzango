# DZÖNGA browser QA

Playwright uses its own Chromium build and an isolated browser context. It does not attach to the owner's Chrome or Edge profile.

## Run

Keep the production preview running at `http://127.0.0.1:3070/`, then run from the repository root:

```powershell
npx playwright install chromium
npm run test:e2e
```

Set `DZONGA_BASE_URL` to test another local preview address. The suite does not launch or stop a server.

Specifications live in `playwright/specs/`. The manual production runner and its optional stabilization probe live in `scripts/tests/`.

## Coverage

`phase6d.spec.ts` checks the homepage, Explore, States, Credits, and published Ladakh, Alleppey, and Cherrapunji routes at 1920×1080, 1440×900, 1280×800, 1024×768, 768×1024, 430×932, 390×844, 360×800, and 320×640. It records viewport and main-content geometry, checks horizontal overflow and page errors, and verifies image loading at desktop and mobile reference sizes. Interaction checks cover gallery keyboard navigation, Escape close and focus restoration, Five Treasures keyboard selection, Lenis startup, and reduced motion.

## Artifacts

Screenshots, traces, reports, and layout measurement attachments are written beneath `playwright/.artifacts/`. That directory is ignored by Git and stays outside `public/` production assets.

## Extending coverage

Use role and accessible-name locators. Keep browser interactions isolated from personal profiles. Add assertions for gallery focal points, responsive spacing, route transitions, and WebGL rendering as those features become part of approved QA scope. Avoid starting or terminating the owner's preview from the test runner.

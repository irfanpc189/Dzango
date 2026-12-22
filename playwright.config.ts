import { defineConfig, devices } from '@playwright/test';
import fs from 'node:fs';

const baseURL = process.env.DZONGA_BASE_URL ?? 'http://127.0.0.1:3070';
const systemChrome = process.env.DZONGA_CHROME_PATH ?? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

export default defineConfig({
  testDir: './playwright/specs',
  outputDir: './playwright/.artifacts/test-results',
  fullyParallel: false,
  workers: 3,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  reporter: [['list'], ['html', { outputFolder: 'playwright/.artifacts/report', open: 'never' }]],
  use: {
    ...devices['Desktop Chrome'],
    baseURL,
    browserName: 'chromium',
    headless: true,
    ...(fs.existsSync(systemChrome) ? { launchOptions: { executablePath: systemChrome } } : {}),
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
  },
});

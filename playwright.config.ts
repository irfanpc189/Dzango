import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.DZONGA_BASE_URL ?? 'http://127.0.0.1:3070';

export default defineConfig({
  testDir: './playwright',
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
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
  },
});

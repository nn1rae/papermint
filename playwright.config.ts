import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: process.env.CI ? 120_000 : 45_000,
  // The deploy machine is slow and shared. A test that passes the second time is listed as flaky.
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: 'http://127.0.0.1:4173',
    headless: true,
    // A recent visit, so the startup animation does not cover every test.
    storageState: {
      cookies: [],
      origins: [
        {
          origin: 'http://127.0.0.1:4173',
          localStorage: [{ name: 'papermint:last-seen:v1', value: String(Date.now()) }],
        },
      ],
    },
  },
  // Safari's engine runs only when asked: WEBKIT=1 npm run test:e2e
  projects: process.env.WEBKIT
    ? [
        { name: 'webkit-desktop', use: devices['Desktop Safari'] },
        { name: 'webkit-phone', use: devices['iPhone 13'] },
      ]
    : [{ name: 'chrome', use: { channel: 'chrome' } }],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
  },
});

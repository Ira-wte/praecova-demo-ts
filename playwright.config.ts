import { defineConfig, devices } from '@playwright/test';
import { settings } from './settings.ts';

const CI = !!process.env.CI;

export default defineConfig({
  testDir: 'tests',
  forbidOnly: CI, // a forgotten test.only fails CI instead of skipping the rest
  retries: 0, // no retries: a flaky test gets fixed, not re-run
  reporter: CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL: settings.uiUrl,
    testIdAttribute: 'data-test', // the shop marks elements with data-test
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    // API checks need no browser: CI runs them first, without installing one.
    { name: 'api', testDir: 'tests/api' },
    { name: 'ui', testDir: 'tests/ui', use: { ...devices['Desktop Chrome'] } },
  ],
});

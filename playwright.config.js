import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests_js',
  testMatch: '**/*.spec.js',
  reporter: "html",
  retries : 0,
  /* Maximum time one test can run*/
  timeout: 30 * 1000,
  expect: {
    timeout: 100000
  },
  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'on',
    trace: 'on',
    // video : 'retain-on-failure'
  },
});


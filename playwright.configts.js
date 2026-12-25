import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests_ts',
  reporter: "html",
  retries : 1,
  /* Maximum time one test can run*/
  timeout: 30 * 1000,
  expect: {
    timeout: 10000
  },
  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'on',
    trace: 'on',
    // video : 'retain-on-failure'
  },
});


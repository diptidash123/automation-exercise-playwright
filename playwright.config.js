import { defineConfig } from '@playwright/test';

export default defineConfig({

  // Location of test files
  testDir: './tests',

  // Execute independent tests in parallel
  fullyParallel: true,

  // Fail CI if test.only is committed
  forbidOnly: !!process.env.CI,

  // Retry failed tests in CI
  retries: process.env.CI ? 2 : 0,

  // Number of parallel workers
  workers: process.env.CI ? 2 : undefined,

  // Test timeout
  timeout: 30000,

  // Assertion timeout
  expect: 
  {
    timeout: 10000
  },

  // Reporting configuration
  reporter: [
    ['list'],
    ['html', {
      outputFolder: 'playwright-report',
      open: 'never'
    }]
  ],

  // Browser and execution configuration
  use: {

    baseURL: 'https://www.automationexercise.com',

    browserName: 'chromium',

    headless: true,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure',

    actionTimeout: 10000,

    navigationTimeout: 20000

  },

  outputDir: 'test-results'

});
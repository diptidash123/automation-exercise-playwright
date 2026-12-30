
import { defineConfig } from '@playwright/test';

export default defineConfig({

  // Location of test files
  testDir: './tests',

  // Execute independent tests without parallel execution
  fullyParallel: false,

  // Fail CI if test.only is committed
  forbidOnly: !!process.env.CI,

  // Retry failed tests in CI
  retries: process.env.CI ? 2 : 0,

  // Execute one test at a time
  workers: 1,

  // Test timeout
  timeout: 30000,

  // Assertion timeout
  expect: {
    timeout: 10000
  },

  // Reporting configuration
  reporter: [
  ['list'],
  ['html', {
    outputFolder: 'playwright-report',
    open: 'never'
  }],
  ['junit', {
    outputFile: 'test-results/results.xml'
  }]
],

  // Browser and execution configuration
  use: {

    baseURL: 'https://www.automationexercise.com',

    browserName: 'chromium',

    // Run browser in visible mode
    headless: false,

    // Maximize browser window
    //viewport: null,

    // launchOptions: {
    //   slowMo: 1000,
      //args: ['--start-maximized']
    // },

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure',

    actionTimeout: 10000,

    navigationTimeout: 20000,

  },

  // Test execution results directory
  outputDir: 'test-results'

});
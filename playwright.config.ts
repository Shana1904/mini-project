import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: 2,
  reporter: [
    ['line'],
    ['html', { open: 'never' }], 
    ['allure-playwright', { resultsDir: 'allure-results' }]
  ],
  use: {
    /* Requirement: Screenshots and Video enabled */
    screenshot: 'on', 
    video: 'on',
    trace: 'on',
    actionTimeout: 10000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
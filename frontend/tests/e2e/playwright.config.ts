import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './specs',
  timeout: 45000,
  retries: 0,
  use: {
    baseURL: 'http://localhost:3000',
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: [
    {
      command: 'PORT=3000 BROWSER=none react-scripts start',
      port: 3000,
      timeout: 120000,
      reuseExistingServer: !process.env.CI,
      cwd: '../..',
    },
  ],
  reporter: [
    ['list'],
    ['html', { outputFolder: '../../playwright-report' }],
  ],
});

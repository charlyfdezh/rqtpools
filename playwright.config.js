import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests',
  testMatch: /.*\.e2e\.js/,
  timeout: 60000,
  webServer: { command: 'npx serve -l 4173 .', url: 'http://localhost:4173', reuseExistingServer: true },
  use: { baseURL: 'http://localhost:4173', acceptDownloads: true },
  projects: [
    { name: 'escritorio', use: { browserName: 'chromium', viewport: { width: 1280, height: 800 } } },
    { name: 'movil', use: { browserName: 'chromium', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
});

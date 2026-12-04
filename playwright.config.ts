import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './tests/e2e',
  testMatch: '**/*.pw.ts',
  workers: 1,
  use: {
    channel: process.env.PW_CHANNEL || undefined,
    baseURL: 'http://127.0.0.1:4387/kentico-learning/',
    viewport: { width: 1440, height: 900 },
  },
  webServer: {
    command:
      'npm run preview -- --host 127.0.0.1 --port 4387 --strictPort --base /kentico-learning/',
    url: 'http://127.0.0.1:4387/kentico-learning/',
    reuseExistingServer: false,
  },
})

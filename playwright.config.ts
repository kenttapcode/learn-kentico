import { defineConfig } from '@playwright/test'

const base = process.env.PW_SERVE_ROOT === '1' ? '/' : '/kentico-learning/'
const url = 'http://127.0.0.1:4387' + base

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.pw.ts',
  workers: 1,
  use: {
    channel: process.env.PW_CHANNEL || undefined,
    baseURL: url,
    viewport: { width: 1440, height: 900 },
  },
  webServer: {
    command:
      'npm run preview -- --host 127.0.0.1 --port 4387 --strictPort --base ' +
      base,
    url,
    reuseExistingServer: false,
  },
})

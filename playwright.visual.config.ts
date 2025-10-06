import { defineConfig, devices } from '@playwright/test'

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:5173'

export default defineConfig({
  testDir: './tests/visual',
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  globalSetup: './tests/visual/global-setup.ts',
  use: {
    baseURL,
    ...devices['Desktop Chrome'],
    trace: 'off',
    screenshot: 'only-on-failure',
    launchOptions: {
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      chromiumSandbox: false,
    },
  },
  expect: {
    toHaveScreenshot: {
      threshold: 0.005,
      maxDiffPixels: 100,
    },
  },
})

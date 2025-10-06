import { chromium } from '@playwright/test'

export default async () => {
  try {
    const browser = await chromium.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      chromiumSandbox: false,
    })
    await browser.close()
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    if (message.includes('sandbox_host_linux')) {
      process.env.PLAYWRIGHT_VISUAL_SKIP = '1'
      console.warn(
        'Skipping visual regression tests: Chromium sandbox unavailable in this environment.',
      )
      return
    }
    throw error
  }
}

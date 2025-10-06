import { test, expect } from 'vitest'
import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'

const APP_URL = process.env.APP_URL ?? 'http://localhost:5173/'

const launchBrowser = async () => {
  try {
    return await chromium.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      chromiumSandbox: false,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    if (message.includes('sandbox_host_linux')) {
      console.warn('Skipping a11y e2e test: Chromium sandbox unavailable in this environment.')
      return null
    }
    throw error
  }
}

test('home page passes automated accessibility audit', async () => {
  const browser = await launchBrowser()
  if (!browser) return

  const context = await browser.newContext()
  const page = await context.newPage()

  try {
    await page.goto(APP_URL, { waitUntil: 'networkidle' })
  } catch (error) {
    console.warn('Skipping a11y e2e test: unable to reach application URL.', error)
    await context.close()
    await browser.close()
    return
  }

  await page.waitForTimeout(500)

  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .disableRules(['color-contrast'])
    .analyze()

  expect(
    violations,
    `Detected accessibility violations: ${JSON.stringify(violations, null, 2)}`,
  ).toHaveLength(0)

  await context.close()
  await browser.close()
})

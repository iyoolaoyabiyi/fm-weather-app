import { test, expect } from 'vitest'
import { chromium } from 'playwright'

test('page contains text', async () => {
  const browser = await chromium.launch()
  const context = await browser.newContext()
  const page = await context.newPage()

  await page.goto('http://localhost:5173/')
  const content = await page.textContent('body')

  expect(content).toContain('FM Weather App')

  await context.close()
  await browser.close()
})

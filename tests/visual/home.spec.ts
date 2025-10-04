import { expect, test } from '@playwright/test'

test('home page matches baseline', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  await expect(page).toHaveScreenshot('home.png', {
    animations: 'disabled',
    caret: 'hide',
  })
})

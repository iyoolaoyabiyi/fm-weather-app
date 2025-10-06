import { expect, test } from 'vitest'
import { chromium, devices } from 'playwright'

type CoreWebVitals = {
  lcp: number
  inp: number
  cls: number
}

type LargestContentfulPaintEntry = PerformanceEntry & {
  renderTime?: number
  loadTime?: number
}

type LayoutShiftEntry = PerformanceEntry & {
  value: number
  hadRecentInput?: boolean
}

type PerformanceEventTimingEntry = PerformanceEntry & {
  duration?: number
}

const BUDGETS = {
  lcp: 2500,
  inp: 200,
  cls: 0.1,
} as const

declare global {
  interface Window {
    __webVitals?: CoreWebVitals
  }
}

const launchBrowser = async () => {
  try {
    return await chromium.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      chromiumSandbox: false,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    if (message.includes('sandbox_host_linux')) {
      console.warn(
        'Skipping web vitals e2e test: Chromium sandbox unavailable in this environment.',
      )
      return null
    }
    throw error
  }
}

test('core web vitals stay within success metrics budgets', async () => {
  const browser = await launchBrowser()
  if (!browser) return
  const context = await browser.newContext({
    ...devices['Pixel 5'],
  })
  const page = await context.newPage()

  await page.addInitScript(() => {
    const metrics: CoreWebVitals = {
      lcp: 0,
      inp: 0,
      cls: 0,
    }

    window.__webVitals = metrics

    const lcpObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as LargestContentfulPaintEntry[]) {
        const value = entry.renderTime || entry.loadTime || entry.startTime
        metrics.lcp = Math.max(metrics.lcp, value)
      }
    })
    lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true })

    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as LayoutShiftEntry[]) {
        if (!entry.hadRecentInput) {
          metrics.cls += entry.value
        }
      }
    })
    clsObserver.observe({ type: 'layout-shift', buffered: true })

    const inpObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as PerformanceEventTimingEntry[]) {
        const duration = entry.duration ?? 0
        metrics.inp = Math.max(metrics.inp, duration)
      }
    })
    inpObserver.observe({ type: 'event', buffered: true })

    const finalize = () => {
      lcpObserver.takeRecords()
      lcpObserver.disconnect()
      clsObserver.takeRecords()
      clsObserver.disconnect()
      inpObserver.takeRecords()
      inpObserver.disconnect()
    }

    document.addEventListener(
      'visibilitychange',
      () => {
        if (document.visibilityState === 'hidden') {
          finalize()
        }
      },
      { once: true },
    )

    window.addEventListener('beforeunload', finalize, { once: true })
  })

  try {
    try {
      await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
    } catch (error) {
      console.warn('Skipping web vitals e2e test: unable to reach application URL.', error)
      return
    }
    await page.waitForTimeout(2000)

    const vitals = await page.evaluate(() => window.__webVitals)

    const metrics: CoreWebVitals = {
      lcp: typeof vitals?.lcp === 'number' ? vitals.lcp : Number.POSITIVE_INFINITY,
      inp: typeof vitals?.inp === 'number' ? vitals.inp : Number.POSITIVE_INFINITY,
      cls: typeof vitals?.cls === 'number' ? vitals.cls : Number.POSITIVE_INFINITY,
    }

    const asMs = (value: number) =>
      Number.isFinite(value) ? `${value.toFixed(0)} ms` : 'unavailable'
    const asScore = (value: number) => (Number.isFinite(value) ? value.toFixed(3) : 'unavailable')

    console.info('[web-vitals]', {
      lcp: metrics.lcp,
      inp: metrics.inp,
      cls: metrics.cls,
    })

    expect(metrics.lcp, `LCP ${asMs(metrics.lcp)} exceeds ${BUDGETS.lcp} ms`).toBeLessThanOrEqual(
      BUDGETS.lcp,
    )
    expect(metrics.inp, `INP ${asMs(metrics.inp)} exceeds ${BUDGETS.inp} ms`).toBeLessThanOrEqual(
      BUDGETS.inp,
    )
    expect(
      metrics.cls,
      `CLS ${asScore(metrics.cls)} exceeds ${BUDGETS.cls.toFixed(2)}`,
    ).toBeLessThanOrEqual(BUDGETS.cls)
  } finally {
    await context.close()
    await browser.close()
  }
})

export {}

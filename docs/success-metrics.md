# Core Web Vitals (p75, real-user)

- LCP ≤ 2.5 s (mobile and desktop)
- INP ≤ 200 ms
- CLS ≤ 0.10
- Bonus (non-CWV but tracked): FCP ≤ 1.8 s, TTFB ≤ 0.8 s

# Lighthouse targets (CI)

- Performance ≥ 90 (desktop), ≥ 80 (mobile throttled)
- Accessibility ≥ 95
- Best Practices ≥ 95
- SEO ≥ 90

# Accessibility targets

- WCAG 2.2 AA pass
- Contrast: text 4.5:1 (normal), 3:1 (large); non-text 3:1
- Target size ≥ 24×24 px; focus indicator contrast ≥ 3:1
- 0 critical axe violations on every page; ≤ 5 minor, with issue tickets filed
- 100% keyboard flows for: search, day select, hourly timeline, unit toggles
- Live updates announce via ARIA; skip-to-content present

# Bundle & asset budgets (gzipped; entry route)

- JavaScript initial ≤ 180 KB (no single chunk > 80 KB; vendor ≤ 90 KB)
- Total JS app ≤ 400 KB
- CSS initial ≤ 50 KB
- Above-the-fold images ≤ 100 KB total; lazy-load all others
- Web fonts ≤ 2 families, ≤ 2 weights; swap enabled
- Third-party scripts: 0 in MVP (exceptions require perf review)

# Visual-diff (Storybook + CI)

- Component stories: 0% tolerated diff; any change must be approved
- Page snapshots: ≤ 0.10% pixel diff or SSIM delta ≤ 0.002
- Retry flake: 2 attempts max; then mark unstable and ticket

# Test coverage (thresholds in CI)

- Unit: Lines ≥ 85%, Branches ≥ 75%
- Component tests: Lines ≥ 85% for critical UI (search, daily, hourly, units)
- Integration/E2E: cover happy paths and primary error paths
- Accessibility checks run in CI on all routes (axe/playwright-axe) with “0 critical” gate

# Runtime & resilience

- Offline: serve last-known weather with “offline” badge
- Error rate: ≤ 1% failed API calls (rolling 7-day; with retry/backoff)
- Crash-free sessions: ≥ 99.5%
- Data freshness: current conditions ≤ 10 min old; hourly/daily ≤ 1 h

# Measurement & enforcement

- Field CWV: report via web-vitals to analytics; fail release if p75 worsens >10% week-over-week
- Lab: Lighthouse CI on PRs; budgets enforced in build (bundlesize/webpack-budget)
- Visual: Chromatic/Percy required status
- Tests: Jest + Playwright gates block merges below thresholds

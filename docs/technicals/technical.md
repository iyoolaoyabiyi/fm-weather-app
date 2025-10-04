## Tech Stack

- Build tool: Vite (Vue + TS template).
- Router: Vue Router (hash mode for GitHub Pages or 404 fallback file).
- State: Pinia.
- HTTP: native fetch + tiny wrapper (retry/backoff).
- Dates/timezone: Day.js + timezone plugin.
- Formatting & lint: ESLint (vue/ts), Prettier, Stylelint
- Testing: Vitest + Vue Test Utils, Playwright for E2E, axe-core for a11y.
- Storybook: for Vue components; Playwright for visual diffs.
- Types & utils: strict tsconfig, unit-conversion helpers, API DTO to domain mappers.
- Icons: Provided.
- Env/config: `.env` for API params, Vite `import.meta.env`, sample `.env.example`.
- Observability: Web-Vitals reporter (field CWV), error tracking (Sentry optional).
- CI: GitHub Actions (build, test, lint, Lighthouse CI, visual diff).
- Deploy:
  - GitHub Pages: set Vite `base`, add `404.html` SPA fallback or use hash mode.
  - cPanel: FTP/SFTP deploy action; ensure HTTPS (Let’s Encrypt) for geolocation.
- Accessibility: skip link, focus ring tokens, color-contrast tokens.
- Performance: image strategy (responsive, lazy), font policy (≤2 families, swap).
- Internationalization (optional): vue-i18n scaffolding.
- PWA (stretch): Vite PWA plugin, manifest, SW.

### Concrete Picks

- Vite + Vue 3 + TS + Tailwind.
- Vue Router (hash for GH Pages).
- Pinia.
- Fetch wrapper with AbortController, retry + jitter.
- Day.js + timezone + utc.
- Vitest, Playwright, axe-playwright.
- Storybook 8 + Playwright.
- ESLint (eslint-plugin-vue, @typescript-eslint), Prettier.

## Hosting

Github Pages and traditional shared hosting (cpanel)

### Hosting notes

- GitHub Pages: set `"base": "/fm-weather-app/"` in Vite config; add `404.html` copy of `index.html` if not using hash mode.
- cPanel: ensure HTTPS, set SPA rewrite to `index.html`, gzip/brotli on, cache headers for static assets.

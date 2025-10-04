# Frontend Mentor Weather App

<!-- GitHub Actions status badges -->

[![CI Pipeline](https://img.shields.io/github/actions/workflow/status/iyoolaoyabiyi/fm-weather-app/ci.yml?branch=main&label=CI%20Pipeline&logo=githubactions&logoColor=white)](https://github.com/iyoolaoyabiyi/fm-weather-app/actions/workflows/ci.yml)
[![Build Job](https://img.shields.io/github/actions/workflow/status/iyoolaoyabiyi/fm-weather-app/ci.yml?branch=main&label=Build&logo=githubactions&logoColor=white)](https://github.com/iyoolaoyabiyi/fm-weather-app/actions/workflows/ci.yml)
[![Lint Job](https://img.shields.io/github/actions/workflow/status/iyoolaoyabiyi/fm-weather-app/ci.yml?branch=main&label=Lint&logo=eslint&logoColor=white)](https://github.com/iyoolaoyabiyi/fm-weather-app/actions/workflows/ci.yml)
[![Test Suite](https://img.shields.io/github/actions/workflow/status/iyoolaoyabiyi/fm-weather-app/ci.yml?branch=main&label=Tests&logo=vitest&logoColor=white)](https://github.com/iyoolaoyabiyi/fm-weather-app/actions/workflows/ci.yml)

<!-- Quality badges generated from repo artifacts -->

[![Coverage](docs/badges/coverage.svg)](docs/badges/coverage.svg)
[![Performance](docs/badges/lighthouse-performance.svg)](docs/badges/lighthouse-performance.svg)
[![Accessibility](docs/badges/lighthouse-accessibility.svg)](docs/badges/lighthouse-accessibility.svg)
[![Best Practices](docs/badges/lighthouse-best-practices.svg)](docs/badges/lighthouse-best-practices.svg)
[![SEO](docs/badges/lighthouse-seo.svg)](docs/badges/lighthouse-seo.svg)

A Vue 3 + Vite application that explores weather insights with a strong emphasis on automated quality checks and observability tooling.

## Status Checks

- `build`: runs `npm run build`, uploads `reports/build.*`, and gates dependent jobs.
- `lint`: executes `npm run lint` with ESLint and Stylelint, producing `reports/lint.*`.
- `unit`: triggers `npm run test:unit:ci`, publishes coverage, and refreshes `docs/badges/coverage.svg` via `npm run coverage:badge`.
- `e2e`: launches a dev server with `start-server-and-test` and runs `npm run test:e2e -- --run` with cached Playwright browsers.
- Optional (`web-vitals`, `visual`, `lighthouse`, `bundle-size`): run on main pushes, manual dispatches, or non-draft PRs to keep fast feedback loops on in-flight work.

## Quality Artifacts

- `reports/` contains per-step Markdown + logs that GitHub Actions and `npm run ci:local` both write for easy diffing.
- `docs/badges/*.svg` shows the latest quality signals (coverage + Lighthouse categories) using the open-source badge generator script (`scripts/generate-badges.mjs`).
- GitHub Actions uploads Playwright results, Lighthouse reports, and coverage HTML as short-lived artifacts for reviewers.

## Local CI Parity

- `npm run ci:local` executes `scripts/run-ci.mjs` sequentially (build → lint → unit → badge → e2e → lab checks).
- `npm run coverage:badge` recomputes the coverage badge without rerunning tests when `coverage/unit/lcov.info` already exists.
- `reports/history` stores timestamped local runs; `reports/latest.md` mirrors the newest execution snapshot.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Run End-to-End Tests with [Playwright](https://playwright.dev)

```sh
# Install browsers for the first run
npx playwright install

# When testing on CI, must build the project first
npm run build

# Runs the end-to-end tests
npm run test:e2e
# Runs the tests only on Chromium
npm run test:e2e -- --project=chromium
# Runs the tests of a specific file
npm run test:e2e -- tests/example.spec.ts
# Runs the tests in debug mode
npm run test:e2e -- --debug
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

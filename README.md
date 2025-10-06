# Frontend Mentor Weather App · CDD & Frontend Hardening

[![Coverage](docs/badges/coverage.svg)](docs/badges/coverage.svg)
[![Performance](docs/badges/lighthouse-performance.svg)](docs/badges/lighthouse-performance.svg)
[![Accessibility](docs/badges/lighthouse-accessibility.svg)](docs/badges/lighthouse-accessibility.svg)
[![Best Practices](docs/badges/lighthouse-best-practices.svg)](docs/badges/lighthouse-best-practices.svg)
[![SEO](docs/badges/lighthouse-seo.svg)](docs/badges/lighthouse-seo.svg)

> I tackled this challenge with **Component‑Driven Development (CDD)** first, then hardened the frontend around performance, accessibility, and security guardrails. The result is a Vue 3 weather experience that defaults to **Iyesi Ota, Nigeria** and only escalates to geolocation on user intent.

## Table of contents

- [Frontend Mentor Weather App · CDD \& Frontend Hardening](#frontend-mentor-weather-app--cdd--frontend-hardening)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Screenshot](#screenshot)
    - [Links](#links)
  - [My process](#my-process)
    - [Discovery \& planning](#discovery--planning)
    - [Component-driven development](#component-driven-development)
    - [Frontend hardening pillars](#frontend-hardening-pillars)
    - [Tech stack](#tech-stack)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [Status checks \& local parity](#status-checks--local-parity)
  - [Author](#author)
  - [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- Search for weather information by entering a location in the search bar
- View current weather conditions including temperature, icon, and location details
- See additional metrics (feels like, humidity, wind speed, precipitation)
- Browse a 7-day forecast and an hourly forecast tied to the selected day
- Toggle between Metric/Imperial systems and granular unit overrides
- Experience a responsive layout with full keyboard / focus affordances
- Trigger geolocation intentionally (via “Use current location”) and fall back to a safe default when permissions are denied

### Screenshot

> _Final UI captures live in docs/brainstorm/preview.jpg._ Update this section once I have fresh Lighthouse/visual snapshots.

### Links

- Solution URL: _TBD_
- Live Site URL: _TBD_

## My process

### Discovery & planning

I worked backlog-first so that every implementation decision could trace back to a documented need.

1. **Challenge framing:** [`docs/prerequisite.md`](docs/prerequisite.md) and [`docs/user-stories.md`](docs/user-stories.md) spell out the baseline and stretch expectations.
2. **Design inventory:** The component map and states live in [`docs/design-system/ui-inventory.md`](docs/design-system/ui-inventory.md) and [`docs/design-system/state-inventory.md`](docs/design-system/state-inventory.md). These documents made CDD viable because I knew the surface area of every atom/molecule before touching Vue.
3. **Execution backlog:** docs/brainstorm/backlog.md summarises shipped scope, trade-offs made under the compressed timeline, and the items I am deferring.
4. **Architecture knowledge base:** [`docs/architecture/overview.md`](docs/architecture/overview.md) sketches the runtime layers (Vue shell, Pinia stores, services, UI composition) and points to specialised docs: [`docs/architecture/data-flow.md`](docs/architecture/data-flow.md) for bootstrap → render pipelines, [`docs/architecture/interactions.md`](docs/architecture/interactions.md) for search/unit toggle ergonomics, and [`docs/architecture/design-decisions.md`](docs/architecture/design-decisions.md) for the rationale behind geolocation, caching, and testing choices.
5. **Technical guardrails:** [`docs/technicals/technical.md`](docs/technicals/technical.md) and [`docs/technicals/data-and-domain-model.md`](docs/technicals/data-and-domain-model.md) outline the stack, domain objects, and API contracts.

### Component-driven development

- **Story-first scaffolding:** I prioritised atoms/containers in the order documented in the UI inventory, wiring Tailwind tokens, skeleton loaders, and pinia stores only after the components existed in isolation.
- **State traceability:** All store fields are mirrored in the state inventory, so every UI branch (loading, populated, empty, error) is deliberate. The weather store now exposes `bootstrap()` for the default city and `loadCurrentLocation()` for opt-in geolocation.
- **CDD testing:** Vitest unit specs cover store orchestration (`src/__tests__/weather.store.unit.spec.ts`) while Playwright + axe (see `reports/e2e.md`) exercise the accessibility flows that follow from the state diagrams.

### Frontend hardening pillars

1. **Performance:** Lighthouse report (`lighthouse/report.report.html`) stays in the repo; critical CSS/JS budgets are enforced via the CI badges above. I preload DM Sans and the hero logo, measure core web vitals through `web-vitals.e2e.spec.ts`, and keep the fallback location static to avoid blocking on the geolocation prompt.
2. **Accessibility:** From the sr-only search label to the ARIA fixes surfaced in `reports/e2e.md`, every dropdown/list is navigable by keyboard. The “Use current location” button delays permission prompts until the user asks for it—no surprise popups.
3. **Security:** HTTP requests centralise timeouts/retries in `src/lib/http.ts`, and geolocation/IP lookups honour browser permissions. No third-party scripts ship by default.
4. **Future scale:** Stores remain serialisable, unit toggles are pure formatting, and service modules (location/weather) isolate API mutations. With CDD, new cards/metrics simply import the existing formatters in `src/lib/units.ts`.

### Tech stack

- [Vue 3](https://vuejs.org/), [Vite](https://vitejs.dev/) & [TypeScript](https://www.typescriptlang.org/)
- State: [Pinia](https://pinia.vuejs.org/)
- Styling: Tailwind tokens + CSS Modules (see `src/assets/styles/globals.css`)
- Dates: Day.js with UTC/timezone helper (`src/lib/dayjs.ts`)
- Testing: Vitest, Playwright, and axe-core
- Tooling: ESLint, Stylelint, Prettier, npm-run-all, GitHub Actions

## What I learned

- **Contextual geolocation:** Users distrust unsolicited prompts, so the app now boots with `FALLBACK_LOCATION` (Iyesi Ota, NG) and only calls `resolveInitialLocation()` after an explicit click. This small shift improved both usability and Lighthouse best-practice scores.
- **CDD accelerates refactors:** Because each component originated from the inventories, I could rewire the stores (adding `loadCurrentLocation`) without breaking the view layer—containers own wiring, composites stay dumb.
- **Document everything:** The backlog and inventories saved the project when I had to rush close to the deadline. Every concession and future enhancement is already recorded, so I won’t forget why something was deferred.

## Continued development

Time constraints meant several backlog items remain open:

- My backlog captures stretch work like saved locations, PWA installability, and voice search.
- Accessibility polish: integrate live region announcements for weather updates (noted in the backlog).
- Observability: ship the planned web-vitals analytics and error-reporting hooks once I have bandwidth.

## Useful resources

- Planning artefacts: [`docs/design-system/ui-inventory.md`](docs/design-system/ui-inventory.md), [`docs/design-system/state-inventory.md`](docs/design-system/state-inventory.md)
- Process notes: docs/brainstorm/process.md outlines the decision journal and sprint cadence.
- Technical reference: [`docs/technicals/data-and-domain-model.md`](docs/technicals/data-and-domain-model.md)
- Success metrics: [`docs/success-metrics.md`](docs/success-metrics.md)

## Status checks & local parity

- `npm run build` – production bundle + vue-tsc type-check
- `npm run lint` – ESLint & Stylelint
- `npm run test:unit` – Vitest (stores & utilities)
- `npm run test:e2e -- --run` – Playwright + axe
- `npm run test:lighthouse` – regenerates the HTML/JSON reports in `/lighthouse`
- `npm run ci:local` – mirrors the GitHub Actions pipeline and writes `reports/latest.md`

## Author

- GitHub – [@iyoolaoyabiyi](https://github.com/iyoolaoyabiyi)
- Frontend Mentor – [@iyoolaoyabiyi](https://www.frontendmentor.io/profile/iyoolaoyabiyi)

## Acknowledgments

Thanks to the Frontend Mentor community for the weather assets and to the colleagues who shared CDD tips that inspired the inventories documented in this repo.

> _Deadline note:_ I had to wrap the bulk of this build close to submission because of work commitments. The backlog links above serve as my contract with future-me to keep iterating once time frees up.

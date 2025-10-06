# Weather App Architecture Overview

This document explains how runtime responsibilities are divided across the weather app. Use it as the landing page for the deeper flow and interaction notes in this folder.

## Runtime Layers

1. **Shell (Vue Application)**
   - `src/main.ts` bootstraps Vue, registers Pinia, and mounts `App.vue`.
   - `src/App.vue` renders a single `PageContainer` component that owns all layout and bootstrap side effects.
2. **State Stores (Pinia)**
   - `app` store (`src/stores/app.ts`) tracks global UI state: loading/error status and unit preferences.
   - `weather` store (`src/stores/weather.ts`) loads location + forecast data and exposes current/daily/hourly slices.
   - `hourly` store (`src/stores/hourly.ts`) tracks which day the hourly panel should display.
3. **Services**
   - `location.service.ts` resolves user coordinates, performs reverse geocoding, and offers search/autocomplete helpers.
   - `weather.service.ts` wraps Open-Meteo calls and normalises API results into the domain models consumed by the UI.
4. **UI Composition**
   - Container components (in `src/components/containers/`) wire Pinia state to presentation components.
   - Atomic/composite components render actual UI, expecting already formatted strings/labels.

## Data-Oriented Utilities

- `src/lib/http.ts` centralises fetch, retry, and timeout logic.
- `src/lib/dayjs.ts` applies timezone plugins once, so all consumers share the same configuration.
- `src/lib/units.ts` performs unit conversion and string formatting in one place to keep components lean.
- `src/lib/weather-icons.ts` maps semantic weather codes to bundled icon names.

## Flow Documents

- [data-flow.md](data-flow.md) – step-by-step breakdown from bootstrap to render.
- [interactions.md](interactions.md) – how user actions travel through services/stores/views.
- [design-decisions.md](design-decisions.md) – rationale for the major choices in the current implementation.

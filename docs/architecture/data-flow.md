# Runtime Data Flow

The sections below describe what happens after the bundle loads in the browser and how data moves through services, stores, and components.

## 1. Bootstrapping the Application

1. `src/main.ts` creates the Vue app, installs Pinia, and mounts `App.vue`.
2. `App.vue` renders `PageContainer`, which owns screen-level logic.
3. `PageContainer` (`src/components/containers/page-container.vue`) immediately calls `weatherStore.bootstrap()` inside `onMounted`.
   - At this point the global `app` store status is still `loading`, so containers render skeletons.

## 2. Resolving the Initial Location

The bootstrap action relies on helper functions in `location.service.ts`:

1. `resolveInitialLocation()` is invoked by the weather store.
2. It first tries `getCurrentCoordinates()`, which wraps `navigator.geolocation.getCurrentPosition` and resolves `{ lat, lon }`.
3. With coordinates available, `reverseLookup(lat, lon)` hits Open-Meteo’s reverse geocoding endpoint to obtain a `Location` model (name, timezone, etc.).
4. If geolocation fails, the service falls back to `lookupByIp()` which requests `https://ipapi.co/json/`.
5. When both strategies fail, the constant `FALLBACK_LOCATION` (Berlin, DE) is returned. This guarantees the UI can load data even offline or when permissions are denied.

## 3. Fetching and Normalising Forecast Data

1. `weatherStore.bootstrap()` awaits the resolved `Location`, then calls `weatherStore.loadAll(location)`.
2. `loadAll` increments a `requestId` guard, resets the stored forecast slices, and switches the `app` store status to `loading`.
3. `fetchAndMapForecast(location)` (from `weather.service.ts`) builds the Open-Meteo forecast query:
   - Requests current, hourly, and daily metrics with the chosen timezone.
   - Uses the shared `http` helper for retries, timeout, and JSON parsing.
4. Raw API payloads are mapped into internal DTOs:
   - Current conditions map to a `CurrentConditions` object with `observedAt`, temp, humidity, etc.
   - Daily and hourly arrays are zipped into domain arrays with WMO → icon mapping handled via `mapWmo`.
5. When the promise resolves and the guard matches, the store writes the new data slices and flips the `app` status to `populated`.
6. Any failure retains the guard safety, pushes the error message into `app.lastError`, and sets status to `error`.

## 4. Rendering the Shell

Once Pinia updates, Vue reactivity unlocks the main layout:

- `WeatherInfoContainer` reads `weatherStore.current` + `app.unit` and uses helpers from `units.ts`, `dayjs.ts`, and `weather-icons.ts` to produce formatted labels for `WeatherInfo`.
- `WeatherDetailsContainer` presents key metrics (feels like, humidity, wind, precipitation) using the same conversion utilities.
- `DailyForecastContainer` projects the `daily` array into interactive cards. The currently highlighted day is sourced from the `hourly` store.
- `HourlyForecastContainer` filters `hourly` entries for the selected day, formatting times + temperature before rendering list items.
- Throughout the page, skeleton components are shown whenever `app.status === 'loading'` and error UI is shown when `app.status === 'error'`.

## 5. Error Surfaces and Retries

- `PageContainer` swaps to `ApiError` when the `app` store status is `error`. Selecting the retry button re-triggers `weatherStore.bootstrap()`.
- Search errors (e.g., geocoding timeouts or no results) are surfaced inline below the search bar via state owned by `MainContent`.
- API-specific failures bubble up via `HttpError`. The message is passed all the way to `app.lastError`, ensuring the toast text mirrors the actual upstream issue.

## 6. Subsequent Requests

- Every time the search flow selects a new location or the user hits Retry, `weatherStore.loadAll(location)` runs again with the same guard process.
- Unit changes do not trigger network requests; they are pure formatting updates derived from stored Celsius/mm/kmh values.
- Hourly selection only updates filtered data in memory—no additional API calls are fired.

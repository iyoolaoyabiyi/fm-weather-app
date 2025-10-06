# Design Decisions

This file records the key choices that shape the current implementation and the trade-offs they address.

## Pinia for State Management

- **Why**: Pinia integrates naturally with Vue 3’s composition API, offers TypeScript-friendly stores, and keeps application data reactive across components.
- **How**: We maintain three cohesive stores—`app`, `weather`, and `hourly`—so each concern (global UI state, weather payloads, UI selection) remains isolated yet composable.
- **Trade-offs**: Introduces a small amount of boilerplate (e.g., `storeToRefs`) but avoids prop-drilling and complex event chains.

## Service Layer Separation

- **Location vs Weather**: `location.service.ts` handles geolocation, reverse lookup, and IP fallback while `weather.service.ts` focuses on Open-Meteo forecasts and icon translation. Splitting the responsibilities makes testing and future API swaps easier.
- **HTTP Wrapper**: The shared `http` helper lets us apply timeouts, retries, and JSON parsing in one place. It also standardises error handling via the `HttpError` class, allowing the stores to surface meaningful feedback.

## Resilient Bootstrap Logic

- **Guarded Requests**: The weather store keeps a `requestId` that increments before each fetch. Late responses are ignored to prevent older results from overwriting the latest user selection.
- **Fallback Locations**: The `resolveInitialLocation` pipeline tries geolocation, reverse geocoding, IP-based lookup, and finally a static fallback. This ensures the landing experience always shows weather, even when permissions are blocked.
- **Error Surfacing**: Global errors go through the `app` store and render a dedicated, retryable error screen. Search-only failures remain local so cached weather data is preserved.

## Formatting & Conversions

- **Dedicated Utilities**: `units.ts` converts and formats values so that presentation components receive ready-to-render strings. This also centralises rounding logic.
- **Timezone Handling**: `lib/dayjs.ts` configures Day.js with UTC + timezone plugins once, preventing duplicated setup and ensuring consistent formatting across containers.

## Component Composition

- **Container vs Atomic Roles**: Containers connect stores to the view layer, while atomic components remain stateless. This separation makes it easier to reuse atoms in Storybook and keeps side effects out of unit tests.
- **Accessible Interactions**: Interactive atoms (daily/hourly cards, dropdown items) were converted to semantic buttons with ARIA attributes, supporting keyboard and screen-reader flows without additional JavaScript.

## Testing Strategy

- Stores and services expose pure functions or actions that are easy to unit test. Recent additions include:
  - A bootstrap test verifying initial load + guarded errors (`src/__tests__/weather.store.unit.spec.ts`).
  - Location-resolution tests that cover each fallback path (`src/__tests__/location.service.unit.spec.ts`).
- UI behaviour (dropdown focus trapping, etc.) remains covered by existing Playwright and component tests, providing a layered confidence approach.

## Future Considerations

- Persisting unit preferences to local storage or IndexedDB could make the experience stick across sessions.
- Caching per-location forecasts would let the app warm-start when revisiting previously searched cities.
- Integrating additional metrics (UV index, visibility, etc.) is straightforward via the service layer—just extend the API request and the formatter utilities.

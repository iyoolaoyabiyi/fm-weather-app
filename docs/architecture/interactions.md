# User Interaction Flows

This document expands on how user actions propagate through the application, from event handlers to service calls.

## Search and Location Selection

1. **Typing** into the search field updates the `SearchInput` component’s internal state.
   - After two characters, a debounced request is sent via `searchCity` (Open-Meteo forward geocoding).
   - Suggestions are displayed as a listbox, with keyboard arrows cycling through entries.
2. **Selecting a suggestion** emits `select` from `SearchInput` → `SearchContainer`.
   - The container clears any prior inline error, disables the button, and calls `weatherStore.loadAll(location)`.
   - App status returns to `loading`, so skeletons swap in while the request is in flight.
3. **Pressing Enter** fires the `enter` event.
   - If a suggestion is highlighted, it is treated like a selection.
   - If not, the container inspects existing suggestions; when none are available (and no request is pending) an inline “no results” message is shown.
4. **Error Handling**
   - Request failures set the inline message but keep the search field focused.
   - Users can retry instantly via the same `Enter` or click without refreshing the page.

## Unit System Controls

1. Toggling systems or individual units happens in `UnitsDropdown`.
   - Button clicks call `appStore.setUnits`, updating the `unit` state.
   - `appStore` recomputes derived `systemUnit` so the UI knows whether the configuration is metric, imperial, or custom.
2. Presentation components consume formatted strings via `units.ts` helpers, so the same weather data supports both Celsius/Fahrenheit and metric/imperial conversions instantly.
   - This avoids refetching forecasts or duplicating conversion logic in templates.

## Daily Forecast Selection

1. Daily cards are rendered as buttons in `DailyForecastContainer`.
   - Clicking a card calls `hourlyStore.selectDay(date)`.
   - Vue reactivity passes the selected key down to `HourlyForecastContainer`.
2. The hourly panel re-filters its dataset whenever the selected day or the forecast payload changes.
   - No additional APIs, only in-memory array filtering + formatting.

## Hourly Forecast Navigation

- The dropdown in `HourlyForecastDropdown` is bound to the same store values and exposes keyboard navigation + ARIA-compliant behaviour.
- Selecting a day through the dropdown or the cards produces the same store mutation, keeping the UI in sync.

## Retry & Error Recovery

1. When `app.status === 'error'`, `PageContainer` renders the `ApiError` component.
   - Clicking the retry button re-invokes `weatherStore.bootstrap()` to execute the full location detection + fetch flow.
2. Search-specific errors do not affect the global status; they are scoped to the search area so cached data remains visible.

## Accessibility Considerations

- All dropdowns expose ARIA attributes (`aria-expanded`, `aria-controls`, `aria-activedescendant`) for screen-reader support.
- Buttons switch to semantic `<button>` elements so keyboard navigation retains expected behaviour.
- Error messages sit next to the inputs they describe, keeping the experience consistent for assistive technologies.

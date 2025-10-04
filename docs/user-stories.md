# MVP

## **1. Search for weather by location**

**Story 1:** As a user, I want to search for weather by entering a city name so I can check conditions anywhere.  
**Acceptance criteria (happy + edge):**

- User can type in a search field.
- Autocomplete suggestions appear after typing ≥2 chars.
- Selecting a suggestion loads weather for that location.
- Pressing Enter executes the highlighted or typed search.
- “No results” state if nothing matches.
- Slow network → loading spinner.
- API error → retry + error message.
- Input blank → no request.

---

## **2. Current weather conditions (temperature, icon, location details)**

**Story 2:** As a user, I want to see the current temperature, icon, and location details so I know today’s weather at a glance.  
**Acceptance criteria:**

- Displays temp, weather icon, and city name.
- Last updated time shown (with timezone correction).
- Icon matches condition (e.g., rain, sun, cloudy).
- If icon mapping fails, fallback icon appears.
- Cached last weather with “offline” badge.

---

## **3. Additional metrics (feels like, humidity, wind, precipitation)**

**Story 3:** As a user, I want to view detailed metrics so I can better understand current conditions.  
**Acceptance criteria:**

- Displays feels-like temp alongside actual.
- Shows humidity % value.
- Visible wind speed
- Precipitation (rain/snow amount) visible.
- Zero values render as “0”, not “—”.
- Units reflect user’s selected system.

---

## **4. 7-day forecast**

**Story 4:** As a user, I want to see daily highs, lows, and icons for the next 7 days so I can plan ahead.  
**Acceptance criteria:**

- 7 forecast cards display with day name, hi/low, and icon.
- Selecting a card highlights it.
- Selected day connects to hourly forecast.
- If API returns fewer than 7 days, show what’s available + message.
- Inline retry option when error occurs

---

## **5. Hourly forecast**

**Story 5:** As a user, I want to view hourly forecasts for the selected day so I can schedule activities.  
**Acceptance criteria:**

- Timeline of 24 hours renders temps + icons.
- Horntal scrolling enabled with snap.
- Hover/focus/tap shows tooltip (temp, time, condition).
- Missing data shows placeholders.

---

## **6. Unit system toggle (Imperial/Metric, specific temp/wind/precip toggles)**

**Story 6:** As a user, I want to switch from Celsius to Fahrenheit, km/h to mph, and mm to inches (and vise versa) so I can see data in familiar units.  
**Acceptance criteria:**

- Global dropdown includes Metric and Imperial.
- Specific toggles exist for temp, wind, precipitation.
- Switching updates all modules instantly.
- Preferences persist across sessions.
- If storage blocked, session-only still works.

---

## **7. Responsive layout**

**Story 7:** As a user, I want the interface to adapt to my device so I can view weather comfortably on any screen.  
**Acceptance criteria:**

- Layout adjusts at breakpoints (mobile, tablet, desktop).
- No horizontal scrolling on mobile.
- Extreme widths (≤320px, ≥1440px) handled gracefully.
- Orientation change doesn’t break layout.

---

## **8. Hover and focus states**

**Story 8:** As a user, I want clear interactive states so I know when elements are clickable or focused.  
**Acceptance criteria:**

- All interactive elements have hover, pressed, focus, disabled states.
- Focus visible for keyboard users.
- On touch devices, hover-only styles don’t block usability.

---

## **9. Geolocation detection on first visit**

**Story 9:** As a user, I want the app to use my current location automatically on first visit so I instantly see local weather.  
**Acceptance criteria:**

- On load, prompt for geolocation permission.
- If granted, loads current location weather.
- If denied, default to IP address.

---

# Stretch

---

## **10. Favorites / saved locations** _(stretch goal)_

**Story 10:** As a user, I want to save favorite locations so I can quickly return to them.  
**Acceptance criteria:**

- User can add/remove a city from favorites.
- Favorites list persists across sessions.

---

## **11. Compare locations** _(stretch goal)_

**Story 11:** As a user, I want to view two or more locations side by side so I can compare conditions.  
**Acceptance criteria:**

- Compare mode allows selecting multiple locations.
- Side-by-side cards render current + forecast.
- Error state: if one location fails to load, others still render.

---

## **12. Extra metrics (UV index, visibility, pressure)** _(stretch goal)_

**Story 12:** As a user, I want extra weather metrics so I can assess safety and comfort.  
**Acceptance criteria:**

- UV index displays with severity label (low, moderate, high, extreme).
- Visibility shown in km/mi.
- Air pressure shown in hPa or inHg.
- Units match selected system.
- Missing data → metric hidden with no placeholder gap.

---

## **13. Sunrise / sunset with visual indicators** _(stretch goal)_

**Story 13:** As a user, I want to see sunrise and sunset times with visuals so I understand daylight hours.  
**Acceptance criteria:**

- Sunrise and sunset times displayed with icons.
- Visual indicator (progress bar, arc, or gradient) shows day progress.
- Timezone-correct values.
- Edge cases: polar day/night handled gracefully.

---

## **14. Animated weather backgrounds** _(stretch goal)_

**Story 14:** As a user, I want animated backgrounds that match the weather so the app feels alive.  
**Acceptance criteria:**

- Background changes by condition (rain, clear, cloudy, snow).
- Background adapts by time of day (day/night theme).
- Performance tested: animations don’t exceed LCP budget.
- Reduced motion preference disables background animations.

---

## **15. Voice search** _(stretch goal)_

**Story 15:** As a user, I want to search using voice so I can get weather hands-free.  
**Acceptance criteria:**

- Mic button available near search bar.
- User can speak a city name → resolves to location search.
- Errors (no mic access, no match) show clear messages.
- Fallback to text always available.

---

## **16. Dark / light mode themes with time-of-day adaptation** _(stretch goal)_

**Story 16:** As a user, I want the app to match dark/light mode and adapt by time of day so the UI feels natural.  
**Acceptance criteria:**

- App respects system preference for dark/light.
- Option to override in app settings.
- Time-of-day accent colors update automatically.
- Contrast passes accessibility tests in both modes.

---

## **17. Progressive Web App (PWA)** _(stretch goal)_

**Story 17:** As a user, I want to install the app on my device so I can access it like a native app.  
**Acceptance criteria:**

- Manifest defines name, icons, theme.
- Service worker caches assets + offline shell.
- Install prompt appears in supported browsers.
- App opens full screen when installed.
- Offline mode shows cached last-known weather data.

## Endpoints

- **Forecast:** `https://api.open-meteo.com/v1/forecast`
  - params: `latitude, longitude, timezone`
  - `current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,precipitation,weather_code`
    - `hourly=temperature_2m,apparent_temperature,weather_code`
    - `daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code`
- **Geocoding search:**  
   `https://geocoding-api.open-meteo.com/v1/search?name={q}&count=10&language=en`

## Data Models

```ts
export type UnitSystem = 'metric' | 'imperial' | 'custom'

export interface Location {
  id: string // stable key from geocoding result
  name: string // city
  admin1?: string // state/region
  country: string
  latitude: number
  longitude: number
  timezone: string // from API or guess by lat/lon
}

export interface CurrentConditions {
  asOf: string // ISO
  tempC: number
  feelsLikeC: number
  humidityPct: number
  windKmh: number
  precipMm: number
  weatherCode: number
}

export interface HourBlock {
  time: string // ISO
  tempC: number
  feelsLikeC: number
  weatherCode: number
}

export interface DayBlock {
  date: string // ISO date
  tempMaxC: number
  tempMinC: number
  precipMm: number
  weatherCode: number
}

export interface WeatherBundle {
  location: Location
  current: CurrentConditions
  hourly: HourBlock[] // 24–48
  daily: DayBlock[] // ~7
  fetchedAt: string // ISO
}
```

## WMO

### Icons

drizzle, fog, overcast, partly-cloudy, rain, snow, storm, sunny

| Code       | Description                                      |
| ---------- | ------------------------------------------------ |
| 0          | Clear sky                                        |
| 1, 2, 3    | Mainly clear, partly cloudy, and overcast        |
| 45, 48     | Fog and depositing rime fog                      |
| 51, 53, 55 | Drizzle: Light, moderate, and dense intensity    |
| 56, 57     | Freezing Drizzle: Light and dense intensity      |
| 61, 63, 65 | Rain: Slight, moderate and heavy intensity       |
| 66, 67     | Freezing Rain: Light and heavy intensity         |
| 71, 73, 75 | Snow fall: Slight, moderate, and heavy intensity |
| 77         | Snow grains                                      |
| 80, 81, 82 | Rain showers: Slight, moderate, and violent      |
| 85, 86     | Snow showers slight and heavy                    |
| 95 \*      | Thunderstorm: Slight or moderate                 |
| 96, 99 \*  | Thunderstorm with slight and heavy hail          |

## Units System and Conversion

Convert at render, then round.

**Formulas**

- Temp: `F = C × 9/5 + 32`, `C = (F − 32) × 5/9`
- Wind: `mph = kmh × 0.621371`, `kmh = mph / 0.621371`
- Precip: `in = mm / 25.4`, `mm = in × 25.4`

**Conversion Helper**

```ts
export function round(n: number, dp: number) {
  return Math.round(n * 10 ** dp) / 10 ** dp
}
export const convert = {
  toF: (c: number) => round((c * 9) / 5 + 32, 0),
  toC: (f: number) => round(((f - 32) * 5) / 9, 0),
  toMph: (kmh: number) => round(kmh * 0.621371, 0),
  toKmh: (mph: number) => round(mph / 0.621371, 0),
  toIn: (mm: number) => round(mm / 25.4, 0),
  toMm: (inch: number) => round(inch * 25.4, 0),
}
```

## States

- **loading:** show skeletons in current/hourly/daily.
- **success:** render data.
- **empty:** geocoding returned no results → show “No locations found.”
- **error:** request failed → show short message and a “Retry” button.

## Catching and Refresh Rules

- **Geocoding searches:** remember recent queries for a day. If the same text is typed again that day, reuse the results.
- **Weather data:** remember the last result for each location.
  - Current conditions: reuse for up to **10 minutes**. After 10 min, fetch again.
  - Hourly and daily: reuse for up to **60 minutes**.
- **Always fetch again** when:
  - The user picks a different location.
  - The user taps a manual **Refresh**.
- **If offline or a fetch fails:** show the last remembered data if available and mark it as “stale.”

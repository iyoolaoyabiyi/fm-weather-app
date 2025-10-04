import http from '@/lib/http'

export interface GeocodeDTO {
  results?: ReadonlyArray<{
    name: string
    country_code: string
    latitude: number
    longitude: number
    timezone: string
  }>
}

export interface Location {
  name: string
  lat: number
  lon: number
  timezone: string
}

export async function searchCity(q: string): Promise<ReadonlyArray<Location>> {
  const data = await http<GeocodeDTO>(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=en&format=json`,
    { timeoutMs: 8_000 },
  )
  const results = data.results ?? []
  return results.map(
    (r): Location => ({
      name: `${r.name}, ${r.country_code}`,
      lat: r.latitude,
      lon: r.longitude,
      timezone: r.timezone,
    }),
  )
}

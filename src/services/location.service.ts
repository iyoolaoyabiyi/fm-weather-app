import http from '@/lib/http'

export interface GeocodeDTO {
  results?: ReadonlyArray<{
    id?: number
    name: string
    admin1?: string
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

interface ReverseGeocodeDTO {
  results?: ReadonlyArray<{
    id?: number
    name: string
    admin1?: string
    country_code: string
    latitude: number
    longitude: number
    timezone?: string
  }>
}

interface IpLookupDTO {
  latitude?: number
  longitude?: number
  city?: string
  region?: string
  country?: string
  country_code?: string
  timezone?: string
}

export const FALLBACK_LOCATION: Location = {
  name: 'Iyesi Ota, NG',
  lat: 6.682,
  lon: 3.232,
  timezone: 'Africa/Lagos',
}

const formatLocationName = (name: string, countryCode?: string, region?: string) => {
  const parts = [name]
  if (region && region !== name) parts.push(region)
  if (countryCode) parts.push(countryCode)
  return parts.filter(Boolean).join(', ')
}

const toLocation = (candidate: {
  name: string
  admin1?: string
  latitude: number
  longitude: number
  timezone?: string
  country_code?: string
  country?: string
}): Location => ({
  name: formatLocationName(
    candidate.name,
    candidate.country_code ?? candidate.country,
    candidate.admin1,
  ),
  lat: candidate.latitude,
  lon: candidate.longitude,
  timezone: candidate.timezone ?? FALLBACK_LOCATION.timezone,
})

export async function searchCity(q: string): Promise<ReadonlyArray<Location>> {
  const data = await http<GeocodeDTO>(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=en&format=json`,
    { timeoutMs: 8_000 },
  )
  const results = data.results ?? []
  return results.map(toLocation)
}

export async function reverseLookup(lat: number, lon: number): Promise<Location | null> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    language: 'en',
    count: '1',
    format: 'json',
  })

  const data = await http<ReverseGeocodeDTO>(
    `https://geocoding-api.open-meteo.com/v1/reverse?${params.toString()}`,
    { timeoutMs: 6_000 },
  )

  const candidate = data.results?.[0]
  if (!candidate) return null
  return toLocation({
    name: candidate.name,
    admin1: candidate.admin1,
    latitude: candidate.latitude,
    longitude: candidate.longitude,
    timezone: candidate.timezone,
    country_code: candidate.country_code,
  })
}

export async function lookupByIp(): Promise<Location | null> {
  try {
    const data = await http<IpLookupDTO>('https://ipapi.co/json/', {
      timeoutMs: 6_000,
      cache: 'reload',
    })
    if (!data || typeof data.latitude !== 'number' || typeof data.longitude !== 'number')
      return null

    const name = data.city ?? data.region ?? 'Current Location'
    const candidate = {
      name,
      admin1: data.region,
      latitude: data.latitude,
      longitude: data.longitude,
      timezone: data.timezone,
      country_code: data.country_code ?? data.country,
    }

    return toLocation(candidate)
  } catch {
    return null
  }
}

export interface Coordinates {
  lat: number
  lon: number
}

export async function getCurrentCoordinates(options: PositionOptions = {}): Promise<Coordinates> {
  if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
    throw new Error('Geolocation not supported')
  }

  return await new Promise<Coordinates>((resolve, reject) => {
    const success = (position: GeolocationPosition) => {
      resolve({
        lat: position.coords.latitude,
        lon: position.coords.longitude,
      })
    }

    const failure = (error: GeolocationPositionError) => {
      reject(new Error(error.message || 'Failed to detect location'))
    }

    navigator.geolocation.getCurrentPosition(success, failure, {
      enableHighAccuracy: true,
      timeout: 10_000,
      maximumAge: 60_000,
      ...options,
    })
  })
}

export async function resolveInitialLocation(): Promise<Location> {
  try {
    const coords = await getCurrentCoordinates()
    const location = await reverseLookup(coords.lat, coords.lon)
    if (location) return location
    return {
      ...FALLBACK_LOCATION,
      lat: coords.lat,
      lon: coords.lon,
    }
  } catch {
    const ipLocation = await lookupByIp()
    if (ipLocation) return ipLocation
    return FALLBACK_LOCATION
  }
}

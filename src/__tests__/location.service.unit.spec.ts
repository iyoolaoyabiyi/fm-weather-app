import { afterEach, describe, expect, it, vi } from 'vitest'
import * as locationService from '@/services/location.service'

const { resolveInitialLocation, FALLBACK_LOCATION } = locationService

afterEach(() => {
  vi.restoreAllMocks()
})

describe('resolveInitialLocation', () => {
  it('returns reverse geocoded location when coordinates are available', async () => {
    const coords = { lat: 40.7128, lon: -74.006 }
    const mappedLocation = {
      name: 'New York, US',
      lat: coords.lat,
      lon: coords.lon,
      timezone: 'America/New_York',
    }

    vi.spyOn(locationService, 'getCurrentCoordinates').mockResolvedValueOnce(coords)
    vi.spyOn(locationService, 'reverseLookup').mockResolvedValueOnce(mappedLocation)
    const lookupByIpSpy = vi.spyOn(locationService, 'lookupByIp')

    const result = await resolveInitialLocation()

    expect(result).toEqual(mappedLocation)
    expect(locationService.reverseLookup).toHaveBeenCalledExactlyOnceWith(coords.lat, coords.lon)
    expect(lookupByIpSpy).not.toHaveBeenCalled()
  })

  it('falls back to IP lookup when geolocation fails', async () => {
    vi.spyOn(locationService, 'getCurrentCoordinates').mockRejectedValueOnce(new Error('denied'))
    vi.spyOn(locationService, 'reverseLookup').mockResolvedValueOnce(null)

    const ipLocation = {
      name: 'Berlin, DE',
      lat: 52.52,
      lon: 13.405,
      timezone: 'Europe/Berlin',
    }

    vi.spyOn(locationService, 'lookupByIp').mockResolvedValueOnce(ipLocation)

    const result = await resolveInitialLocation()

    expect(result).toEqual(ipLocation)
  })

  it('returns fallback location when all strategies fail', async () => {
    vi.spyOn(locationService, 'getCurrentCoordinates').mockRejectedValueOnce(new Error('denied'))
    vi.spyOn(locationService, 'lookupByIp').mockResolvedValueOnce(null)

    const result = await resolveInitialLocation()

    expect(result).toEqual(FALLBACK_LOCATION)
  })
})

import { afterEach, describe, expect, it, vi } from 'vitest'
import * as locationService from '@/services/location.service'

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

    vi.spyOn(locationService, 'getCurrentCoordinates').mockImplementation(async () => coords)
    vi.spyOn(locationService, 'reverseLookup').mockImplementation(async () => mappedLocation)
    const lookupByIpSpy = vi
      .spyOn(locationService, 'lookupByIp')
      .mockImplementation(async () => null)

    const result = await locationService.resolveInitialLocation()

    expect(result).toEqual(mappedLocation)
    expect(locationService.reverseLookup).toHaveBeenCalledExactlyOnceWith(coords.lat, coords.lon)
    expect(lookupByIpSpy).not.toHaveBeenCalled()
  })

  it('falls back to IP lookup when geolocation fails', async () => {
    vi.spyOn(locationService, 'getCurrentCoordinates').mockImplementation(async () => {
      throw new Error('denied')
    })
    vi.spyOn(locationService, 'reverseLookup').mockImplementation(async () => null)

    const ipLocation = {
      name: 'Lagos, NG',
      lat: 6.5244,
      lon: 3.3792,
      timezone: 'Africa/Lagos',
    }

    vi.spyOn(locationService, 'lookupByIp').mockImplementation(async () => ipLocation)

    const result = await locationService.resolveInitialLocation()

    expect(result).toEqual(ipLocation)
  })

  it('returns fallback location when all strategies fail', async () => {
    vi.spyOn(locationService, 'getCurrentCoordinates').mockImplementation(async () => {
      throw new Error('denied')
    })
    vi.spyOn(locationService, 'lookupByIp').mockImplementation(async () => null)

    const result = await locationService.resolveInitialLocation()

    expect(result).toEqual(locationService.FALLBACK_LOCATION)
  })
})

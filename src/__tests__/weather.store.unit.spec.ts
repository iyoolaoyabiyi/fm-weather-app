import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/services/weather.service', () => ({
  fetchAndMapForecast: vi.fn(),
}))

vi.mock('@/services/location.service', () => ({
  resolveInitialLocation: vi.fn(),
  FALLBACK_LOCATION: {
    name: 'Iyesi Ota, NG',
    lat: 6.682,
    lon: 3.232,
    timezone: 'Africa/Lagos',
  },
}))

import { HttpError } from '@/lib/http'
import type { Location } from '@/services/location.service'
import { FALLBACK_LOCATION, resolveInitialLocation } from '@/services/location.service'
import { fetchAndMapForecast, type weatherData } from '@/services/weather.service'
import useAppStore from '@/stores/app'
import useWeatherStore from '@/stores/weather'

const mockedFetch = vi.mocked(fetchAndMapForecast)
const mockedResolveLocation = vi.mocked(resolveInitialLocation)

describe('useWeatherStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    mockedFetch.mockReset()
    mockedResolveLocation.mockReset()
  })

  const buildLocation = (): Location => ({
    name: 'Lisbon, PT',
    lat: 38.7369,
    lon: -9.1427,
    timezone: 'UTC',
  })

  describe('loadAll', () => {
    it('populates the weather state and updates app status on success', async () => {
      const location = buildLocation()
      const forecast: weatherData = {
        current: {
          observedAt: '2024-02-01T12:00:00.000Z',
          tempC: 12,
          feelsLikeC: 10,
          icon: 'partly',
          humidity: 70,
          windKmh: 15,
          precipMm: 2,
        },
        daily: [
          { date: '2024-02-01', tMinC: 8, tMaxC: 15, icon: 'clear' },
          { date: '2024-02-02', tMinC: 7, tMaxC: 13, icon: 'rain' },
        ],
        hourly: [
          { time: '2024-02-01T10:00:00Z', tempC: 10, icon: 'partly' },
          { time: '2024-02-01T11:00:00Z', tempC: 11, icon: 'rain' },
        ],
      }
      mockedFetch.mockResolvedValueOnce(forecast)

      const weatherStore = useWeatherStore()
      const appStore = useAppStore()

      await weatherStore.loadAll(location)

      expect(mockedFetch).toHaveBeenCalledExactlyOnceWith(location)
      expect(weatherStore.location.active).toEqual(location)
      expect(weatherStore.current).toEqual(forecast.current)
      expect(weatherStore.daily).toEqual(forecast.daily)
      expect(weatherStore.hourly).toEqual(forecast.hourly)
      expect(appStore.status).toBe('populated')
      expect(appStore.lastError).toBe('')
    })

    it('stores a generic error when fetch rejects with a non-HTTP error', async () => {
      const location = buildLocation()
      mockedFetch.mockRejectedValueOnce(new Error('network down'))

      const weatherStore = useWeatherStore()
      const appStore = useAppStore()

      await expect(weatherStore.loadAll(location)).rejects.toThrow('network down')
      expect(appStore.status).toBe('error')
      expect(appStore.lastError).toBe('Failed to load weather')
    })

    it('stores the HTTP error message when fetch rejects with HttpError', async () => {
      const location = buildLocation()
      const response = new Response('', { status: 502, statusText: 'Bad Gateway' })
      mockedFetch.mockRejectedValueOnce(new HttpError(response, 'Gateway down'))

      const weatherStore = useWeatherStore()
      const appStore = useAppStore()

      await expect(weatherStore.loadAll(location)).rejects.toThrow('Gateway down')
      expect(appStore.status).toBe('error')
      expect(appStore.lastError).toBe('Gateway down')
    })
  })

  describe('bootstrap', () => {
    it('loads the fallback location on start', async () => {
      const forecast: weatherData = {
        current: {
          observedAt: '2024-02-01T12:00:00.000Z',
          tempC: 14,
          feelsLikeC: 12,
          icon: 'clear',
          humidity: 60,
          windKmh: 20,
          precipMm: 0,
        },
        daily: [],
        hourly: [],
      }
      mockedFetch.mockResolvedValueOnce(forecast)

      const weatherStore = useWeatherStore()
      const appStore = useAppStore()

      await weatherStore.bootstrap()

      expect(mockedResolveLocation).not.toHaveBeenCalled()
      expect(mockedFetch).toHaveBeenCalledExactlyOnceWith(FALLBACK_LOCATION)
      expect(appStore.status).toBe('populated')
      expect(weatherStore.location.active).toEqual(FALLBACK_LOCATION)
    })

    it('updates error state when loading fails', async () => {
      mockedFetch.mockRejectedValueOnce(new Error('network down'))

      const weatherStore = useWeatherStore()
      const appStore = useAppStore()

      await expect(weatherStore.bootstrap()).resolves.toBeUndefined()
      expect(appStore.status).toBe('error')
      expect(appStore.lastError).toBe('Failed to load weather')
      expect(mockedResolveLocation).not.toHaveBeenCalled()
    })
  })

  describe('loadCurrentLocation', () => {
    it('resolves user location and loads the forecast', async () => {
      const location = buildLocation()
      const forecast: weatherData = {
        current: {
          observedAt: '2024-03-01T08:00:00.000Z',
          tempC: 10,
          feelsLikeC: 9,
          icon: 'partly',
          humidity: 71,
          windKmh: 12,
          precipMm: 1,
        },
        daily: [],
        hourly: [],
      }

      mockedResolveLocation.mockResolvedValueOnce(location)
      mockedFetch.mockResolvedValueOnce(forecast)

      const weatherStore = useWeatherStore()
      const appStore = useAppStore()

      await weatherStore.loadCurrentLocation()

      expect(mockedResolveLocation).toHaveBeenCalledTimes(1)
      expect(mockedFetch).toHaveBeenCalledExactlyOnceWith(location)
      expect(appStore.status).toBe('populated')
      expect(weatherStore.location.active).toEqual(location)
    })
  })
})

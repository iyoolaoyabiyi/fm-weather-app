import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/services/weather.service', () => ({
  fetchAndMapForecast: vi.fn(),
}))

import { HttpError } from '@/lib/http'
import type { Location } from '@/services/location.service'
import { fetchAndMapForecast, type weatherData } from '@/services/weather.service'
import useAppStore from '@/stores/app'
import useWeatherStore from '@/stores/weather'

const mockedFetch = vi.mocked(fetchAndMapForecast)

describe('useWeatherStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    mockedFetch.mockReset()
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
})

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/http', () => ({
  default: vi.fn(),
}))

import http from '@/lib/http'
import { fetchAndMapForecast } from '@/services/weather.service'

const mockedHttp = vi.mocked(http)

const location = {
  name: 'Testville, TZ',
  lat: 12.34,
  lon: -56.78,
  timezone: 'UTC',
}

describe('fetchAndMapForecast', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2024-02-01T12:00:00Z'))
    mockedHttp.mockReset()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('maps DTO payload into domain models and calls the forecast endpoint with expected params', async () => {
    mockedHttp.mockResolvedValueOnce({
      current: {
        temperature_2m: 9,
        apparent_temperature: 7,
        relative_humidity_2m: 80,
        precipitation: 1.2,
        wind_speed_10m: 20,
        weather_code: 3,
      },
      hourly: {
        time: ['2024-02-01T10:00', '2024-02-01T11:00'],
        temperature_2m: [9, 10],
        weather_code: [0, 80],
      },
      daily: {
        time: ['2024-02-01', '2024-02-02'],
        temperature_2m_min: [4, 6],
        temperature_2m_max: [12, 13],
        weather_code: [71, 99],
      },
    })

    const result = await fetchAndMapForecast(location)

    expect(mockedHttp).toHaveBeenCalledTimes(1)
    const firstCall = mockedHttp.mock.calls[0]
    if (!firstCall) throw new Error('http mock was not invoked')
    const [url] = firstCall
    expect(url).toContain('https://api.open-meteo.com/v1/forecast?')
    expect(url).toContain('latitude=12.34')
    expect(url).toContain('longitude=-56.78')
    expect(url).toContain('timezone=UTC')
    expect(url).toContain(
      'current=temperature_2m%2Capparent_temperature%2Crelative_humidity_2m%2Cprecipitation%2Cwind_speed_10m%2Cweather_code',
    )
    expect(url).toContain('hourly=temperature_2m%2Cweather_code')
    expect(url).toContain('daily=temperature_2m_min%2Ctemperature_2m_max%2Cweather_code')

    expect(result.current).toEqual({
      observedAt: '2024-02-01T12:00:00.000Z',
      tempC: 9,
      feelsLikeC: 7,
      icon: 'cloudy',
      humidity: 80,
      windKmh: 20,
      precipMm: 1.2,
    })
    expect(result.hourly).toEqual([
      { time: '2024-02-01T10:00', tempC: 9, icon: 'clear' },
      { time: '2024-02-01T11:00', tempC: 10, icon: 'rain' },
    ])
    expect(result.daily).toEqual([
      { date: '2024-02-01', tMinC: 4, tMaxC: 12, icon: 'snow' },
      { date: '2024-02-02', tMinC: 6, tMaxC: 13, icon: 'storm' },
    ])
  })

  it('leaves optional fields undefined when the API omits them', async () => {
    mockedHttp.mockResolvedValueOnce({
      current: {
        temperature_2m: 15,
        weather_code: 45,
      },
      hourly: {
        time: [],
        temperature_2m: [],
        weather_code: [],
      },
      daily: {
        time: [],
        temperature_2m_min: [],
        temperature_2m_max: [],
        weather_code: [],
      },
    })

    const result = await fetchAndMapForecast(location)

    expect(result.current).toMatchObject({
      tempC: 15,
      feelsLikeC: undefined,
      humidity: undefined,
      windKmh: undefined,
      precipMm: undefined,
      icon: 'fog',
    })
  })
})

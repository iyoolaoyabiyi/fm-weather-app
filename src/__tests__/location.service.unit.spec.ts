import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/http', () => ({
  default: vi.fn(),
}))

import http from '@/lib/http'
import { searchCity } from '@/services/location.service'

const mockedHttp = vi.mocked(http)

describe('searchCity', () => {
  beforeEach(() => {
    mockedHttp.mockReset()
  })

  it('maps geocoding results into location models', async () => {
    mockedHttp.mockResolvedValueOnce({
      results: [
        {
          name: 'Lisbon',
          country_code: 'PT',
          latitude: 38.7369,
          longitude: -9.1427,
          timezone: 'Europe/Lisbon',
        },
        {
          name: 'Porto',
          country_code: 'PT',
          latitude: 41.1579,
          longitude: -8.6291,
          timezone: 'Europe/Lisbon',
        },
      ],
    })

    const locations = await searchCity('port')

    expect(mockedHttp).toHaveBeenCalledTimes(1)
    const firstCall = mockedHttp.mock.calls[0]
    if (!firstCall) throw new Error('http mock was not invoked')
    const [url] = firstCall
    expect(url).toContain('https://geocoding-api.open-meteo.com/v1/search?')
    expect(url).toContain('name=port')
    expect(url).toContain('count=5')

    expect(locations).toEqual([
      {
        name: 'Lisbon, PT',
        lat: 38.7369,
        lon: -9.1427,
        timezone: 'Europe/Lisbon',
      },
      {
        name: 'Porto, PT',
        lat: 41.1579,
        lon: -8.6291,
        timezone: 'Europe/Lisbon',
      },
    ])
  })

  it('returns an empty array when the API omits results', async () => {
    mockedHttp.mockResolvedValueOnce({})

    const locations = await searchCity('missing')
    expect(locations).toEqual([])
  })
})

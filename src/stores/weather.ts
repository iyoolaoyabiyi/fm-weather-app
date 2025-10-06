import { fetchAndMapForecast } from '@/services/weather.service'
import type { CurrentConditions, DayBlock, HourBlock } from '@/services/weather.service'
import {
  FALLBACK_LOCATION,
  resolveInitialLocation,
  type Location,
} from '@/services/location.service'
import useAppStore from './app'
import { HttpError } from '@/lib/http'
import { defineStore } from 'pinia'

export interface WeatherState {
  location: {
    active: Location | null
    requestId: number
  }
  current: CurrentConditions | null
  daily: ReadonlyArray<DayBlock>
  hourly: ReadonlyArray<HourBlock>
}

const useWeatherStore = defineStore('weather', {
  state: (): WeatherState => ({
    location: {
      active: null,
      requestId: 0,
      // history: Location[]
    },
    current: null,
    daily: [],
    hourly: [],
  }),
  actions: {
    async loadAll(location: Location): Promise<void> {
      const app = useAppStore()
      const requestId = ++this.location.requestId
      this.location.active = location
      this.current = null
      this.daily = []
      this.hourly = []
      app.setStatus('loading')

      try {
        const { current, daily, hourly } = await fetchAndMapForecast(location)

        if (requestId !== this.location.requestId) return

        this.current = current
        this.daily = daily
        this.hourly = hourly

        app.setStatus('populated')
      } catch (e) {
        const msg = e instanceof HttpError ? e.message : 'Failed to load weather'
        if (requestId === this.location.requestId) app.fail(msg)
        throw e
      }
    },
    async bootstrap(): Promise<void> {
      try {
        await this.loadAll(FALLBACK_LOCATION)
      } catch {
        // loadAll already recorded the failure state on the app store
      }
    },
    async loadCurrentLocation(): Promise<void> {
      const app = useAppStore()
      try {
        const location = await resolveInitialLocation()
        await this.loadAll(location)
      } catch (error) {
        const message =
          error instanceof Error && error.message
            ? error.message
            : 'Unable to determine your location'
        if (app.status !== 'error') app.fail(message)
        throw error
      }
    },
  },
})

export default useWeatherStore

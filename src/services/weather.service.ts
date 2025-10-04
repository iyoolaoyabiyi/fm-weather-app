import http from '@/lib/http'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import tz from 'dayjs/plugin/timezone'
import type { Location } from './location.service'

dayjs.extend(utc)
dayjs.extend(tz)

export type IconKey = 'clear' | 'partly' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm' | 'unknown'

export interface CurrentConditions {
  observedAt: string
  tempC: number
  feelsLikeC?: number
  icon: IconKey
  humidity?: number
  windKmh?: number
  precipMm?: number
}
export interface DayBlock {
  date: string
  tMinC: number
  tMaxC: number
  icon: IconKey
}
export interface HourBlock {
  time: string
  tempC: number
  icon: IconKey
}
type Wmo =
  | 0
  | 1
  | 2
  | 3
  | 45
  | 48
  | 51
  | 53
  | 55
  | 61
  | 63
  | 65
  | 80
  | 81
  | 82
  | 71
  | 73
  | 75
  | 85
  | 86
  | 95
  | 96
  | 99
  | number
export interface ForecastDTO {
  current: {
    temperature_2m: number
    apparent_temperature?: number
    relative_humidity_2m?: number
    precipitation?: number
    wind_speed_10m?: number
    weather_code: Wmo
  }
  hourly: {
    time: ReadonlyArray<string>
    temperature_2m: ReadonlyArray<number>
    weather_code: ReadonlyArray<Wmo>
  }
  daily: {
    time: ReadonlyArray<string>
    temperature_2m_min: ReadonlyArray<number>
    temperature_2m_max: ReadonlyArray<number>
    weather_code: ReadonlyArray<Wmo>
  }
}

export interface weatherData {
  current: CurrentConditions
  daily: DayBlock[]
  hourly: HourBlock[]
}

const mapWmo = (c: Wmo): IconKey => {
  if (c === 0) return 'clear'
  if (c === 1 || c === 2) return 'partly'
  if (c === 3) return 'cloudy'
  if (c === 45 || c === 48) return 'fog'
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(c)) return 'rain'
  if ([71, 73, 75, 85, 86].includes(c)) return 'snow'
  if ([95, 96, 99].includes(c)) return 'storm'
  return 'unknown'
}

export async function fetchAndMapForecast(
  location: Location,
): Promise<{ current: CurrentConditions; daily: DayBlock[]; hourly: HourBlock[] }> {
  const params = new URLSearchParams({
    latitude: String(location.lat),
    longitude: String(location.lon),
    current: [
      'temperature_2m',
      'apparent_temperature',
      'relative_humidity_2m',
      'precipitation',
      'wind_speed_10m',
      'weather_code',
    ].join(','),
    hourly: ['temperature_2m', 'weather_code'].join(','),
    daily: ['temperature_2m_min', 'temperature_2m_max', 'weather_code'].join(','),
    timezone: location.timezone,
  })

  const dto = await http<ForecastDTO>(
    `https://api.open-meteo.com/v1/forecast?${params.toString()}`,
    { timeoutMs: 10_000 },
  )

  const current: CurrentConditions = {
    observedAt: dayjs().tz(location.timezone).toISOString(),
    tempC: dto.current.temperature_2m,
    feelsLikeC: dto.current.apparent_temperature,
    icon: mapWmo(dto.current.weather_code),
    humidity: dto.current.relative_humidity_2m,
    windKmh: dto.current.wind_speed_10m,
    precipMm: dto.current.precipitation,
  }

  const daily: DayBlock[] = dto.daily.time.map(
    (t, i): DayBlock => ({
      date: t,
      tMinC: dto.daily.temperature_2m_min[i] as number,
      tMaxC: dto.daily.temperature_2m_max[i] as number,
      icon: mapWmo(dto.daily.weather_code[i] as number),
    }),
  )

  const hourly: HourBlock[] = dto.hourly.time.map(
    (t, i): HourBlock => ({
      time: t,
      tempC: dto.hourly.temperature_2m[i] as number,
      icon: mapWmo(dto.hourly.weather_code[i] as number),
    }),
  )

  return { current, daily, hourly }
}

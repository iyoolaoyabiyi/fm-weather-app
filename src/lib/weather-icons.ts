import type { IconKey } from '@/services/weather.service'

export type WeatherIconName =
  | 'sunny'
  | 'partly-cloudy'
  | 'overcast'
  | 'fog'
  | 'rain'
  | 'snow'
  | 'storm'

export const toWeatherIconName = (key: IconKey): WeatherIconName => {
  switch (key) {
    case 'clear':
      return 'sunny'
    case 'partly':
      return 'partly-cloudy'
    case 'cloudy':
      return 'overcast'
    case 'fog':
      return 'fog'
    case 'rain':
      return 'rain'
    case 'snow':
      return 'snow'
    case 'storm':
      return 'storm'
    case 'unknown':
    default:
      return 'overcast'
  }
}

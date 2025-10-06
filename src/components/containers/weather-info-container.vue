<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import SkeletonComponent from '@/components/atomic/skeleton-component.vue'
import WeatherInfo from '../composite/weather-info.vue'
import useAppStore from '@/stores/app'
import useWeatherStore from '@/stores/weather'
import { formatTemperature } from '@/lib/units'
import { toWeatherIconName } from '@/lib/weather-icons'
import dayjs from '@/lib/dayjs'

const appStore = useAppStore()
const weatherStore = useWeatherStore()

const { status, unit } = storeToRefs(appStore)
const { current, location } = storeToRefs(weatherStore)

const isLoading = computed(() => status.value === 'loading')
const hasWeather = computed(() => !!current.value && status.value === 'populated')

const locationLabel = computed(() => location.value.active?.name ?? 'Detecting location…')

const dateLabel = computed(() => {
  if (!current.value) return ''
  const timezone = location.value.active?.timezone ?? 'UTC'
  const observed = dayjs(current.value.observedAt).tz(timezone)
  return `Updated ${observed.format('dddd, MMM D [at] h:mm A')} (${observed.format('z')})`
})

const temperatureLabel = computed(() =>
  current.value ? formatTemperature(current.value.tempC, unit.value.temp) : '—',
)

const iconName = computed(() =>
  current.value ? toWeatherIconName(current.value.icon) : toWeatherIconName('cloudy'),
)
</script>

<template>
  <section class="weather-info-container flex flex-col" aria-label="Current weather">
    <SkeletonComponent v-if="isLoading" variant="container" />
    <WeatherInfo
      v-else-if="hasWeather"
      :location="locationLabel"
      :date-label="dateLabel"
      :temperature-label="temperatureLabel"
      :icon="iconName"
    />
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import dayjs from '@/lib/dayjs'
import SkeletonComponent from '@/components/atomic/skeleton-component.vue'
import HourlyForecastItem from '../atomic/hourly-forecast-item.vue'
import HourlyForecastDropdown from '../composite/hourly-forecast-dropdown.vue'
import useAppStore from '@/stores/app'
import useWeatherStore from '@/stores/weather'
import useHourlyStore from '@/stores/hourly'
import { formatTemperature } from '@/lib/units'
import { toWeatherIconName } from '@/lib/weather-icons'

const appStore = useAppStore()
const weatherStore = useWeatherStore()
const hourlyStore = useHourlyStore()

const { status, unit } = storeToRefs(appStore)
const { hourly, location } = storeToRefs(weatherStore)
const { selectedDay } = storeToRefs(hourlyStore)

const isLoading = computed(() => status.value === 'loading')

const timezone = computed(() => location.value.active?.timezone ?? 'UTC')

const activeDay = computed(() => {
  if (selectedDay.value) return selectedDay.value
  const firstHour = hourly.value[0]
  if (!firstHour) return null
  return dayjs(firstHour.time).tz(timezone.value).format('YYYY-MM-DD')
})

const items = computed(() => {
  if (status.value !== 'populated' || !activeDay.value) return []
  return hourly.value
    .filter((hour) => dayjs(hour.time).tz(timezone.value).format('YYYY-MM-DD') === activeDay.value)
    .map((hour) => {
      const timestamp = dayjs(hour.time).tz(timezone.value)
      return {
        key: hour.time,
        timeLabel: timestamp.format('h A'),
        temperatureLabel: formatTemperature(hour.tempC, unit.value.temp, {
          includeUnit: false,
        }),
        icon: toWeatherIconName(hour.icon),
      }
    })
})
</script>

<template>
  <aside
    class="hourly-forecast-container relative flex flex-col gap-200 bg-neutral-800 px-300 pb-300 rounded-20 justify-start overflow-y-scroll max-h-[740px]"
    aria-labelledby="hourly-forecast-title"
  >
    <header class="flex justify-between items-center sticky top-0 bg-neutral-800 pt-300 z-2">
      <h3 id="hourly-forecast-title" class="text-preset-5">Hourly forecast</h3>
      <HourlyForecastDropdown />
    </header>
    <template v-if="isLoading">
      <SkeletonComponent variant="list" v-for="id in 24" :key="id" />
    </template>
    <template v-else>
      <ul class="flex flex-col gap-150 list-none p-0 m-0" role="list">
        <HourlyForecastItem
          v-for="item in items"
          :key="item.key"
          :time-label="item.timeLabel"
          :temperature-label="item.temperatureLabel"
          :icon="item.icon"
        />
      </ul>
      <p v-if="!items.length" class="text-preset-8 text-neutral-300 py-200">
        No hourly data available for the selected day.
      </p>
    </template>
  </aside>
</template>

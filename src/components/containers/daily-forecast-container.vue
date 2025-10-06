<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import dayjs from '@/lib/dayjs'
import SkeletonComponent from '@/components/atomic/skeleton-component.vue'
import DailyForecastItem from '../atomic/daily-forecast-item.vue'
import useAppStore from '@/stores/app'
import useWeatherStore from '@/stores/weather'
import useHourlyStore from '@/stores/hourly'
import { formatTemperature } from '@/lib/units'
import { toWeatherIconName } from '@/lib/weather-icons'

const appStore = useAppStore()
const weatherStore = useWeatherStore()
const hourlyStore = useHourlyStore()

const { status, unit } = storeToRefs(appStore)
const { daily, location } = storeToRefs(weatherStore)
const { selectedDay } = storeToRefs(hourlyStore)

const isLoading = computed(() => status.value === 'loading')

const items = computed(() => {
  if (status.value !== 'populated') return []
  const timezone = location.value.active?.timezone ?? 'UTC'

  return daily.value.map((day) => {
    const date = dayjs(day.date).tz(timezone)
    const isToday = date.isSame(dayjs().tz(timezone), 'day')
    const isTomorrow = date.isSame(dayjs().tz(timezone).add(1, 'day'), 'day')
    const label = isToday ? 'Today' : isTomorrow ? 'Tomorrow' : date.format('ddd')

    return {
      key: day.date,
      label,
      hi: formatTemperature(day.tMaxC, unit.value.temp, { includeUnit: false }),
      low: formatTemperature(day.tMinC, unit.value.temp, { includeUnit: false }),
      icon: toWeatherIconName(day.icon),
    }
  })
})

const limitedMessage = computed(() =>
  status.value === 'populated' && items.value.length > 0 && items.value.length < 7
    ? `Only ${items.value.length} day forecast available for this location.`
    : '',
)

const handleSelect = (dayKey: string) => {
  hourlyStore.selectDay(dayKey)
}
</script>

<template>
  <section
    class="daily-forecast-container flex flex-col gap-250"
    aria-labelledby="daily-forecast-title"
  >
    <header class="panel__header">
      <h2 id="daily-forecast-title" class="text-preset-5">Daily Forecast</h2>
      <p v-if="limitedMessage" class="text-preset-9 text-neutral-300">{{ limitedMessage }}</p>
    </header>
    <ul
      class="grid grid-cols-3 md:grid-cols-7 gap-200 justify-between list-none p-0 m-0"
      role="list"
    >
      <template v-if="isLoading">
        <SkeletonComponent variant="card" v-for="id in 7" :key="id" />
      </template>
      <template v-else>
        <DailyForecastItem
          v-for="item in items"
          :key="item.key"
          :label="item.label"
          :hi="item.hi"
          :low="item.low"
          :icon="item.icon"
          :selected="selectedDay === item.key"
          @select="handleSelect(item.key)"
        />
      </template>
    </ul>
  </section>
</template>

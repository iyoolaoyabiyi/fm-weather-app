<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import SkeletonComponent from '@/components/atomic/skeleton-component.vue'
import WeatherDetaillItem from '../atomic/weather-detaill-item.vue'
import useAppStore from '@/stores/app'
import useWeatherStore from '@/stores/weather'
import { formatPrecipitation, formatTemperature, formatWind, formatPercentage } from '@/lib/units'

const appStore = useAppStore()
const weatherStore = useWeatherStore()
const { status, unit } = storeToRefs(appStore)
const { current } = storeToRefs(weatherStore)

const isLoading = computed(() => status.value === 'loading')
const metrics = computed(() => {
  if (!current.value || status.value !== 'populated') return []

  const feelsLike =
    current.value.feelsLikeC !== undefined ? current.value.feelsLikeC : current.value.tempC

  return [
    {
      property: 'Feels like',
      value: formatTemperature(feelsLike, unit.value.temp),
    },
    {
      property: 'Humidity',
      value: formatPercentage(current.value.humidity),
    },
    {
      property: 'Wind',
      value: formatWind(current.value.windKmh, unit.value.wind),
    },
    {
      property: 'Precipitation',
      value: formatPrecipitation(current.value.precipMm, unit.value.precip),
    },
  ]
})
</script>

<template>
  <section
    class="weather-details-container grid grid-cols-2 md:grid-cols-4 gap-300 justify-between items-stretch"
    aria-label="Key metrics"
  >
    <template v-if="isLoading">
      <SkeletonComponent variant="card" v-for="id in 4" :key="id" />
    </template>
    <template v-else>
      <WeatherDetaillItem
        v-for="metric in metrics"
        :key="metric.property"
        :property="metric.property"
        :value="metric.value"
      />
    </template>
  </section>
</template>

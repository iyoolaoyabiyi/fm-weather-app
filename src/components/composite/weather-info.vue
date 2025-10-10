<script setup lang="ts">
import IconComponent from '@/components/atomic/icon-component.vue'
import type { WeatherIconName } from '@/lib/weather-icons'
import bgTodayLargeUrl from '@/assets/images/bg-today-large.svg'

defineProps<{
  location: string
  dateLabel: string
  temperatureLabel: string
  icon: WeatherIconName
}>()
</script>

<template>
  <div
    class="relative overflow-hidden flex flex-col md:flex-row gap-200 md:gap-unset justify-between items-center px-300 py-1000 rounded-20 mb-400 bg-neutral-900"
  >
    <img
      :src="bgTodayLargeUrl"
      alt=""
      aria-hidden="true"
      decoding="async"
      fetchpriority="high"
      class="absolute inset-0 h-full w-full object-cover"
    />
    <div class="flex flex-col gap-150 z-1">
      <h2 class="text-preset-4">{{ location }}</h2>
      <p class="text-preset-6">{{ dateLabel }}</p>
    </div>
    <div class="flex items-center z-1">
      <IconComponent variant="weather" :type="icon" size="lg" />
      <p class="text-preset-0.5 sm:text-preset-1">{{ temperatureLabel }}</p>
    </div>
  </div>
</template>

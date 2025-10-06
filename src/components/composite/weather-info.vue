<script setup lang="ts">
import IconComponent from '@/components/atomic/icon-component.vue'
import type { WeatherIconName } from '@/lib/weather-icons'

defineProps<{
  location: string
  dateLabel: string
  temperatureLabel: string
  icon: WeatherIconName
}>()
</script>

<template>
  <div
    class="flex flex-col md:flex-row gap-200 md:gap-unset justify-between items-center bg-[url(../images/bg-today-large.svg)] bg-no-repeat bg-cover px-300 py-1000 rounded-20 mb-400"
  >
    <div class="flex flex-col gap-150">
      <h2 class="text-preset-4">{{ location }}</h2>
      <p class="text-preset-6">{{ dateLabel }}</p>
    </div>
    <div class="flex items-center">
      <IconComponent variant="weather" :type="icon" size="lg" />
      <p class="text-preset-0.5 sm:text-preset-1">{{ temperatureLabel }}</p>
    </div>
  </div>
</template>

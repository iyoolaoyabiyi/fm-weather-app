<script setup lang="ts">
import IconComponent from '@/components/atomic/icon-component.vue'
import type { WeatherIconName } from '@/lib/weather-icons'

defineProps<{
  timeLabel: string
  temperatureLabel: string
  icon: WeatherIconName
}>()
</script>
<template>
  <li class="list-none">
    <div
      class="flex justify-between items-center pl-150 pr-200 py-125 bg-neutral-700 rounded-8 text-preset-5 border border-neutral-600 gap-100"
    >
      <div class="flex items-center gap-100">
        <IconComponent variant="weather" :type="icon" size="sm" />
        <p>{{ timeLabel }}</p>
      </div>
      <p>{{ temperatureLabel }}</p>
    </div>
  </li>
</template>

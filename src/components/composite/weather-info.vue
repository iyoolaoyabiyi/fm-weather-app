<script setup lang="ts">
import { reactive } from 'vue'
import IconComponent from '@/components/atomic/icon-component.vue'

const weatherInfo = reactive({
  location: 'Berlin, Germany',
  date: 'Tuesday, August 5, 2025',
  temperature: '20°C',
  weatherCode: 'sunny',
})
</script>

<template>
  <div
    class="flex flex-col md:flex-row gap-200 md:gap-unset justify-between items-center bg-[url(../images/bg-today-large.svg)] bg-no-repeat bg-cover px-300 py-1000 rounded-20 mb-400"
  >
    <div class="flex flex-col gap-150">
      <h2 class="text-preset-4">{{ weatherInfo.location }}</h2>
      <p class="text-preset-6">{{ weatherInfo.date }}</p>
    </div>
    <div class="flex items-center">
      <IconComponent variant="weather" type="sunny" size="lg" alt="Sunny icon" />
      <p class="text-preset-0.5 sm:text-preset-1">{{ weatherInfo.temperature }}</p>
    </div>
  </div>
</template>

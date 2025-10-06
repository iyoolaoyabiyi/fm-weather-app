<script setup lang="ts">
import SkeletonComponent from '@/components/atomic/skeleton-component.vue'
import WeatherDetaillItem from '../atomic/weather-detaill-item.vue'
import { computed, reactive } from 'vue'
const weatherDetails = reactive({
  temperature: '20°C',
  humidity: '46%',
  wind: '14 km/hr',
  precipitation: '0 mm',
})
const app = reactive({
  status: {
    loading: false,
    populated: true,
  },
})
const isPopulated = computed(() => !app.status.loading && app.status.populated)
</script>

<template>
  <section
    class="weather-details-container grid grid-cols-2 md:grid-cols-4 gap-300 justify-between items-stretch"
    aria-label="Key metrics placeholders"
  >
    <template v-if="app.status.loading">
      <SkeletonComponent variant="card" v-for="id in 4" :key="id" />
    </template>
    <template v-else-if="isPopulated">
      <WeatherDetaillItem
        v-for="(value, property, index) in weatherDetails"
        :key="index"
        :property="property"
        :value="value"
      />
    </template>
  </section>
</template>

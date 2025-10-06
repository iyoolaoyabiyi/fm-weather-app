<script setup lang="ts">
import SkeletonComponent from '@/components/atomic/skeleton-component.vue'
import WeatherInfo from '../composite/weather-info.vue'
import { computed } from 'vue'
const app = {
  status: {
    loading: false,
    populated: true,
  },
}
const isPopulated = computed(() => !app.status.loading && app.status.populated)
</script>

<template>
  <section class="weather-info-container flex flex-col" aria-label="Current weather placeholder">
    <SkeletonComponent v-if="app.status.loading" variant="container" />
    <WeatherInfo v-else-if="isPopulated" />
  </section>
</template>

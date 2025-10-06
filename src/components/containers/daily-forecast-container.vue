<script setup lang="ts">
import SkeletonComponent from '@/components/atomic/skeleton-component.vue'
import { computed, reactive } from 'vue'
import DailyForecastItem from '../atomic/daily-forecast-item.vue'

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
    class="daily-forecast-container flex flex-col gap-250"
    aria-labelledby="daily-forecast-title"
  >
    <header class="panel__header">
      <h2 id="daily-forecast-title" class="text-preset-5">Daily Forecast</h2>
    </header>
    <div class="grid grid-cols-3 md:grid-cols-7 gap-200 justify-between" role="list">
      <template v-if="app.status.loading">
        <SkeletonComponent variant="card" v-for="id in 7" :key="id" />
      </template>
      <template v-else-if="isPopulated">
        <DailyForecastItem v-for="id in 7" :key="id" />
      </template>
    </div>
  </section>
</template>

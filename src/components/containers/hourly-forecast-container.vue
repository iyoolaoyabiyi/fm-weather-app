<script setup lang="ts">
import ButtonComponent from '@/components/atomic/button-component.vue'
import SkeletonComponent from '@/components/atomic/skeleton-component.vue'
import { computed, reactive } from 'vue'
import HourlyForecastItem from '../atomic/hourly-forecast-item.vue'

const app = reactive({
  status: {
    loading: false,
    populated: true,
  },
})
const isPopulated = computed(() => !app.status.loading && app.status.populated)
</script>

<template>
  <aside
    class="hourly-forecast-container relative flex flex-col gap-200 bg-neutral-800 px-300 pb-300 rounded-20 justify-start overflow-y-scroll max-h-[95dvh]"
    aria-labelledby="hourly-forecast-title"
  >
    <header class="flex justify-between items-center sticky top-0 bg-neutral-800 pt-300 z-2">
      <h3 id="hourly-forecast-title" class="text-preset-5">Hourly forecast</h3>
      <div>
        <ButtonComponent variant="default" default-variant="v2" left-icon="caret">
          Monday
        </ButtonComponent>
      </div>
    </header>
    <template v-if="app.status.loading">
      <SkeletonComponent variant="list" v-for="id in 24" :key="id" />
    </template>
    <template v-else-if="isPopulated">
      <HourlyForecastItem v-for="id in 24" :key="id" />
    </template>
  </aside>
</template>

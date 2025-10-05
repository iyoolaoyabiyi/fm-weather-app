<script setup lang="ts">
import ButtonComponent from '../atomic/button-component.vue'
import SkeletonComponent from '../atomic/skeleton-component.vue'
</script>

<template>
  <div class="content--container">
    <div class="left--container">
      <!-- Weather Info Container -->
      <div class="flex flex-col gap-250 lg:gap-400">
        <!-- Weather Info -->
        <SkeletonComponent variant="container" />
        <!-- Weather Details Container -->
        <section
          class="grid grid-cols-2 md:grid-cols-4 gap-300 justify-between items-stretch"
          aria-label="Key metrics placeholders"
        >
          <SkeletonComponent variant="card" v-for="id in 4" :key="id" />
        </section>
      </div>
      <!-- Daily Forecast Container -->
      <section class="flex flex-col gap-250" aria-labelledby="daily-forecast-title">
        <header class="panel__header">
          <h2 id="daily-forecast-title" class="text-preset-5">Daily Forecast</h2>
        </header>
        <div class="grid grid-cols-3 md:grid-cols-7 gap-200 justify-between" role="list">
          <SkeletonComponent variant="card" v-for="id in 7" :key="id" />
        </div>
      </section>
    </div>
    <!-- Hourly Forecast Container -->
    <aside
      :class="`relative flex flex-col gap-200 bg-neutral-800 px-300 pb-300 rounded-20 justify-start overflow-y-scroll max-h-[625px]`"
      aria-labelledby="hourly-forecast-title"
    >
      <header class="flex justify-between items-center sticky top-0 bg-neutral-800 pt-300 z-2">
        <h3 id="hourly-forecast-title" class="text-preset-5">Hourly forecast</h3>
        <ButtonComponent variant="default" default-variant="v2" left-icon="caret">
          Monday
        </ButtonComponent>
      </header>
      <SkeletonComponent variant="list" v-for="id in 24" :key="id" />
    </aside>
  </div>
</template>

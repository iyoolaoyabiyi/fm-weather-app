<script setup lang="ts">
import DailyForecastContainer from './daily-forecast-container.vue'
import HourlyForecastContainer from './hourly-forecast-container.vue'
import WeatherDetailsContainer from './weather-details-container.vue'
import WeatherInfoContainer from './weather-info-container.vue'
</script>

<template>
  <div class="content--container">
    <div class="left--container">
      <WeatherInfoContainer />
      <WeatherDetailsContainer />
      <DailyForecastContainer />
    </div>
    <HourlyForecastContainer />
  </div>
</template>

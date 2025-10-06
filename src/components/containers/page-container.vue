<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import SkipToContent from '@/components/a11y/skip-to-content.vue'
import HeaderContaner from '@/components/containers/header-container.vue'
import MainContent from './main-content.vue'
import ApiError from '../atomic/api-error.vue'
import useAppStore from '@/stores/app'
import useWeatherStore from '@/stores/weather'

const appStore = useAppStore()
const weatherStore = useWeatherStore()
const { status, lastError } = storeToRefs(appStore)

const handleRetry = () => {
  void weatherStore.bootstrap()
}

onMounted(() => {
  void weatherStore.bootstrap()
})
</script>

<template>
  <div class="app-page">
    <SkipToContent />
    <HeaderContaner />
    <template v-if="status !== 'error'">
      <h1 class="text-preset-2 text-center">How's the sky looking today?</h1>
      <MainContent />
    </template>
    <ApiError v-else :message="lastError" @retry="handleRetry" />
  </div>
</template>

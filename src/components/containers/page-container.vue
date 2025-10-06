<script setup lang="ts">
import SkipToContent from '@/components/a11y/skip-to-content.vue'
import HeaderContaner from '@/components/containers/header-container.vue'
import MainContent from './main-content.vue'
import { reactive } from 'vue'
import ApiError from '../atomic/api-error.vue'
const app = reactive({
  status: {
    error: false,
  },
})
</script>

<template>
  <div class="app-page">
    <SkipToContent />
    <HeaderContaner />
    <template v-if="!app.status.error">
      <h1 class="text-preset-2 text-center">How's the sky looking today?</h1>
      <MainContent />
    </template>
    <ApiError v-else />
  </div>
</template>

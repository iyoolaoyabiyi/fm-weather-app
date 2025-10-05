<script setup lang="ts">
import SkipToContent from '@/components/a11y/skip-to-content.vue'
import HeaderContaner from '@/components/containers/header-container.vue'
import MainContent from './main-content.vue'
</script>

<template>
  <div class="app-page">
    <SkipToContent />
    <HeaderContaner />
    <h1 class="hero__title text-preset-2 text-center">How's the sky looking today?</h1>
    <MainContent />
  </div>
</template>

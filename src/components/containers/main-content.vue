<script setup lang="ts">
import { ref } from 'vue'
import ContentContainer from './content-container.vue'
import SearchContainer from './search-container.vue'

const searchError = ref('')

const handleSearchError = (message: string) => {
  searchError.value = message
}

const clearSearchError = () => {
  searchError.value = ''
}
</script>

<template>
  <main id="main-content" class="main-content" tabindex="-1">
    <SearchContainer @search-error="handleSearchError" @clear-error="clearSearchError" />
    <p v-if="searchError" class="text-center text-preset-6 text-error-200">{{ searchError }}</p>
    <ContentContainer />
  </main>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import ContentContainer from './content-container.vue'
import SearchContainer from './search-container.vue'

const search = reactive({
  suggestion: {
    error: false,
  },
})
</script>

<template>
  <main id="main-content" class="main-content" tabindex="-1">
    <SearchContainer />
    <ContentContainer v-if="!search.suggestion.error" />
    <p class="text-center text-preset-6" v-else>No search result found!</p>
  </main>
</template>

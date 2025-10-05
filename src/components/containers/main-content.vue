<script setup lang="ts">
import ContentContainer from './content-container.vue'
import SearchContainer from './search-container.vue'
</script>

<template>
  <main id="main-content" class="main-content" tabindex="-1">
    <SearchContainer />
    <ContentContainer />
  </main>
</template>

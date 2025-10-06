<script setup lang="ts">
defineProps<{ property: string; value: string }>()
</script>
<template>
  <div
    class="p-250 bg-neutral-800 border border-neutral-600 rounded-12 flex flex-col justify-between gap-300"
  >
    <h3 class="text-preset-6 capitalize">{{ property }}</h3>
    <p class="text-preset-3">{{ value }}</p>
  </div>
</template>

<script setup lang="ts">
import IconComponent from '@/components/atomic/icon-component.vue'
</script>
<template>
  <div
    class="px-125 py-200 bg-neutral-800 border border-neutral-600 flex flex-col gap-200 rounded-12"
  >
    <p class="text-center">Day</p>
    <IconComponent variant="weather" type="overcast" size="md" alt="Overcast icon" class="m-auto" />
    <div class="flex justify-between items-center">
      <p>20°</p>
      <p>14°</p>
    </div>
  </div>
</template>

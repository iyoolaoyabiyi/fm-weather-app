<script setup lang="ts">
import IconComponent from '@/components/atomic/icon-component.vue'
</script>
<template>
  <div
    class="flex justify-between items-center pl-150 pr-200 py-125 bg-neutral-700 rounded-8 text-preset-5 border border-neutral-600 gap-100"
  >
    <div class="flex items-center gap-100">
      <IconComponent variant="weather" type="overcast" size="sm" alt="Overcast icon" />
      <p>3 PM</p>
    </div>
    <p>68°</p>
  </div>
</template>

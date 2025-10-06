<script setup lang="ts">
import IconComponent from '@/components/atomic/icon-component.vue'
import ButtonComponent from './button-component.vue'
</script>

<template>
  <section class="py-500 flex flex-col items-center gap-300">
    <IconComponent variant="display" type="error" size="lg" alt="Error icon" />
    <h2 class="text-preset-2">Something went wrong</h2>
    <p class="text-preset-5-medium">
      We couldn't connect to the server (API error). Please try again in a few moments.
    </p>
    <ButtonComponent variant="default">
      <template #icon-left>
        <IconComponent variant="display" type="retry" alt="Retry icon" />
      </template>
      Retry
    </ButtonComponent>
  </section>
</template>

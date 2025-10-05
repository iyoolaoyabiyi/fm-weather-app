<script setup lang="ts">
withDefaults(
  defineProps<{
    targetId?: string
    label?: string
  }>(),
  {
    targetId: 'main-content',
    label: 'Skip to main content',
  },
)
</script>

<template>
  <a class="skip-link" :href="`#${targetId}`">
    <slot>{{ label }}</slot>
  </a>
</template>

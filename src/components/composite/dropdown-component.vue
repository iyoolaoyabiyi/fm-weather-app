<script setup lang="ts">
interface Props {
  variant: 'days' | 'search'
}
defineProps<Props>()
</script>
<template>
  <div
    :class="`w-full p-100 flex flex-col gap-[4px] border-1 border-dropdown-${variant}-border rounded-12 bg-dropdown`"
  >
    <slot>Buttons</slot>
  </div>
</template>

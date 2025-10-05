<script setup lang="ts">
interface Props {
  variant?: 'container' | 'card' | 'list'
}
defineProps<Props>()
</script>

<template>
  <div
    v-if="variant === 'container'"
    :class="`skeleton--${variant}`"
    aria-label="Current weather is loading"
  >
    <div class="loader">
      <span class="loader__dot" aria-hidden="true"></span>
      <span class="loader__dot" aria-hidden="true"></span>
      <span class="loader__dot" aria-hidden="true"></span>
    </div>
    <p class="loader__label text-preset-8">Loading…</p>
  </div>

  <div
    v-if="variant === 'card'"
    :class="`skeleton--${variant} animate-pulse`"
    role="listitem"
    aria-hidden="true"
  ></div>

  <div
    v-if="variant === 'list'"
    :class="`skeleton--${variant} animate-pulse`"
    role="listitem"
    aria-hidden="true"
  ></div>
</template>

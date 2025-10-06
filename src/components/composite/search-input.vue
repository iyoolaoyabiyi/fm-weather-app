<script setup lang="ts">
import { ref } from 'vue'
import IconComponent from '@/components/atomic/icon-component.vue'

const searchInput = ref('')
const inputEl = ref<null | HTMLInputElement>(null)
function focusOnInput() {
  if (!inputEl.value?.focus()) inputEl.value?.focus()
}
</script>
<template>
  <div class="search--input">
    <div class="search__input" @click="focusOnInput">
      <IconComponent variant="display" type="search" size="md" decorative />
      <input
        type="text"
        id="searchInput"
        v-model="searchInput"
        ref="inputEl"
        placeholder="Search for a place"
        class="focus:outline-none placeholder:text-text-input"
      />
    </div>
    <!-- Dropdown -->
    <div class="static md:absolute -bottom-10" v-if="searchInput">{{ searchInput }}</div>
  </div>
</template>

<!-- Todo -->
<!-- Set max input character and aria roles -->

<script setup lang="ts">
import { ref } from 'vue'
import searchIcon from '@/assets/images/icon-search.svg'

const searchInput = ref('')
const inputEl = ref<null | HTMLInputElement>(null)
function focusOnInput() {
  if (!inputEl.value?.focus()) inputEl.value?.focus()
}
</script>
<template>
  <div class="search--input">
    <div class="search__input" @click="focusOnInput">
      <img :src="searchIcon" alt="Search Icon" class="w-250 h-250" />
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

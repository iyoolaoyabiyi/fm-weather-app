<script setup lang="ts">
import appLogo from '@/assets/images/logo.svg'
import UnitsDropdown from '../composite/units-dropdown.vue'
</script>

<template>
  <header class="app-header">
    <div>
      <img :src="appLogo" alt="App Logo" />
    </div>
    <UnitsDropdown />
  </header>
</template>

<script setup lang="ts">
import appLogo from '@/assets/images/logo.svg'
import UnitsDropdown from '../composite/units-dropdown.vue'
</script>

<template>
  <header class="app-header">
    <div>
      <img :src="appLogo" alt="App Logo" width="197" height="40" decoding="async" loading="eager" />
    </div>
    <UnitsDropdown />
  </header>
</template>

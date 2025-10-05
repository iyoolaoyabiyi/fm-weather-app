<script setup lang="ts">
import appLogo from '@/assets/images/logo.svg'
import unitIcon from '@/assets/images/icon-units.svg'
import ButtonComponent from '@/components/atomic/button-component.vue'
</script>

<template>
  <header class="app-header">
    <div>
      <img :src="appLogo" alt="App Logo" />
    </div>
    <ButtonComponent leftIcon="caret">
      <template #icon-left>
        <img :src="unitIcon" alt="" />
      </template>
      Units
    </ButtonComponent>
  </header>
</template>

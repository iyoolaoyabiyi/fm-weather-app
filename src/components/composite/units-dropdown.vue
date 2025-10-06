<script setup lang="ts">
import { ref } from 'vue'
import ButtonComponent from '../atomic/button-component.vue'
import DividerComponent from '../atomic/divider-component.vue'
import UnitDropdownCard from './unit-dropdown-card.vue'
const isOpen = ref(true)
</script>

<template>
  <div class="relative flex flex-col items-end">
    <ButtonComponent leftIcon="caret">
      <template #icon-left>
        <IconComponent variant="display" type="units" alt="Unit icon" />
      </template>
      Units
    </ButtonComponent>
    <div
      v-if="isOpen"
      class="absolute w-[200px] z-3 top-18 py-050 px-100 flex flex-col gap-[4px] bg-neutral-800 border border-neutral-600 rounded-12"
    >
      <ButtonComponent variant="dropdown">Metric</ButtonComponent>
      <UnitDropdownCard unit="temperature" />
      <DividerComponent />
      <UnitDropdownCard unit="wind" />
      <DividerComponent />
      <UnitDropdownCard unit="temperature" />
    </div>
  </div>
</template>

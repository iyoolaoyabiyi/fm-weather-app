<script setup lang="ts">
import ButtonComponent from '../atomic/button-component.vue'

defineProps<{ unit: 'temperature' | 'wind' | 'precipitation' }>()
</script>
<template>
  <div class="flex flex-col gap-100">
    <h3 class="capitalize text-preset-8 text-neutral-300">
      {{ `${unit} ${unit === 'wind' ? 'speed' : ''}` }}
    </h3>
    <div v-if="unit === 'temperature'">
      <ButtonComponent variant="dropdown" dropdown-variant="trigger" left-icon="check">
        Celsius (°C)
      </ButtonComponent>
      <ButtonComponent variant="dropdown" dropdown-variant="trigger" left-icon="check">
        Fahrenheit (°F)
      </ButtonComponent>
    </div>
    <div v-else-if="unit === 'wind'">
      <ButtonComponent variant="dropdown" dropdown-variant="trigger" left-icon="check"
        >km/h</ButtonComponent
      >
      <ButtonComponent variant="dropdown" dropdown-variant="trigger" left-icon="check"
        >mph</ButtonComponent
      >
    </div>
    <div v-else-if="unit === 'precipitation'">
      <ButtonComponent variant="dropdown" dropdown-variant="trigger" left-icon="check"
        >Millimeters (mm)</ButtonComponent
      >
      <ButtonComponent variant="dropdown" dropdown-variant="trigger" left-icon="check"
        >Inches (in)</ButtonComponent
      >
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ButtonComponent from '../atomic/button-component.vue'

type UnitSection = 'temperature' | 'wind' | 'precipitation'

export interface UnitOption {
  label: string
  value: string
}

const props = defineProps<{
  unit: UnitSection
  options: UnitOption[]
  selected: string
}>()

const emit = defineEmits<{
  (e: 'select', value: string): void
}>()

const titles: Record<UnitSection, string> = {
  temperature: 'Temperature',
  wind: 'Wind speed',
  precipitation: 'Precipitation',
}

const sectionTitle = computed(() => titles[props.unit])

const handleSelect = (value: string) => {
  emit('select', value)
}
</script>
<template>
  <div class="flex flex-col gap-100">
    <h3 class="capitalize text-preset-8 text-neutral-300">
      {{ sectionTitle }}
    </h3>
    <div class="flex flex-col gap-[4px]">
      <ButtonComponent
        v-for="option in options"
        :key="option.value"
        variant="dropdown"
        dropdown-variant="item"
        :selected="selected === option.value"
        :left-icon="selected === option.value ? 'check' : undefined"
        @click="handleSelect(option.value)"
      >
        {{ option.label }}
      </ButtonComponent>
    </div>
  </div>
</template>

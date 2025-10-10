<script setup lang="ts">
import IconComponent from '@/components/atomic/icon-component.vue'
import type { WeatherIconName } from '@/lib/weather-icons'

const props = withDefaults(
  defineProps<{
    label: string
    hi: string
    low: string
    icon: WeatherIconName
    selected?: boolean
  }>(),
  {
    selected: false,
  },
)

const emit = defineEmits<{
  select: []
}>()

const handleSelect = () => {
  emit('select')
}
</script>
<template>
  <li class="list-none">
    <button
      type="button"
      class="btn px-125 py-200 bg-neutral-800 border flex flex-col gap-200 rounded-12 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 w-full"
      :class="props.selected ? 'border-primary-400 text-primary-050' : 'border-neutral-600'"
      :aria-pressed="props.selected"
      @click="handleSelect"
    >
      <p class="text-center text-preset-7">{{ props.label }}</p>
      <IconComponent variant="weather" :type="props.icon" size="md" class="m-auto" />
      <div class="flex justify-between items-center text-preset-8">
        <p>{{ props.hi }}</p>
        <p>{{ props.low }}</p>
      </div>
    </button>
  </li>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import ButtonComponent from '../atomic/button-component.vue'
import DividerComponent from '../atomic/divider-component.vue'
import UnitDropdownCard from './unit-dropdown-card.vue'
import IconComponent from '@/components/atomic/icon-component.vue'
import useAppStore, { type PrecipUnit, type TempUnit, type WindUnit } from '@/stores/app'

type UnitSection = 'temperature' | 'wind' | 'precipitation'
type SystemOption = 'metric' | 'imperial'

const isOpen = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)
const appStore = useAppStore()
const { unit, systemUnit } = storeToRefs(appStore)

const systemPresets: Record<SystemOption, { temp: TempUnit; wind: WindUnit; precip: PrecipUnit }> =
  {
    metric: { temp: 'C', wind: 'km/h', precip: 'mm' },
    imperial: { temp: 'F', wind: 'mph', precip: 'in' },
  }

const systemLabels: Record<SystemOption | 'custom', string> = {
  metric: 'Metric',
  imperial: 'Imperial',
  custom: 'Custom',
}

const currentSystemLabel = computed(() => systemLabels[systemUnit.value])

const nextSystem = computed<SystemOption>(() =>
  systemUnit.value === 'metric' ? 'imperial' : 'metric',
)

const toggleButtonLabel = computed(() => `Switch to ${systemLabels[nextSystem.value]}`)

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}

const closeDropdown = () => {
  isOpen.value = false
}

const handleClickOutside = (event: PointerEvent) => {
  if (!isOpen.value) return
  const target = event.target
  if (!(target instanceof Node)) return
  if (dropdownRef.value && !dropdownRef.value.contains(target)) {
    closeDropdown()
  }
}

const handleEscapeKey = (event: KeyboardEvent) => {
  if (event.key !== 'Escape' || !isOpen.value) return
  event.preventDefault()
  closeDropdown()
}

onMounted(() => {
  document.addEventListener('pointerdown', handleClickOutside)
  document.addEventListener('keydown', handleEscapeKey)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', handleClickOutside)
  document.removeEventListener('keydown', handleEscapeKey)
})

const selectSystem = (system: SystemOption) => {
  const preset = systemPresets[system]
  appStore.setUnits('temp', preset.temp)
  appStore.setUnits('wind', preset.wind)
  appStore.setUnits('precip', preset.precip)
}

const temperatureOptions = [
  { label: 'Celsius (°C)', value: 'C' },
  { label: 'Fahrenheit (°F)', value: 'F' },
]

const windOptions = [
  { label: 'km/h', value: 'km/h' },
  { label: 'mph', value: 'mph' },
]

const precipitationOptions = [
  { label: 'Millimeters (mm)', value: 'mm' },
  { label: 'Inches (in)', value: 'in' },
]

const handleUnitSelection = (section: UnitSection, value: string) => {
  if (section === 'temperature') {
    appStore.setUnits('temp', value as TempUnit)
  } else if (section === 'wind') {
    appStore.setUnits('wind', value as WindUnit)
  } else {
    appStore.setUnits('precip', value as PrecipUnit)
  }
}
</script>

<template>
  <div ref="dropdownRef" class="relative flex flex-col items-end">
    <ButtonComponent leftIcon="caret" :expanded="isOpen" @click="toggleDropdown">
      <template #icon-left>
        <IconComponent variant="display" type="units" alt="Unit icon" />
      </template>
      Units ({{ currentSystemLabel }})
    </ButtonComponent>
    <div
      v-if="isOpen"
      class="absolute w-[200px] z-3 top-18 py-050 px-100 flex flex-col gap-[4px] bg-neutral-800 border border-neutral-600 rounded-12"
    >
      <ButtonComponent variant="dropdown" dropdown-variant="item" @click="selectSystem(nextSystem)">
        {{ toggleButtonLabel }}
      </ButtonComponent>
      <UnitDropdownCard
        unit="temperature"
        :options="temperatureOptions"
        :selected="unit.temp"
        @select="handleUnitSelection('temperature', $event)"
      />
      <DividerComponent />
      <UnitDropdownCard
        unit="wind"
        :options="windOptions"
        :selected="unit.wind"
        @select="handleUnitSelection('wind', $event)"
      />
      <DividerComponent />
      <UnitDropdownCard
        unit="precipitation"
        :options="precipitationOptions"
        :selected="unit.precip"
        @select="handleUnitSelection('precipitation', $event)"
      />
    </div>
  </div>
</template>

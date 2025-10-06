<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type ComponentPublicInstance,
} from 'vue'
import { storeToRefs } from 'pinia'
import dayjs from '@/lib/dayjs'
import ButtonComponent from '../atomic/button-component.vue'
import DropdownComponent from './dropdown-component.vue'
import useWeatherStore from '@/stores/weather'
import useHourlyStore from '@/stores/hourly'

interface DayOption {
  value: string
  label: string
  description: string
}

const triggerId = 'hourly-forecast-trigger'
const listboxId = 'hourly-forecast-listbox'
const optionIdPrefix = `${listboxId}-option`

const dropdownRef = ref<HTMLElement | null>(null)
const triggerRef = ref<ComponentPublicInstance | null>(null)
const optionRefs = ref<HTMLElement[]>([])
const isOpen = ref(false)
const focusedIndex = ref(-1)

const weatherStore = useWeatherStore()
const hourlyStore = useHourlyStore()
const { daily } = storeToRefs(weatherStore)
const { selectedDay } = storeToRefs(hourlyStore)

const dayOptions = computed<DayOption[]>(() => {
  const source = daily.value

  if (!source.length) {
    const today = dayjs()
    return Array.from({ length: 7 }, (_value, index) => {
      const date = today.add(index, 'day')
      const label = index === 0 ? 'Today' : index === 1 ? 'Tomorrow' : date.format('dddd')

      return {
        value: date.format('YYYY-MM-DD'),
        label,
        description: date.format('MMM D'),
      }
    })
  }

  return source.map((day) => {
    const date = dayjs(day.date)
    if (!date.isValid()) {
      return {
        value: day.date,
        label: day.date,
        description: day.date,
      }
    }

    let label = date.format('dddd')
    if (date.isSame(dayjs(), 'day')) label = 'Today'
    else if (date.isSame(dayjs().add(1, 'day'), 'day')) label = 'Tomorrow'

    return {
      value: day.date,
      label,
      description: date.format('MMM D'),
    }
  })
})

const selectedDayIndex = computed(() =>
  dayOptions.value.findIndex((option) => option.value === selectedDay.value),
)

const selectedOption = computed(() =>
  selectedDayIndex.value >= 0 ? dayOptions.value[selectedDayIndex.value] : undefined,
)

const selectedLabel = computed(
  () => selectedOption.value?.label ?? dayOptions.value[0]?.label ?? 'Select day',
)

const activeOptionId = computed(() => {
  const targetIndex = focusedIndex.value >= 0 ? focusedIndex.value : selectedDayIndex.value
  return targetIndex >= 0 ? `${optionIdPrefix}-${targetIndex}` : undefined
})

type RefTarget = Element | ComponentPublicInstance | null

const isFocusableElement = (el: Element): el is HTMLElement => 'focus' in el

const isComponentInstance = (target: RefTarget): target is ComponentPublicInstance =>
  !!target && typeof target === 'object' && '$el' in target

const resolveElement = (target: RefTarget): HTMLElement | null => {
  if (!target) return null
  if (target instanceof HTMLElement) return target
  if (target instanceof Element) return isFocusableElement(target) ? target : null
  if (isComponentInstance(target)) {
    const el = target.$el
    return el instanceof HTMLElement ? el : null
  }
  return null
}

const focusTrigger = () => {
  const triggerEl = resolveElement(triggerRef.value)
  triggerEl?.focus()
}

const focusOption = (index: number) => {
  if (index < 0 || index >= optionRefs.value.length) return
  const option = optionRefs.value[index]
  option?.focus()
  focusedIndex.value = index
}

const focusNextOption = (current: number) => {
  const total = optionRefs.value.length
  if (!total) return
  const nextIndex = (current + 1) % total
  focusOption(nextIndex)
}

const focusPreviousOption = (current: number) => {
  const total = optionRefs.value.length
  if (!total) return
  const prevIndex = (current - 1 + total) % total
  focusOption(prevIndex)
}

const openDropdown = async (focusIndex?: number) => {
  isOpen.value = true
  await nextTick()
  const total = dayOptions.value.length
  if (!total) return
  const fallbackIndex = selectedDayIndex.value >= 0 ? selectedDayIndex.value : 0
  const targetIndex = focusIndex !== undefined ? focusIndex : fallbackIndex
  const clampedIndex = Math.min(Math.max(targetIndex, 0), total - 1)
  focusOption(clampedIndex)
}

const closeDropdown = () => {
  if (!isOpen.value) return
  isOpen.value = false
  focusedIndex.value = -1
  optionRefs.value = []
}

const toggleDropdown = () => {
  if (isOpen.value) {
    closeDropdown()
    return
  }
  void openDropdown()
}

const handleOptionSelect = (value: string) => {
  if (selectedDay.value !== value) hourlyStore.selectDay(value)
  closeDropdown()
  focusTrigger()
}

const handleTriggerKeydown = async (event: KeyboardEvent) => {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    const initial = selectedDayIndex.value >= 0 ? selectedDayIndex.value : 0
    await openDropdown(initial)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    const initial =
      selectedDayIndex.value >= 0 ? selectedDayIndex.value : dayOptions.value.length - 1
    await openDropdown(initial)
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    toggleDropdown()
  }
}

const handleOptionKeydown = (event: KeyboardEvent, index: number) => {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    focusNextOption(index)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    focusPreviousOption(index)
  } else if (event.key === 'Home') {
    event.preventDefault()
    focusOption(0)
  } else if (event.key === 'End') {
    event.preventDefault()
    focusOption(optionRefs.value.length - 1)
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    const option = dayOptions.value[index]
    if (option) handleOptionSelect(option.value)
  } else if (event.key === 'Escape') {
    event.preventDefault()
    closeDropdown()
    focusTrigger()
  }
}

const handlePointerDown = (event: PointerEvent) => {
  if (!isOpen.value) return
  const target = event.target
  if (!(target instanceof Node)) return

  const dropdownEl = dropdownRef.value
  const triggerEl = resolveElement(triggerRef.value)
  if (dropdownEl?.contains(target) || triggerEl?.contains(target)) return

  closeDropdown()
}

const handleDocumentKeydown = (event: KeyboardEvent) => {
  if (event.key !== 'Escape' || !isOpen.value) return
  event.preventDefault()
  closeDropdown()
  focusTrigger()
}

const setOptionRef = (instance: RefTarget, index: number) => {
  if (!instance) {
    optionRefs.value.splice(index, 1)
    return
  }
  const el = resolveElement(instance)
  if (!el) return
  optionRefs.value[index] = el
}

type TemplateRefCallback = (
  instance: Element | ComponentPublicInstance | null,
  refs?: Record<string, unknown>,
) => void

const getOptionRefSetter =
  (index: number): TemplateRefCallback =>
  (instance) => {
    setOptionRef(instance as RefTarget, index)
  }

watch(
  dayOptions,
  (options) => {
    if (!options.length) {
      hourlyStore.clearSelection()
      closeDropdown()
      return
    }

    if (!selectedDay.value || !options.some((option) => option.value === selectedDay.value)) {
      const firstOption = options[0]
      if (firstOption) hourlyStore.selectDay(firstOption.value)
    }
  },
  { immediate: true },
)

onMounted(() => {
  document.addEventListener('pointerdown', handlePointerDown)
  document.addEventListener('keydown', handleDocumentKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', handlePointerDown)
  document.removeEventListener('keydown', handleDocumentKeydown)
})
</script>

<template>
  <div ref="dropdownRef" class="relative flex flex-col items-end">
    <ButtonComponent
      ref="triggerRef"
      :id="triggerId"
      variant="default"
      default-variant="v2"
      left-icon="caret"
      :expanded="isOpen"
      aria-haspopup="listbox"
      :aria-controls="isOpen && dayOptions.length ? listboxId : undefined"
      @click="toggleDropdown"
      @keydown="handleTriggerKeydown"
    >
      {{ selectedLabel }}
    </ButtonComponent>

    <div v-if="isOpen" class="absolute z-3 top-12 w-[220px] py-050 px-100">
      <DropdownComponent
        v-if="dayOptions.length"
        :id="listboxId"
        variant="days"
        role="listbox"
        :aria-labelledby="triggerId"
        :aria-activedescendant="activeOptionId"
      >
        <ButtonComponent
          v-for="(option, index) in dayOptions"
          :key="option.value"
          :ref="getOptionRefSetter(index)"
          variant="dropdown"
          dropdown-variant="item"
          :selected="selectedDay === option.value"
          :left-icon="selectedDay === option.value ? 'check' : undefined"
          role="option"
          :id="`${optionIdPrefix}-${index}`"
          :aria-selected="selectedDay === option.value"
          @click="handleOptionSelect(option.value)"
          @keydown="handleOptionKeydown($event, index)"
        >
          <span class="flex w-full justify-between items-center">
            <span>{{ option.label }}</span>
            <span class="text-preset-9 text-neutral-300">{{ option.description }}</span>
          </span>
        </ButtonComponent>
      </DropdownComponent>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import IconComponent from '@/components/atomic/icon-component.vue'

type ButtonVariant = 'primary' | 'default' | 'dropdown'
type DefaultVariant = 'v1' | 'v2' //padding difference
type DropdownVariant = 'trigger' | 'item'
type ButtonType = 'button' | 'submit' | 'reset'
type LeftIcon = 'caret' | 'check'

interface Props {
  variant?: ButtonVariant
  defaultVariant?: DefaultVariant
  dropdownVariant?: DropdownVariant
  type?: ButtonType
  disabled?: boolean
  loading?: boolean
  active?: boolean
  selected?: boolean
  pressed?: boolean
  expanded?: boolean
  leftIcon?: LeftIcon
  clickActn?: () => void
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  defaultVariant: 'v1',
  type: 'button',
})

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

const slots = useSlots()

const isDisabled = computed(() => props.disabled || props.loading)

const hasLeftIcon = computed(() => Boolean(slots['icon-left']))
const hasRightIcon = computed(() => Boolean(slots['icon-right']))
const hasLabel = computed(() => Boolean(slots.default))

const shouldShowLeftIcon = computed(() => !!props.leftIcon)

const classes = computed(() => {
  const classList: string[] = ['btn', `btn--${props.variant}`]

  if (props.variant === 'default') {
    classList.push(`btn--default-${props.defaultVariant}`)
  }

  if (props.variant === 'dropdown') {
    classList.push(`btn--dropdown-${props.dropdownVariant}`)
  }

  if (props.loading) {
    classList.push('is-loading')
  }

  if (props.active) {
    classList.push('is-active')
  }

  if (props.selected) {
    classList.push('is-selected')
  }

  return classList
})

const ariaPressed = computed(() => {
  if (props.pressed === undefined) return undefined
  return props.pressed ? 'true' : 'false'
})

const ariaExpanded = computed(() => {
  if (props.expanded === undefined) return undefined
  return props.expanded ? 'true' : 'false'
})

const ariaDisabled = computed(() => (isDisabled.value ? 'true' : undefined))

const handleClick = (e: MouseEvent) => {
  if (isDisabled.value) {
    e.preventDefault()
    e.stopImmediatePropagation()
    return
  }

  props.clickActn?.()
  emit('click', e)
}
</script>

<template>
  <button
    :type="props.type"
    :class="classes"
    :disabled="isDisabled"
    :aria-disabled="ariaDisabled"
    :aria-pressed="ariaPressed"
    :aria-expanded="ariaExpanded"
    :data-variant="props.variant"
    :data-secondary-variant="props.variant === 'default' ? props.defaultVariant : undefined"
    :data-dropdown-variant="props.variant === 'dropdown' ? props.dropdownVariant : undefined"
    :data-active="props.active ? 'true' : undefined"
    :data-selected="props.selected ? 'true' : undefined"
    :data-loading="props.loading ? 'true' : undefined"
    :aria-busy="props.loading ? 'true' : undefined"
    @click="handleClick"
  >
    <slot v-if="hasLeftIcon" name="icon-left"></slot>
    <slot v-if="hasLabel">Button</slot>
    <slot v-if="hasRightIcon" name="icon-right"></slot>
    <span v-if="shouldShowLeftIcon">
      <slot v-if="leftIcon === 'caret'" name="caret">
        <IconComponent variant="display" type="dropdown" size="sm" decorative />
      </slot>
      <slot v-else-if="leftIcon === 'check'" name="check">
        <IconComponent variant="display" type="checkmark" size="sm" decorative />
      </slot>
    </span>
  </button>
</template>

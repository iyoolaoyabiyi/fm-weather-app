<script setup lang="ts">
import IconComponent from '@/components/atomic/icon-component.vue'
import ButtonComponent from './button-component.vue'

const props = withDefaults(
  defineProps<{
    message?: string
    retryLabel?: string
  }>(),
  {
    message: "We couldn't connect to the server. Please try again in a few moments.",
    retryLabel: 'Retry',
  },
)

const emit = defineEmits<{
  retry: []
}>()

const handleRetry = () => {
  emit('retry')
}
</script>

<template>
  <section class="py-500 flex flex-col items-center gap-300 text-center">
    <IconComponent variant="display" type="error" size="lg" alt="Error icon" />
    <h2 class="text-preset-2">Something went wrong</h2>
    <p class="text-preset-5-medium">{{ props.message }}</p>
    <ButtonComponent variant="default" @click="handleRetry">
      <template #icon-left>
        <IconComponent variant="display" type="retry" alt="Retry icon" />
      </template>
      {{ props.retryLabel }}
    </ButtonComponent>
  </section>
</template>

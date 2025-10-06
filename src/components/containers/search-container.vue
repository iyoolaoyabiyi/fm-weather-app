<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import ButtonComponent from '../atomic/button-component.vue'
import SearchInput from '../composite/search-input.vue'
import useWeatherStore from '@/stores/weather'
import useAppStore from '@/stores/app'
import type { Location } from '@/services/location.service'

const emit = defineEmits<{
  (e: 'search-error', message: string): void
  (e: 'clear-error'): void
}>()

const weatherStore = useWeatherStore()
const appStore = useAppStore()
const { status } = storeToRefs(appStore)

const searchInputRef = ref<InstanceType<typeof SearchInput> | null>(null)
const isSubmitting = ref(false)

const loadLocation = async (location: Location) => {
  emit('clear-error')
  if (isSubmitting.value) return
  isSubmitting.value = true
  try {
    await weatherStore.loadAll(location)
  } catch {
    // weather store updates the app status and error messaging
  } finally {
    isSubmitting.value = false
  }
}

const handleSelect = (location: Location) => {
  void loadLocation(location)
}

const handleEnter = ({ highlighted, query }: { highlighted: Location | null; query: string }) => {
  if (highlighted) {
    void loadLocation(highlighted)
    return
  }

  const trimmed = query.trim()
  if (trimmed.length < 2) {
    emit('search-error', 'Enter at least two characters to search.')
    return
  }

  const input = searchInputRef.value
  const suggestions = input?.getSuggestions() ?? []

  if (suggestions.length) {
    const [firstSuggestion] = suggestions
    if (firstSuggestion) void loadLocation(firstSuggestion)
    return
  }

  if (input?.isSearching()) return

  emit('search-error', `No locations found for "${trimmed}".`)
}

const handleSubmit = (event: SubmitEvent) => {
  event.preventDefault()
  searchInputRef.value?.submitCurrentSelection()
}

const handleInputChange = () => {
  emit('clear-error')
}

const handleUseCurrentLocation = async () => {
  emit('clear-error')
  if (isSubmitting.value) return
  isSubmitting.value = true
  try {
    await weatherStore.loadCurrentLocation()
  } catch {
    // weather store already reports failure state
  } finally {
    isSubmitting.value = false
  }
}

const isButtonDisabled = computed(() => status.value === 'loading' || isSubmitting.value)
</script>

<template>
  <form class="search--container" @submit="handleSubmit">
    <SearchInput
      ref="searchInputRef"
      @select="handleSelect"
      @enter="handleEnter"
      @input-change="handleInputChange"
    />
    <div class="w-full md:w-auto flex flex-col md:flex-row gap-200">
      <ButtonComponent variant="primary" type="submit" :disabled="isButtonDisabled">
        Search
      </ButtonComponent>
      <ButtonComponent
        class="justify-center"
        variant="default"
        default-variant="v2"
        type="button"
        :disabled="isButtonDisabled"
        @click="handleUseCurrentLocation"
      >
        Use current location
      </ButtonComponent>
    </div>
  </form>
</template>

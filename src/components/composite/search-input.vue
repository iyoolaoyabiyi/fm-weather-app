<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import IconComponent from '@/components/atomic/icon-component.vue'
import DropdownComponent from './dropdown-component.vue'
import ButtonComponent from '@/components/atomic/button-component.vue'
import { searchCity, type Location } from '@/services/location.service'

interface Suggestion extends Location {
  id: string
}

const searchInput = ref('')
const inputEl = ref<HTMLInputElement | null>(null)
const dropdownRef = ref<HTMLElement | null>(null)

const isOpen = ref(false)
const isLoading = ref(false)
const suggestions = ref<Suggestion[]>([])
const highlightedIndex = ref(-1)
const errorMessage = ref('')
const lastQuery = ref('')
const skipNextWatch = ref(false)

let debounceHandle: ReturnType<typeof setTimeout> | undefined
let activeRequestId = 0

const meetsMinChars = computed(() => searchInput.value.trim().length >= 2)

const ariaExpanded = computed(() => (isOpen.value ? 'true' : 'false'))
const listboxId = 'search-suggestions-listbox'
const optionIdPrefix = `${listboxId}-option`

const activeOptionId = computed(() =>
  highlightedIndex.value >= 0 ? `${optionIdPrefix}-${highlightedIndex.value}` : undefined,
)

const emit = defineEmits<{
  (e: 'select', payload: Location): void
  (e: 'enter', payload: { highlighted: Location | null; query: string }): void
  (e: 'input-change', value: string): void
}>()

const focusOnInput = () => {
  if (!inputEl.value?.focus()) inputEl.value?.focus()
}

const closeDropdown = () => {
  isOpen.value = false
  highlightedIndex.value = -1
}

const openDropdown = () => {
  if (!meetsMinChars.value) return
  isOpen.value = true
}

const resetResults = () => {
  suggestions.value = []
  highlightedIndex.value = -1
  errorMessage.value = ''
}

const mapToSuggestion = (location: Location, index: number): Suggestion => ({
  ...location,
  id: `${location.lat.toFixed(4)}-${location.lon.toFixed(4)}-${index}`,
})

const runSearch = async (query: string) => {
  activeRequestId += 1
  const requestId = activeRequestId
  lastQuery.value = query
  errorMessage.value = ''
  isLoading.value = true

  try {
    const results = await searchCity(query)
    if (requestId !== activeRequestId) return

    suggestions.value = results.map((location, index) => mapToSuggestion(location, index))
    highlightedIndex.value = suggestions.value.length ? 0 : -1
  } catch (error) {
    if (requestId !== activeRequestId) return

    suggestions.value = []
    highlightedIndex.value = -1
    errorMessage.value =
      error instanceof Error && error.message ? error.message : 'Search failed. Please try again.'
  } finally {
    if (requestId === activeRequestId) {
      isLoading.value = false
      if (!meetsMinChars.value && !suggestions.value.length) closeDropdown()
    }
  }
}

const debouncedSearch = (query: string) => {
  if (debounceHandle) clearTimeout(debounceHandle)
  debounceHandle = setTimeout(() => {
    void runSearch(query)
  }, 350)
}

watch(
  () => searchInput.value,
  () => {
    if (skipNextWatch.value) {
      emit('input-change', searchInput.value)
      skipNextWatch.value = false
      return
    }

    emit('input-change', searchInput.value)

    if (debounceHandle) clearTimeout(debounceHandle)
    activeRequestId += 1

    if (!meetsMinChars.value) {
      resetResults()
      isLoading.value = false
      closeDropdown()
      return
    }

    resetResults()
    openDropdown()
    debouncedSearch(searchInput.value.trim())
  },
)

const selectSuggestion = (suggestion: Suggestion) => {
  skipNextWatch.value = true
  searchInput.value = suggestion.name
  closeDropdown()
  emit('select', suggestion)
  focusOnInput()
}

const moveHighlight = (direction: 1 | -1) => {
  if (!suggestions.value.length) return
  const total = suggestions.value.length
  const next = highlightedIndex.value + direction
  highlightedIndex.value = (next + total) % total
}

const submitCurrentSelection = () => {
  const highlighted =
    highlightedIndex.value >= 0 ? (suggestions.value[highlightedIndex.value] ?? null) : null
  emit('enter', { highlighted, query: searchInput.value.trim() })
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    event.preventDefault()
    closeDropdown()
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    moveHighlight(1)
    openDropdown()
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    moveHighlight(-1)
    openDropdown()
  } else if (event.key === 'Enter') {
    event.preventDefault()
    submitCurrentSelection()
  }
}

const handlePointerDown = (event: PointerEvent) => {
  if (!isOpen.value) return
  const target = event.target
  if (!(target instanceof Node)) return
  if (dropdownRef.value?.contains(target)) return
  if (inputEl.value && inputEl.value.contains(target as Node)) return
  closeDropdown()
}

onMounted(() => {
  document.addEventListener('pointerdown', handlePointerDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', handlePointerDown)
  if (debounceHandle) clearTimeout(debounceHandle)
})

const retrySearch = () => {
  if (!lastQuery.value) return
  openDropdown()
  void runSearch(lastQuery.value)
}

const getSuggestions = () => suggestions.value.slice()
const getQuery = () => searchInput.value.trim()
const isSearching = () => isLoading.value

defineExpose({ submitCurrentSelection, getSuggestions, getQuery, isSearching })
</script>

<template>
  <div ref="dropdownRef" class="search--input relative">
    <div class="search__input" @click="focusOnInput">
      <label class="sr-only" for="searchInput">Search for a location</label>
      <IconComponent variant="display" type="search" size="md" decorative />
      <input
        type="text"
        id="searchInput"
        v-model="searchInput"
        ref="inputEl"
        placeholder="Search for a place"
        class="focus:outline-none placeholder:text-text-input"
        autocomplete="off"
        role="combobox"
        aria-haspopup="listbox"
        :aria-expanded="ariaExpanded"
        :aria-controls="isOpen ? listboxId : undefined"
        :aria-activedescendant="isOpen ? activeOptionId : undefined"
        @keydown="handleKeydown"
      />
    </div>
    <div v-if="isOpen" class="absolute z-3 top-18 w-full py-050 px-100">
      <DropdownComponent variant="search" role="listbox" :id="listboxId">
        <div v-if="isLoading" class="flex items-center gap-100 px-100 py-125">
          <IconComponent variant="display" type="loading" class="animate-spin" decorative />
          <span class="text-preset-8 text-neutral-300">Searching…</span>
        </div>
        <div v-else-if="errorMessage" class="px-100 py-125 space-y-150">
          <p class="text-preset-8 text-error-200">{{ errorMessage }}</p>
          <ButtonComponent variant="dropdown" dropdown-variant="item" @click="retrySearch">
            Retry search
          </ButtonComponent>
        </div>
        <template v-else>
          <ButtonComponent
            v-for="(suggestion, index) in suggestions"
            :key="suggestion.id"
            variant="dropdown"
            dropdown-variant="item"
            role="option"
            :id="`${optionIdPrefix}-${index}`"
            :aria-selected="highlightedIndex === index"
            :selected="highlightedIndex === index"
            @mouseenter="highlightedIndex = index"
            @focus="highlightedIndex = index"
            @click="selectSuggestion(suggestion)"
          >
            <span class="flex flex-col text-left">
              <span class="text-preset-7">{{ suggestion.name }}</span>
              <span class="text-preset-9 text-neutral-300"
                >Timezone: {{ suggestion.timezone }}</span
              >
            </span>
          </ButtonComponent>
          <div
            v-if="!suggestions.length && meetsMinChars"
            class="px-100 py-125 text-preset-8 text-neutral-300"
          >
            No matches found. Try another search.
          </div>
        </template>
      </DropdownComponent>
    </div>
  </div>
</template>

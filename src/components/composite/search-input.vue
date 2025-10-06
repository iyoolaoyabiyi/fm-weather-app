<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import IconComponent from '@/components/atomic/icon-component.vue'
import DropdownComponent from './dropdown-component.vue'
import ButtonComponent from '@/components/atomic/button-component.vue'

interface MockLocation {
  id: string
  name: string
  region: string
  country: string
}

const MOCK_LOCATIONS: MockLocation[] = [
  { id: '1', name: 'San Francisco', region: 'CA', country: 'United States' },
  { id: '2', name: 'San Mateo', region: 'CA', country: 'United States' },
  { id: '3', name: 'San Jose', region: 'CR', country: 'Costa Rica' },
  { id: '4', name: 'Saskatoon', region: 'SK', country: 'Canada' },
  { id: '5', name: 'Seattle', region: 'WA', country: 'United States' },
]

const searchInput = ref('')
const inputEl = ref<HTMLInputElement | null>(null)
const dropdownRef = ref<HTMLElement | null>(null)

const isOpen = ref(false)
const isLoading = ref(false)
const suggestions = ref<MockLocation[]>([])

let debounceHandle: ReturnType<typeof setTimeout> | undefined

const hasQuery = computed(() => searchInput.value.trim().length > 0)

const displaySuggestions = computed(() => suggestions.value)

const ariaExpanded = computed(() => (isOpen.value ? 'true' : 'false'))

const listboxId = 'search-suggestions-listbox'

const focusOnInput = () => {
  void nextTick(() => {
    inputEl.value?.focus()
  })
}

const closeDropdown = () => {
  isOpen.value = false
}

const openDropdown = () => {
  if (!hasQuery.value) return
  isOpen.value = true
}

const selectSuggestion = (suggestion: MockLocation) => {
  searchInput.value = `${suggestion.name}, ${suggestion.region}`
  closeDropdown()
  focusOnInput()
}

const runMockSearch = () => {
  const query = searchInput.value.trim().toLowerCase()
  if (!query) {
    suggestions.value = []
    closeDropdown()
    isLoading.value = false
    return
  }

  const filtered = MOCK_LOCATIONS.filter((location) =>
    [location.name, location.region, location.country].some((piece) =>
      piece.toLowerCase().includes(query),
    ),
  )

  suggestions.value = filtered
  isLoading.value = false
  openDropdown()
}

watch(
  () => searchInput.value,
  () => {
    if (debounceHandle) clearTimeout(debounceHandle)

    if (!hasQuery.value) {
      suggestions.value = []
      closeDropdown()
      isLoading.value = false
      return
    }

    suggestions.value = []
    isLoading.value = true
    openDropdown()
    debounceHandle = setTimeout(runMockSearch, 400)
  },
)

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    event.preventDefault()
    closeDropdown()
  }
}

const handlePointerDown = (event: PointerEvent) => {
  if (!isOpen.value) return
  const target = event.target
  if (!(target instanceof Node)) return
  if (dropdownRef.value?.contains(target)) return
  closeDropdown()
}

onMounted(() => {
  document.addEventListener('pointerdown', handlePointerDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', handlePointerDown)
  if (debounceHandle) clearTimeout(debounceHandle)
})
</script>

<template>
  <div ref="dropdownRef" class="search--input relative">
    <div class="search__input" @click="focusOnInput">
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
        @keydown="handleKeydown"
      />
    </div>
    <div v-if="isOpen" class="absolute z-3 top-18 w-full py-050 px-100">
      <DropdownComponent variant="search" role="listbox" :id="listboxId">
        <div
          v-if="isLoading && !displaySuggestions.length"
          class="flex items-center gap-100 px-100 py-125"
        >
          <IconComponent variant="display" type="loading" class="animate-spin" decorative />
          <span class="text-preset-8 text-neutral-300">Searching…</span>
        </div>
        <template v-else>
          <ButtonComponent
            v-for="suggestion in displaySuggestions"
            :key="suggestion.id"
            variant="dropdown"
            dropdown-variant="item"
            role="option"
            @click="selectSuggestion(suggestion)"
          >
            <span class="flex flex-col text-left">
              <span class="text-preset-7">{{ suggestion.name }}</span>
              <span class="text-preset-9 text-neutral-300">
                {{ suggestion.region }}, {{ suggestion.country }}
              </span>
            </span>
          </ButtonComponent>
          <div
            v-if="!displaySuggestions.length"
            class="px-100 py-125 text-preset-8 text-neutral-300"
          >
            No matches yet. Try another search.
          </div>
        </template>
      </DropdownComponent>
    </div>
  </div>
</template>

<!-- Todo -->
<!-- Set max input character and aria roles -->

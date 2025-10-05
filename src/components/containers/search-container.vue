<script setup lang="ts">
import ButtonComponent from '../atomic/button-component.vue'
import SearchInput from '../composite/search-input.vue'

function handleSubmit(e: SubmitEvent) {
  e.preventDefault()
  console.log('Searching')
}
</script>

<template>
  <form class="search--container" @submit="handleSubmit">
    <SearchInput />
    <ButtonComponent variant="primary" type="submit"> Search </ButtonComponent>
  </form>
</template>

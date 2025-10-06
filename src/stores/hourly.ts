import { defineStore } from 'pinia'

export interface HourlyUiState {
  /** ISO date string representing the currently selected day */
  selectedDay: string | null
}

const useHourlyStore = defineStore('hourly', {
  state: (): HourlyUiState => ({
    selectedDay: null,
  }),
  actions: {
    selectDay(day: string) {
      this.selectedDay = day
    },
    clearSelection() {
      this.selectedDay = null
    },
  },
})

export default useHourlyStore

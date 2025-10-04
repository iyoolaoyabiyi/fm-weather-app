import { defineStore } from 'pinia'

export type SystemUnit = 'metric' | 'imperial' | 'custom'
export type AppStatus = 'loading' | 'error' | 'populated'
export type TempUnit = 'C' | 'F'
export type WindUnit = 'km/h' | 'mph'
export type PrecipUnit = 'mm' | 'in'
export type Unit = {
  temp: TempUnit
  wind: WindUnit
  precip: PrecipUnit
  system: SystemUnit
}
export type EditableUnitKey = keyof Pick<Unit, 'temp' | 'wind' | 'precip'>

export interface AppState {
  status: AppStatus
  unit: {
    system: SystemUnit
    temp: TempUnit
    wind: WindUnit
    precip: PrecipUnit
  }
  lastError: string
}

const useAppStore = defineStore('app', {
  state: (): AppState => ({
    status: 'loading',
    unit: {
      system: 'metric',
      temp: 'C',
      wind: 'km/h',
      precip: 'mm',
    },
    lastError: '',
  }),
  getters: {
    systemUnit: (state) => {
      const unit = state.unit
      if (unit.temp === 'C' && unit.wind === 'km/h' && unit.precip === 'mm') return 'metric'
      else if (unit.temp === 'F' && unit.wind === 'mph' && unit.precip === 'in') return 'imperial'
      else return 'custom'
    },
  },
  actions: {
    setStatus(s: AppStatus) {
      this.status = s
    },
    setSystemUnit() {
      this.unit.system = this.systemUnit
    },
    setUnits<Key extends EditableUnitKey>(unit: Key, value: Unit[Key]) {
      this.unit[unit] = value
      this.setSystemUnit()
    },
    setSystemMetric() {
      if (this.unit.temp === 'C' && this.unit.wind === 'km/h' && this.unit.precip === 'mm')
        this.unit.system = 'metric'
      else if (this.unit.temp === 'F' && this.unit.wind === 'mph' && this.unit.precip === 'in')
        this.unit.system = 'imperial'
      else this.unit.system = 'custom'
    },
    fail(msg: string) {
      this.status = 'error'
      this.lastError = msg
    },
  },
})

export default useAppStore

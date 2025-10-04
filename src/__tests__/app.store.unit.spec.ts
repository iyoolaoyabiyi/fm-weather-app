import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

import useAppStore, {
  type AppStatus,
  type TempUnit,
  type WindUnit,
  type PrecipUnit,
} from '@/stores/app'

describe('useAppStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  const setUnits = (
    store: ReturnType<typeof useAppStore>,
    units: { temp: TempUnit; wind: WindUnit; precip: PrecipUnit },
  ) => {
    store.setUnits('temp', units.temp)
    store.setUnits('wind', units.wind)
    store.setUnits('precip', units.precip)
  }

  it('defaults to metric system and loading status', () => {
    const store = useAppStore()
    expect(store.status).toBe('loading')
    expect(store.unit).toMatchObject({ system: 'metric', temp: 'C', wind: 'km/h', precip: 'mm' })
  })

  it('updates system classification when units change', () => {
    const store = useAppStore()

    setUnits(store, { temp: 'F', wind: 'mph', precip: 'in' })
    expect(store.systemUnit).toBe('imperial')
    expect(store.unit.system).toBe('imperial')

    store.setUnits('temp', 'C')
    expect(store.systemUnit).toBe('custom')
    expect(store.unit.system).toBe('custom')
  })

  it('supports direct system status transitions', () => {
    const store = useAppStore()

    const statuses: AppStatus[] = ['loading', 'populated', 'error']
    statuses.forEach((status) => {
      store.setStatus(status)
      expect(store.status).toBe(status)
    })
  })

  it('records failures with message', () => {
    const store = useAppStore()

    store.fail('Network unreachable')

    expect(store.status).toBe('error')
    expect(store.lastError).toBe('Network unreachable')
  })
})

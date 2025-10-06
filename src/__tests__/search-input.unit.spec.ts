import { describe, it, expect, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

vi.mock('@/services/location.service', async () => {
  const actual = await vi.importActual<typeof import('@/services/location.service')>(
    '@/services/location.service',
  )
  return {
    ...actual,
    searchCity: vi.fn().mockResolvedValue([
      {
        name: 'San Francisco, US',
        lat: 37.7749,
        lon: -122.4194,
        timezone: 'America/Los_Angeles',
      },
      {
        name: 'San Jose, US',
        lat: 37.3382,
        lon: -121.8863,
        timezone: 'America/Los_Angeles',
      },
    ]),
  }
})

import SearchInput from '@/components/composite/search-input.vue'

describe('SearchInput', () => {
  it('focuses the native input when container is clicked', async () => {
    const focusSpy = vi.spyOn(window.HTMLInputElement.prototype, 'focus')

    const wrapper = mount(SearchInput)
    await wrapper.get('.search__input').trigger('click')

    expect(focusSpy).toHaveBeenCalled()
    focusSpy.mockRestore()
  })

  it('updates the bound model as the user types and shows suggestions', async () => {
    vi.useFakeTimers()
    const wrapper = mount(SearchInput)
    const input = wrapper.get('input')
    await input.setValue('San')
    expect((input.element as HTMLInputElement).value).toBe('San')

    vi.advanceTimersByTime(400)
    await flushPromises()

    const options = wrapper.findAll('[role="option"]')
    expect(options.length).toBeGreaterThan(0)
    expect(options[0]?.text()).toContain('San')
    vi.useRealTimers()
  })
})

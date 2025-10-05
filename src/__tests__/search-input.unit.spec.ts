import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import SearchInput from '@/components/composite/search-input.vue'

describe('SearchInput', () => {
  it('focuses the native input when container is clicked', async () => {
    const focusSpy = vi.spyOn(window.HTMLInputElement.prototype, 'focus')

    const wrapper = mount(SearchInput)
    await wrapper.get('.search__input').trigger('click')

    expect(focusSpy).toHaveBeenCalled()
    focusSpy.mockRestore()
  })

  it('updates the bound model as the user types', async () => {
    const wrapper = mount(SearchInput)
    const input = wrapper.get('input')
    await input.setValue('London')
    expect(wrapper.text()).toContain('London')
  })
})

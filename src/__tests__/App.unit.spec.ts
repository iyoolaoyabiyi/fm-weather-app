import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import App from '../App.vue'

describe('App', () => {
  it('renders layout shell with accessible affordances', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [createPinia()],
      },
    })
    expect(wrapper.find('[href="#main-content"]').text()).toContain('Skip to main content')
    expect(wrapper.find('h1').text()).toBe("How's the sky looking today?")
    expect(wrapper.find('#main-content').exists()).toBe(true)
  })
})

import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import ButtonComponent from '@/components/atomic/button-component.vue'

describe('ButtonComponent', () => {
  it('renders default variant with label slot', () => {
    const wrapper = mount(ButtonComponent, {
      slots: {
        default: 'Click me',
      },
    })

    const button = wrapper.get('button')
    expect(button.classes()).toContain('btn')
    expect(button.classes()).toContain('btn--default')
    expect(button.classes()).toContain('btn--default-v1')
    expect(button.text()).toContain('Click me')
  })

  it('falls back to caret icon asset when leftIcon prop set', () => {
    const wrapper = mount(ButtonComponent, {
      props: {
        leftIcon: 'caret',
      },
    })

    const icon = wrapper.get('img')
    expect(icon.element).toBeInstanceOf(HTMLImageElement)
    expect(icon.attributes('alt')).toBe('')
    expect(icon.attributes('aria-hidden')).toBe('true')
    expect(wrapper.get('button').attributes('aria-disabled')).toBeUndefined()
  })

  it('emits click when active and prevents when disabled or loading', async () => {
    const onClick = vi.fn()
    const wrapper = mount(ButtonComponent, {
      props: {
        clickActn: onClick,
      },
    })

    await wrapper.trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(wrapper.emitted('click')).toBeTruthy()

    await wrapper.setProps({ disabled: true })
    await wrapper.trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)

    await wrapper.setProps({ disabled: false, loading: true })
    await wrapper.trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(wrapper.get('button').classes()).toContain('is-loading')
  })

  it('applies dropdown variant classes and aria state', () => {
    const wrapper = mount(ButtonComponent, {
      props: {
        variant: 'dropdown',
        dropdownVariant: 'item',
        pressed: true,
        expanded: false,
      },
    })

    const button = wrapper.get('button')
    expect(button.classes()).toContain('btn--dropdown')
    expect(button.classes()).toContain('btn--dropdown-item')
    expect(button.attributes('aria-pressed')).toBe('true')
    expect(button.attributes('aria-expanded')).toBe('false')
  })

  it('prefers slot-provided left icon over fallback assets', () => {
    const wrapper = mount(ButtonComponent, {
      slots: {
        'icon-left': '<span class="custom-icon">*</span>',
      },
    })

    expect(wrapper.findAll('.custom-icon')).toHaveLength(1)
    expect(wrapper.findAll('img')).toHaveLength(0)
  })

  it('applies alternate default variant styles', () => {
    const wrapper = mount(ButtonComponent, {
      props: {
        defaultVariant: 'v2',
      },
    })

    const button = wrapper.get('button')
    expect(button.classes()).toContain('btn--default-v2')
    expect(button.attributes('aria-disabled')).toBeUndefined()
  })
})

import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import dayjs from '@/lib/dayjs'

import HourlyForecastDropdown from '@/components/composite/hourly-forecast-dropdown.vue'
import useWeatherStore from '@/stores/weather'
import useHourlyStore from '@/stores/hourly'

describe('HourlyForecastDropdown', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  const seedDailyForecast = () => {
    const weatherStore = useWeatherStore()
    const today = dayjs().format('YYYY-MM-DD')
    const tomorrow = dayjs().add(1, 'day').format('YYYY-MM-DD')

    weatherStore.daily = [
      { date: today, tMinC: 12, tMaxC: 21, icon: 'clear' },
      { date: tomorrow, tMinC: 10, tMaxC: 19, icon: 'rain' },
    ]

    return { weatherStore, today, tomorrow }
  }

  it('renders the currently selected day label from the store', async () => {
    seedDailyForecast()

    const wrapper = mount(HourlyForecastDropdown)

    await wrapper.vm.$nextTick()

    const trigger = wrapper.get('button[aria-haspopup="listbox"]')
    expect(trigger.text()).toContain('Today')
  })

  it('updates selected day when a dropdown option is clicked', async () => {
    const { today, tomorrow } = seedDailyForecast()
    const hourlyStore = useHourlyStore()
    hourlyStore.selectDay(today)

    const wrapper = mount(HourlyForecastDropdown)

    await wrapper.vm.$nextTick()

    const trigger = wrapper.get('button[aria-haspopup="listbox"]')
    await trigger.trigger('click')

    const options = wrapper.findAll('[role="option"]')
    expect(options).toHaveLength(2)

    const secondOption = options.at(1)
    expect(secondOption).toBeDefined()
    await secondOption!.trigger('click')

    expect(hourlyStore.selectedDay).toBe(tomorrow)
    expect(wrapper.get('button[aria-haspopup="listbox"]').text()).toContain('Tomorrow')
  })
})

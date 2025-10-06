import type { Meta, StoryObj } from '@storybook/vue3'
import { createPinia, setActivePinia } from 'pinia'
import { nextTick, onMounted, ref } from 'vue'
import HourlyForecastDropdown from '@/components/composite/hourly-forecast-dropdown.vue'
import useWeatherStore from '@/stores/weather'
import useHourlyStore from '@/stores/hourly'

const meta: Meta<typeof HourlyForecastDropdown> = {
  title: 'Composite/HourlyForecastDropdown',
  component: HourlyForecastDropdown,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta

type Story = StoryObj<typeof meta>

const renderDefault = () => ({
  components: { HourlyForecastDropdown },
  setup() {
    const pinia = createPinia()
    setActivePinia(pinia)
    const weatherStore = useWeatherStore()
    weatherStore.daily = [
      { date: '2024-03-01', tMinC: 10, tMaxC: 18, icon: 'clear' },
      { date: '2024-03-02', tMinC: 9, tMaxC: 17, icon: 'partly' },
      { date: '2024-03-03', tMinC: 8, tMaxC: 16, icon: 'rain' },
      { date: '2024-03-04', tMinC: 7, tMaxC: 15, icon: 'cloudy' },
    ]
    const hourlyStore = useHourlyStore()
    if (!hourlyStore.selectedDay) {
      hourlyStore.selectDay('2024-03-01')
    }
    return {}
  },
  template: `
    <div class="flex justify-end w-full max-w-[320px]">
      <HourlyForecastDropdown />
    </div>
  `,
})

export const Default: Story = {
  render: renderDefault,
}

export const Open: Story = {
  render: () => ({
    components: { HourlyForecastDropdown },
    setup() {
      const container = ref<HTMLElement | null>(null)
      const pinia = createPinia()
      setActivePinia(pinia)
      const weatherStore = useWeatherStore()
      weatherStore.daily = [
        { date: '2024-03-01', tMinC: 10, tMaxC: 18, icon: 'clear' },
        { date: '2024-03-02', tMinC: 9, tMaxC: 17, icon: 'partly' },
        { date: '2024-03-03', tMinC: 8, tMaxC: 16, icon: 'rain' },
      ]
      const hourlyStore = useHourlyStore()
      if (!hourlyStore.selectedDay) {
        hourlyStore.selectDay('2024-03-01')
      }
      onMounted(() => {
        void nextTick(() => {
          const button = container.value?.querySelector('button')
          button?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
        })
      })
      return { container }
    },
    template: `
      <div ref="container" class="flex justify-end w-full max-w-[320px]">
        <HourlyForecastDropdown />
      </div>
    `,
  }),
}

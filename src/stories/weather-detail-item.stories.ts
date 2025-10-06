import type { Meta, StoryObj } from '@storybook/vue3'
import WeatherDetailItem from '@/components/atomic/weather-detaill-item.vue'

const meta = {
  title: 'Atomic/WeatherDetailItem',
  component: WeatherDetailItem,
  tags: ['autodocs'],
  args: {
    property: 'Humidity',
    value: '68%',
  },
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof WeatherDetailItem>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Grid: Story = {
  render: () => ({
    components: { WeatherDetailItem },
    setup() {
      const items = [
        { property: 'Humidity', value: '68%' },
        { property: 'Wind speed', value: '14 km/h' },
        { property: 'Precipitation', value: '2 mm' },
      ]
      return { items }
    },
    template: `
      <div style="display: grid; gap: 1rem; grid-template-columns: repeat(3, minmax(0, 1fr)); max-width: 720px;">
        <WeatherDetailItem
          v-for="item in items"
          :key="item.property"
          v-bind="item"
        />
      </div>
    `,
  }),
}

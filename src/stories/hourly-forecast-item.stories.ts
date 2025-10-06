import type { Meta, StoryObj } from '@storybook/vue3'
import HourlyForecastItem from '@/components/atomic/hourly-forecast-item.vue'

const meta = {
  title: 'Atomic/HourlyForecastItem',
  component: HourlyForecastItem,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof HourlyForecastItem>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const ScrollRow: Story = {
  render: () => ({
    components: { HourlyForecastItem },
    template: `
      <div class="w-[250px] flex flex-col gap-4 overflow-x-auto p-4 max-w-xl bg-surface rounded-xl">
        <HourlyForecastItem />
        <HourlyForecastItem />
        <HourlyForecastItem />
        <HourlyForecastItem />
        <HourlyForecastItem />
      </div>
    `,
  }),
}

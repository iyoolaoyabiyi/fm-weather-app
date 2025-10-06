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

export const Default: Story = {
  args: {
    timeLabel: '3 PM',
    temperatureLabel: '68°',
    icon: 'partly-cloudy',
  },
}

export const ScrollRow: Story = {
  render: () => ({
    components: { HourlyForecastItem },
    template: `
      <div class="w-[250px] flex flex-col gap-4 overflow-x-auto p-4 max-w-xl bg-surface rounded-xl">
        <HourlyForecastItem time-label="3 PM" temperature-label="68°" icon="sunny" />
        <HourlyForecastItem time-label="4 PM" temperature-label="66°" icon="partly-cloudy" />
        <HourlyForecastItem time-label="5 PM" temperature-label="64°" icon="rain" />
        <HourlyForecastItem time-label="6 PM" temperature-label="62°" icon="overcast" />
        <HourlyForecastItem time-label="7 PM" temperature-label="59°" icon="rain" />
      </div>
    `,
  }),
  args: {
    timeLabel: '3 PM',
    temperatureLabel: '68°',
    icon: 'sunny',
  },
}

import type { Meta, StoryObj } from '@storybook/vue3'
import DailyForecastItem from '@/components/atomic/daily-forecast-item.vue'

const meta = {
  title: 'Atomic/DailyForecastItem',
  component: DailyForecastItem,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof DailyForecastItem>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Today',
    hi: '24°',
    low: '16°',
    icon: 'sunny',
  },
}

export const WeekPreview: Story = {
  render: () => ({
    components: { DailyForecastItem },
    template: `
      <div style="display: grid; gap: 1rem; grid-template-columns: repeat(3, minmax(0, 1fr)); max-width: 520px;">
        <DailyForecastItem label="Today" hi="24°" low="16°" icon="sunny" />
        <DailyForecastItem label="Tue" hi="22°" low="14°" icon="partly-cloudy" />
        <DailyForecastItem label="Wed" hi="18°" low="12°" icon="rain" />
      </div>
    `,
  }),
  args: {
    label: 'Today',
    hi: '24°',
    low: '16°',
    icon: 'sunny',
  },
}

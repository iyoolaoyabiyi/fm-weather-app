import type { Meta, StoryObj } from '@storybook/vue3'
import IconComponent from '@/components/atomic/icon-component.vue'

const displayTypes = [
  'checkmark',
  'dropdown',
  'error',
  'loading',
  'retry',
  'search',
  'units',
] as const
const weatherTypes = [
  'drizzle',
  'fog',
  'overcast',
  'partly-cloudy',
  'rain',
  'snow',
  'storm',
  'sunny',
] as const

const meta = {
  title: 'Atomic/Icon',
  component: IconComponent as unknown as Meta['component'],
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    decorative: {
      control: 'boolean',
    },
    alt: {
      control: 'text',
      description: 'Optional explicit alt text. Ignored when decorative is true.',
    },
  },
} satisfies Meta<typeof IconComponent>

export default meta

type Story = StoryObj<typeof meta>

export const DisplayIcon: Story = {
  argTypes: {
    variant: {
      control: false,
    },
    type: {
      control: 'select',
      options: displayTypes,
    },
  },
  args: {
    variant: 'display',
    type: 'search',
    size: 'md',
    decorative: false,
  },
}

export const WeatherIcon: Story = {
  argTypes: {
    variant: {
      control: false,
    },
    type: {
      control: 'select',
      options: weatherTypes,
    },
  },
  args: {
    variant: 'weather',
    type: 'sunny',
    size: 'md',
    decorative: false,
  },
}

export const Gallery: Story = {
  parameters: {
    controls: { include: ['size'] },
    layout: 'padded',
  },
  args: {
    size: 'md',
  },
  render: (args) => ({
    components: { IconComponent },
    setup() {
      return {
        args,
        displayTypes,
        weatherTypes,
      }
    },
    template: `
      <div style="display: grid; gap: 1.5rem;">
        <section>
          <h3 style="margin-bottom: 0.5rem;">Display icons</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
            <IconComponent
              v-for="type in displayTypes"
              :key="type"
              variant="display"
              :type="type"
              :size="args.size"
              decorative
            />
          </div>
        </section>
        <section>
          <h3 style="margin-bottom: 0.5rem;">Weather icons</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
            <IconComponent
              v-for="type in weatherTypes"
              :key="type"
              variant="weather"
              :type="type"
              :size="args.size"
              decorative
            />
          </div>
        </section>
      </div>
    `,
  }),
}

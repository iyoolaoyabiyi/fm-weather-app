import type { Meta, StoryObj } from '@storybook/vue3'
import DividerComponent from '@/components/atomic/divider-component.vue'

const meta = {
  title: 'Atomic/Divider',
  component: DividerComponent,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  render: () => ({
    components: { DividerComponent },
    template: `
      <div style="width: 320px; padding: 1.5rem; background: var(--bg-surface, #1f2933); color: var(--text-default, #f5f7fa); border-radius: 0.75rem;">
        <p style="margin: 0 0 0.75rem;">Top section</p>
        <DividerComponent />
        <p style="margin: 0.75rem 0 0;">Bottom section</p>
      </div>
    `,
  }),
} satisfies Meta<typeof DividerComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

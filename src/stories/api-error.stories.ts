import type { Meta, StoryObj } from '@storybook/vue3'
import ApiError from '@/components/atomic/api-error.vue'

const meta = {
  title: 'Atomic/ApiError',
  component: ApiError,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ApiError>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

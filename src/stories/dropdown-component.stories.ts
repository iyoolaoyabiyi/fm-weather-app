import type { Meta, StoryObj } from '@storybook/vue3'
import DropdownComponent from '@/components/composite/dropdown-component.vue'
import ButtonComponent from '@/components/atomic/button-component.vue'

const meta: Meta<typeof DropdownComponent> = {
  title: 'Composite/DropdownComponent',
  component: DropdownComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['days', 'search'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Container: Story = {
  args: {
    variant: 'days',
  },
  render: (args) => ({
    components: { DropdownComponent, ButtonComponent },
    setup() {
      const buttonLabels = [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ]

      return { args, buttonLabels }
    },
    template: `
      <DropdownComponent v-bind="args">
        <ButtonComponent
          v-for="label in buttonLabels"
          :key="label"
          variant="dropdown"
          dropdown-variant="item"
        >
          {{ label }}
        </ButtonComponent>
      </DropdownComponent>
    `,
  }),
}

import type { Meta, StoryObj } from '@storybook/vue3'
import ButtonComponent from '@/components/atomic/button-component.vue'
import settingsIcon from '@/assets/images/icon-units.svg'

type ButtonComponentProps = InstanceType<typeof ButtonComponent>['$props']

type StoryArgs = ButtonComponentProps & {
  label?: string
  slotIconLeft?: string
  slotIconRight?: string
  slotCaret?: string
  slotCheck?: string
  slotIconLeftIsImage?: boolean
  slotIconRightIsImage?: boolean
  slotCaretIsImage?: boolean
  slotCheckIsImage?: boolean
}

const meta: Meta<StoryArgs> = {
  title: 'Atomic/Button',
  component: ButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'default', 'dropdown'],
    },
    defaultVariant: {
      control: 'select',
      options: ['v1', 'v2'],
    },
    dropdownVariant: {
      control: 'select',
      options: ['trigger', 'item'],
    },
    type: {
      control: 'select',
      options: ['button', 'submit', 'reset'],
    },
    leftIcon: {
      control: 'select',
      options: [undefined, 'caret', 'check'],
    },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    active: { control: 'boolean' },
    selected: { control: 'boolean' },
    pressed: { control: 'boolean' },
    expanded: { control: 'boolean' },
    label: { control: 'text' },
    slotIconLeft: { control: 'text', name: 'slot: icon-left' },
    slotIconRight: { control: 'text', name: 'slot: icon-right' },
    slotCaret: { control: 'text', name: 'slot: caret' },
    slotCheck: { control: 'text', name: 'slot: check' },
    slotIconLeftIsImage: { control: 'boolean' },
    slotIconRightIsImage: { control: 'boolean' },
    slotCaretIsImage: { control: 'boolean' },
    slotCheckIsImage: { control: 'boolean' },
    clickActn: { action: 'legacy-click' },
    onClick: { action: 'clicked' },
  },
  args: {
    variant: 'primary',
    defaultVariant: 'v1',
    dropdownVariant: 'trigger',
    type: 'button',
    label: 'Button',
  },
  parameters: {
    layout: 'centered',
  },
  render: (args) => {
    const {
      label,
      slotIconLeft,
      slotIconRight,
      slotCaret,
      slotCheck,
      slotIconLeftIsImage,
      slotIconRightIsImage,
      slotCaretIsImage,
      slotCheckIsImage,
      ...componentArgs
    } = args

    return {
      components: { ButtonComponent },
      setup() {
        return {
          label,
          slotIconLeft,
          slotIconRight,
          slotCaret,
          slotCheck,
          slotIconLeftIsImage,
          slotIconRightIsImage,
          slotCaretIsImage,
          slotCheckIsImage,
          componentArgs,
        }
      },
      template: `
        <ButtonComponent v-bind="componentArgs">
          <template v-if="slotIconLeft" #icon-left>
            <img v-if="slotIconLeftIsImage" :src="slotIconLeft" alt="" />
            <span v-else aria-hidden="true">{{ slotIconLeft }}</span>
          </template>

          <template v-if="label" #default>
            {{ label }}
          </template>

          <template v-if="slotIconRight" #icon-right>
            <img v-if="slotIconRightIsImage" :src="slotIconRight" alt="" />
            <span v-else aria-hidden="true">{{ slotIconRight }}</span>
          </template>

          <template v-if="slotCaret" #caret>
            <img v-if="slotCaretIsImage" :src="slotCaret" alt="" />
            <span v-else aria-hidden="true">{{ slotCaret }}</span>
          </template>

          <template v-if="slotCheck" #check>
            <img v-if="slotCheckIsImage" :src="slotCheck" alt="" />
            <span v-else aria-hidden="true">{{ slotCheck }}</span>
          </template>
        </ButtonComponent>
      `,
    }
  },
}

export default meta

type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    variant: 'primary',
    label: 'Primary Button',
  },
}

export const DefaultV1: Story = {
  args: {
    variant: 'default',
    defaultVariant: 'v1',
    label: 'Default Variant V1',
    slotIconLeft: settingsIcon,
    slotIconLeftIsImage: true,
    leftIcon: 'caret',
  },
}

export const DefaultV2: Story = {
  args: {
    variant: 'default',
    defaultVariant: 'v2',
    label: 'Default Variant V2',
  },
}

export const DropdownTrigger: Story = {
  args: {
    variant: 'dropdown',
    dropdownVariant: 'trigger',
    label: 'Units',
    expanded: false,
    leftIcon: 'caret',
  },
}

export const DropdownItem: Story = {
  args: {
    variant: 'dropdown',
    dropdownVariant: 'item',
    label: 'Monday',
    expanded: false,
    leftIcon: 'check',
  },
}

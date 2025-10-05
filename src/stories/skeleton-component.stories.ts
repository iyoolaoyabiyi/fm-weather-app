import SkeletonComponent from '@/components/atomic/skeleton-component.vue'
import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  title: 'Atomic/Skeleton',
  component: SkeletonComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['container', 'card', 'list'],
    },
  },
  args: {
    variant: 'container',
  },
  decorators: [
    () => ({
      template: `
        <div
          style="
            min-height: 240px;
            display: grid;
            place-items: center;
            background: var(--bg-page);
            padding: 3rem;
          "
        >
          <story />
        </div>
      `,
    }),
  ],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof SkeletonComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Container: Story = {}

export const Card: Story = {
  args: {
    variant: 'card',
  },
  render: (args) => ({
    components: { SkeletonComponent },
    setup() {
      return { args }
    },
    template: `
      <div style="display: grid; gap: 1rem; width: 320px;">
        <SkeletonComponent v-bind="args" />
        <SkeletonComponent v-bind="args" />
        <SkeletonComponent v-bind="args" />
      </div>
    `,
  }),
}

export const List: Story = {
  args: {
    variant: 'list',
  },
  render: (args) => ({
    components: { SkeletonComponent },
    setup() {
      return { args }
    },
    template: `
      <div style="display: grid; gap: 0.75rem; width: 420px;">
        <SkeletonComponent v-bind="args" />
        <SkeletonComponent v-bind="args" />
        <SkeletonComponent v-bind="args" />
        <SkeletonComponent v-bind="args" />
      </div>
    `,
  }),
}

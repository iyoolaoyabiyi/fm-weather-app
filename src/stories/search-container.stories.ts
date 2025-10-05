import SearchContainer from '@/components/containers/search-container.vue'
import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  title: 'Container/Search',
  component: SearchContainer,
  tags: ['autodocs'],
  render: () => ({
    components: { SearchContainer },
    template: `
      <div
        style="
          min-height: 100vh;
          display: grid;
          place-items: center;
          background: var(--bg-page);
          padding: 3rem;
        "
      >
        <SearchContainer />
      </div>
    `,
  }),
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof SearchContainer>

export default meta

type Story = StoryObj<typeof meta>

export const Container: Story = {}

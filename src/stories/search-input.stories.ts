import type { Meta, StoryObj } from '@storybook/vue3'
import { nextTick, onMounted, ref } from 'vue'
import SearchInput from '@/components/composite/search-input.vue'

const meta: Meta<typeof SearchInput> = {
  title: 'Composite/SearchInput',
  component: SearchInput,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta

type Story = StoryObj<typeof meta>

const renderDefault = () => ({
  components: { SearchInput },
  template: `
    <div class="w-full max-w-[360px]">
      <SearchInput />
    </div>
  `,
})

export const Default: Story = {
  render: renderDefault,
}

export const PrefilledSuggestions: Story = {
  render: () => ({
    components: { SearchInput },
    setup() {
      const container = ref<HTMLElement | null>(null)
      onMounted(() => {
        void nextTick(() => {
          const input = container.value?.querySelector('input')
          if (input instanceof HTMLInputElement) {
            input.value = 'San'
            input.dispatchEvent(new Event('input', { bubbles: true }))
          }
        })
      })
      return { container }
    },
    template: `
      <div ref="container" class="w-full max-w-[360px]">
        <SearchInput />
      </div>
    `,
  }),
}

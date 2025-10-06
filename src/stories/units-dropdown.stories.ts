import type { Meta, StoryObj } from '@storybook/vue3'
import { createPinia, setActivePinia } from 'pinia'
import { nextTick, onMounted, ref } from 'vue'
import UnitsDropdown from '@/components/composite/units-dropdown.vue'
import useAppStore from '@/stores/app'

const meta: Meta<typeof UnitsDropdown> = {
  title: 'Composite/UnitsDropdown',
  component: UnitsDropdown,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta

type Story = StoryObj<typeof meta>

const renderDefault = () => ({
  components: { UnitsDropdown },
  setup() {
    const pinia = createPinia()
    setActivePinia(pinia)
    useAppStore()
    return {}
  },
  template: `
    <div class="flex justify-end w-full max-w-[320px]">
      <UnitsDropdown />
    </div>
  `,
})

export const Default: Story = {
  render: renderDefault,
}

export const Open: Story = {
  render: () => ({
    components: { UnitsDropdown },
    setup() {
      const container = ref<HTMLElement | null>(null)
      const pinia = createPinia()
      setActivePinia(pinia)
      useAppStore()
      onMounted(() => {
        void nextTick(() => {
          const button = container.value?.querySelector('button')
          button?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
        })
      })
      return { container }
    },
    template: `
      <div ref="container" class="flex justify-end w-full max-w-[320px]">
        <UnitsDropdown />
      </div>
    `,
  }),
}

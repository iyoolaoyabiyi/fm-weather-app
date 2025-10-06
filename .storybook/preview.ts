import '../src/assets/styles/globals.css'
import type { Preview } from '@storybook/vue3-vite'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'app-dark',
      values: [
        { name: 'app-dark', value: '#0B1220' },
        { name: 'surface', value: '#1C2636' },
        { name: 'light', value: '#F5F8FF' },
      ],
    },
  },
}

export default preview

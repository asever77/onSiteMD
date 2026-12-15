import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook-vue/nuxt'
import '../app/assets/css/tailwind.css'

export default definePreview({
  addons: [addonDocs()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
})


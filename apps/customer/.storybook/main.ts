import { defineMain } from '@storybook-vue/nuxt/node'

export default defineMain({
  stories: [
    '../app/components/**/*.stories.@(ts|js|vue)',
    '../app/components/**/*.mdx',
  ],
  addons: [
    '@storybook/addon-docs',
  ],
  framework: '@storybook-vue/nuxt',
})


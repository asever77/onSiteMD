// https://nuxt.com/docs/api/configuration/nuxt-config

import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  ssr: false,
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
  },

  runtimeConfig: {
    public: {
      enableMsw: process.env.NUXT_PUBLIC_ENABLE_MSW ?? 'true',
    },
  },

  modules: [
    '@pinia/nuxt',
    'shadcn-nuxt',
    '@nuxtjs/storybook',
  ],

  css: ['~/assets/css/tailwind.css'],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  shadcn: {
    prefix: '',
    componentDir: '@/components/ui', // Nuxt 4 기준 app/components/ui 로 매핑됨
  },
})

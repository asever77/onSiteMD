export default defineNuxtPlugin(async () => {
  const config = useRuntimeConfig()
  const enableMsw = config.public.enableMsw !== 'false' && config.public.enableMsw !== false
  if (!import.meta.dev && !enableMsw) return

  const { ensureMswReady } = await import('~/mocks/browser')
  await ensureMswReady(config.app.baseURL)
})

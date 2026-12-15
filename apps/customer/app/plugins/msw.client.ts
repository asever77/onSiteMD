export default defineNuxtPlugin(async () => {
  if (!import.meta.dev) return

  const { ensureMswReady } = await import('~/mocks/browser')
  await ensureMswReady()
})

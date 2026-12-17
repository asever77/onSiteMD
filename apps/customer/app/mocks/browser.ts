import { ref } from 'vue'
import { getResponse } from 'msw'
import { setupWorker, type SetupWorker } from 'msw/browser'
import { handlers } from './handlers'

export type MswMode = 'idle' | 'starting' | 'service-worker' | 'fallback' | 'error'

export const mswMode = ref<MswMode>('idle')
export const mswDetail = ref<string>('')

let workerInstance: SetupWorker | null = null
function getWorker(): SetupWorker {
  if (!workerInstance) {
    workerInstance = setupWorker(...handlers)
  }
  return workerInstance
}

let startPromise: Promise<MswMode> | null = null
let fetchPatched = false
let configuredBaseUrl = '/'

function getMockServiceWorkerUrl(): string {
  const nuxtBaseUrl =
    (window as Window & { __NUXT__?: { config?: { app?: { baseURL?: string } } } })
      .__NUXT__?.config?.app?.baseURL
  const baseUrl = configuredBaseUrl !== '/' ? configuredBaseUrl : (nuxtBaseUrl || '/')
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`
  return `${normalizedBase}mockServiceWorker.js`
}

function isMockApiUrl(url: URL): boolean {
  return url.origin === window.location.origin && url.pathname.startsWith('/api/v1/')
}

function installFetchFallback() {
  if (fetchPatched || typeof window === 'undefined') return
  fetchPatched = true

  const originalFetch = window.fetch.bind(window)

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const rawUrl =
      typeof input === 'string'
        ? input
        : input instanceof URL
          ? input.href
          : input.url

    let parsedUrl: URL | null = null
    try {
      parsedUrl = new URL(rawUrl, window.location.origin)
    }
    catch {
      return originalFetch(input, init)
    }

    if (!isMockApiUrl(parsedUrl)) {
      return originalFetch(input, init)
    }

    // Service Worker가 실제로 제어 중이면 SW를 우선 사용
    const swControlling =
      mswMode.value === 'service-worker' && Boolean(navigator.serviceWorker?.controller)

    if (swControlling) {
      const swResponse = await originalFetch(input, init)
      const contentType = swResponse.headers.get('content-type') || ''
      // SW가 정상 JSON을 반환했으면 그대로 사용, HTML fallback이 떨어졌다면 MSW 핸들러로 안전 복구
      if (!contentType.includes('text/html')) {
        return swResponse
      }
      mswMode.value = 'fallback'
      mswDetail.value = 'SW 미가로채기 감지 → MSW getResponse 폴백 전환'
    }

    const request =
      input instanceof Request
        ? input
        : new Request(parsedUrl.href, init)

    const mocked = await getResponse(handlers, request)
    if (mocked) {
      return mocked
    }

    return originalFetch(input, init)
  }
}

export async function ensureMswReady(baseUrl?: string): Promise<MswMode> {
  if (baseUrl) {
    configuredBaseUrl = baseUrl
  }
  if (typeof window === 'undefined') return 'idle'
  if (mswMode.value === 'service-worker' || mswMode.value === 'fallback') {
    return mswMode.value
  }
  if (startPromise) {
    return startPromise
  }

  mswMode.value = 'starting'
  installFetchFallback()

  startPromise = (async () => {
    try {
      const canUseSw =
        'serviceWorker' in navigator
        && window.isSecureContext

      if (!canUseSw) {
        mswMode.value = 'fallback'
        mswDetail.value = '비보안 컨텍스트(HTTP IP 등) → MSW Fetch 폴백'
        return mswMode.value
      }

      // MSW v3 worker.start()가 이미 실행 중이거나 타임아웃될 경우에도 앱이 멈추지 않도록 보호
      const worker = getWorker()
      if (worker.readyState === 0) {
        await Promise.race([
          worker.start({
            onUnhandledFrame: 'bypass',
            serviceWorker: {
              url: getMockServiceWorkerUrl(),
            },
          }),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('Service Worker activation timeout')), 3000),
          ),
        ])
      }

      if (navigator.serviceWorker.controller) {
        mswMode.value = 'service-worker'
        mswDetail.value = 'MSW Service Worker 활성'
      }
      else {
        // 첫 로드/강력 새로고침(Ctrl+Shift+R)으로 SW가 아직 페이지를 제어하지 못할 때 즉시 폴백
        mswMode.value = 'fallback'
        mswDetail.value = 'SW 미제어 상태 → MSW getResponse 폴백'
      }
    }
    catch (err) {
      console.warn('[MSW] Service Worker 시작 실패, MSW getResponse 폴백으로 전환합니다:', err)
      mswMode.value = 'fallback'
      mswDetail.value = err instanceof Error ? err.message : 'SW fallback'
    }

    return mswMode.value
  })()

  return startPromise
}

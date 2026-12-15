import { onMounted, onUnmounted } from 'vue'
import type { RealtimeEvent } from '~/types/pickup'
import { subscribeRealtimeEvents } from '~/mocks/db'

export function useRealtimeSync(handler: (event: RealtimeEvent) => void) {
  let unsubscribe: (() => void) | null = null

  onMounted(() => {
    unsubscribe = subscribeRealtimeEvents(handler)
  })

  onUnmounted(() => {
    unsubscribe?.()
    unsubscribe = null
  })
}


import type {
  AuditLogEntry,
  OrderItem,
  PickupOrder,
  RealtimeEvent,
} from '~/types/pickup'

const STORAGE_KEY = 'onsitemd_mock_db_v1'
const CHANNEL_NAME = 'onsitemd-realtime-events'

interface MockDbState {
  seq: number
  orders: PickupOrder[]
  auditLogs: AuditLogEntry[]
}

type EventListener = (event: RealtimeEvent) => void

const localListeners = new Set<EventListener>()
let broadcastChannel: BroadcastChannel | null = null

function getChannel(): BroadcastChannel | null {
  if (typeof window === 'undefined' || typeof BroadcastChannel === 'undefined') {
    return null
  }
  if (!broadcastChannel) {
    broadcastChannel = new BroadcastChannel(CHANNEL_NAME)
    broadcastChannel.onmessage = (msg: MessageEvent<RealtimeEvent>) => {
      if (!msg.data) return
      for (const listener of localListeners) {
        listener(msg.data)
      }
    }
  }
  return broadcastChannel
}

export function subscribeRealtimeEvents(listener: EventListener): () => void {
  getChannel()
  localListeners.add(listener)
  return () => {
    localListeners.delete(listener)
  }
}

export function publishRealtimeEvent(event: RealtimeEvent): void {
  // 같은 탭 내부 구독자에게 즉시 전달
  for (const listener of localListeners) {
    listener(event)
  }
  // 다른 탭(고객/스태프/관리자 별도 탭)에도 전달
  const channel = getChannel()
  channel?.postMessage(event)
}

function createInitialState(): MockDbState {
  return {
    seq: 100,
    orders: [],
    auditLogs: [],
  }
}

export function loadMockDb(): MockDbState {
  if (typeof window === 'undefined') {
    return createInitialState()
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return createInitialState()
    const parsed = JSON.parse(raw) as MockDbState
    if (!Array.isArray(parsed.orders) || !Array.isArray(parsed.auditLogs)) {
      return createInitialState()
    }
    return parsed
  }
  catch {
    return createInitialState()
  }
}

export function saveMockDb(state: MockDbState): void {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function resetMockDb(): void {
  const initial = createInitialState()
  saveMockDb(initial)
  publishRealtimeEvent({
    type: 'DB_RESET',
    timestampIso: new Date().toISOString(),
  })
}

function generateNonce(): string {
  return Math.random().toString(36).slice(2, 8).toUpperCase()
}

export function createOrderInMockDb(input: {
  customerName: string
  items: OrderItem[]
}): { order: PickupOrder, auditLog: AuditLogEntry } {
  const db = loadMockDb()
  db.seq += 1

  const nowIso = new Date().toISOString()
  const orderNumber = `A-${String(db.seq).padStart(3, '0')}`
  const orderId = `ord_${db.seq}_${Date.now().toString(36)}`
  const totalAmount = input.items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  )
  // 픽업 QR 1회성 토큰 (스캐너가 인식할 페이로드)
  const pickupQrToken = `ONSITE-PICKUP|${orderId}|${orderNumber}|${generateNonce()}`

  const order: PickupOrder = {
    orderId,
    orderNumber,
    customerName: input.customerName.trim() || '현장 팬',
    currency: 'KRW',
    totalAmount,
    status: 'READY', // 프로토타입 테스트 편의를 위해 즉시 픽업 가능(READY) 상태로 발급
    items: input.items,
    pickupQrToken,
    qrExpired: false,
    createdAtIso: nowIso,
  }

  const auditLog: AuditLogEntry = {
    id: `log_${Date.now().toString(36)}_${generateNonce()}`,
    timestampIso: nowIso,
    action: 'ORDER_CREATED',
    actor: `CUSTOMER:${order.customerName}`,
    orderId: order.orderId,
    orderNumber: order.orderNumber,
    result: 'SUCCESS',
    summary: `고객 주문 확정 및 픽업 QR 발급 (${order.orderNumber}, ₩${order.totalAmount.toLocaleString()})`,
    payload: {
      orderId: order.orderId,
      orderNumber: order.orderNumber,
      pickupQrToken: order.pickupQrToken,
      itemsCount: order.items.reduce((acc, i) => acc + i.quantity, 0),
      totalAmount: order.totalAmount,
    },
  }

  db.orders.unshift(order)
  db.auditLogs.unshift(auditLog)
  saveMockDb(db)

  publishRealtimeEvent({
    type: 'ORDER_CREATED',
    orderId: order.orderId,
    orderNumber: order.orderNumber,
    status: order.status,
    order,
    auditLog,
    timestampIso: nowIso,
  })

  return { order, auditLog }
}

export function findOrderByQrToken(token: string): PickupOrder | undefined {
  const normalized = token.trim()
  const db = loadMockDb()
  return db.orders.find(
    o => o.pickupQrToken === normalized || o.orderNumber === normalized || o.orderId === normalized,
  )
}

export function recordDuplicateScanInMockDb(
  order: PickupOrder,
  staffId: string,
): AuditLogEntry {
  const db = loadMockDb()
  const nowIso = new Date().toISOString()

  const auditLog: AuditLogEntry = {
    id: `log_${Date.now().toString(36)}_${generateNonce()}`,
    timestampIso: nowIso,
    action: 'DUPLICATE_SCAN_BLOCKED',
    actor: staffId,
    orderId: order.orderId,
    orderNumber: order.orderNumber,
    result: 'DUPLICATE',
    summary: `중복 수령 시도 차단 (${order.orderNumber}, 기존 수령시각: ${order.pickedUpAtIso ?? '-'})`,
    payload: {
      orderId: order.orderId,
      orderNumber: order.orderNumber,
      pickupQrToken: order.pickupQrToken,
      previousPickedUpAtIso: order.pickedUpAtIso,
      staffId,
    },
  }

  db.auditLogs.unshift(auditLog)
  saveMockDb(db)

  publishRealtimeEvent({
    type: 'AUDIT_LOG_ADDED',
    orderId: order.orderId,
    orderNumber: order.orderNumber,
    status: order.status,
    order,
    auditLog,
    timestampIso: nowIso,
  })

  return auditLog
}

export function completePickupInMockDb(
  orderId: string,
  staffId: string,
): { order: PickupOrder, auditLog: AuditLogEntry, alreadyPickedUp: boolean } | null {
  const db = loadMockDb()
  const target = db.orders.find(o => o.orderId === orderId)
  if (!target) return null

  if (target.status === 'PICKED_UP') {
    const dupLog = recordDuplicateScanInMockDb(target, staffId)
    return { order: target, auditLog: dupLog, alreadyPickedUp: true }
  }

  const nowIso = new Date().toISOString()
  target.status = 'PICKED_UP'
  target.qrExpired = true
  target.pickedUpAtIso = nowIso
  target.processedByStaffId = staffId

  const auditLog: AuditLogEntry = {
    id: `log_${Date.now().toString(36)}_${generateNonce()}`,
    timestampIso: nowIso,
    action: 'PICKUP_COMPLETED',
    actor: staffId,
    orderId: target.orderId,
    orderNumber: target.orderNumber,
    result: 'SUCCESS',
    summary: `QR 스캔 수령 완료 확정 (${target.orderNumber} / 담당: ${staffId})`,
    payload: {
      orderId: target.orderId,
      orderNumber: target.orderNumber,
      customerName: target.customerName,
      totalAmount: target.totalAmount,
      pickedUpAtIso: nowIso,
      processedByStaffId: staffId,
      qrExpired: true,
    },
  }

  db.auditLogs.unshift(auditLog)
  saveMockDb(db)

  publishRealtimeEvent({
    type: 'ORDER_STATUS_CHANGED',
    orderId: target.orderId,
    orderNumber: target.orderNumber,
    status: 'PICKED_UP',
    order: { ...target },
    auditLog,
    timestampIso: nowIso,
  })

  return { order: { ...target }, auditLog, alreadyPickedUp: false }
}


import type {
  AuditLogEntry,
  GlobalUser,
  InventoryLog,
  OrderItem,
  PickupOrder,
  Product,
  ProductOptionInventory,
  PurchasePass,
  RealtimeEvent,
} from '~/types/pickup'

const STORAGE_KEY = 'onsitemd_mock_db_v2'
const CHANNEL_NAME = 'onsitemd-realtime-events'

export interface MockDbState {
  seq: number
  logSeq: number
  currentUser: GlobalUser
  purchasePass: PurchasePass
  products: Product[]
  orders: PickupOrder[]
  inventoryLogs: InventoryLog[]
  auditLogs: AuditLogEntry[]
}

export interface CreateOrderItemInput {
  optionId?: string
  skuId?: string
  productId?: string
  name?: string
  option?: string
  quantity: number
  unitPrice?: number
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
  for (const listener of localListeners) {
    listener(event)
  }
  const channel = getChannel()
  channel?.postMessage(event)
}

function generateNonce(): string {
  return Math.random().toString(36).slice(2, 8).toUpperCase()
}

function formatNowTimeKo(): string {
  return new Date().toLocaleTimeString('ko-KR', { hour12: false })
}

export function findOptionInProducts(
  products: Product[],
  optionId: string,
): { product: Product, option: ProductOptionInventory } | null {
  for (const product of products) {
    const option = product.options.find(o => o.optionId === optionId)
    if (option) return { product, option }
  }
  return null
}

function appendInventoryLogInternal(
  db: MockDbState,
  payload: Omit<InventoryLog, 'id' | 'createdAt'>,
): InventoryLog {
  db.logSeq += 1
  const log: InventoryLog = {
    ...payload,
    id: db.logSeq,
    createdAt: formatNowTimeKo(),
  }
  db.inventoryLogs.unshift(log)
  return log
}

function createInitialState(): MockDbState {
  const nowIso = new Date().toISOString()

  return {
    seq: 100,
    logSeq: 1,
    // 1. 글로벌 최소 회원 정보 (휴대폰 번호 제외)
    currentUser: {
      id: 'user_01',
      email: 'minji.kim@example.com',
      displayName: 'Minji Kim',
      authProvider: 'GOOGLE',
      locale: 'en',
      deviceUuid: 'dev-9f8e7d6c-5b4a',
    },
    purchasePass: {
      isActive: false,
      eventId: 'EVT-2026-SEOUL',
      expiresAt: null,
    },
    // 2. 4단계 분리 재고가 적용된 상품 목록
    // 정산 공식: availableStock + reservedStock + pickedUpStock + bufferStock + defectiveStock === initialStock
    products: [
      {
        id: 'PRD-01',
        category: '의류',
        name: '공식 후드 집업',
        price: 68000,
        maxPerUser: 2,
        options: [
          {
            optionId: 'OPT-01-L',
            name: 'L',
            initialStock: 100,
            availableStock: 88,
            reservedStock: 5,
            pickedUpStock: 2,
            bufferStock: 5, // 일반 MD 5% 버퍼
            defectiveStock: 0,
            isForceSoldout: false,
          },
          {
            optionId: 'OPT-01-XL',
            name: 'XL',
            initialStock: 50,
            availableStock: 44,
            reservedStock: 3,
            pickedUpStock: 0,
            bufferStock: 3,
            defectiveStock: 0,
            isForceSoldout: false,
          },
        ],
      },
      {
        id: 'PRD-03',
        category: '응원봉',
        name: '스페셜 응원봉 Ver.2',
        price: 45000,
        maxPerUser: 1,
        options: [
          {
            optionId: 'OPT-03-STD',
            name: '단품',
            initialStock: 200,
            availableStock: 165,
            reservedStock: 10,
            pickedUpStock: 5,
            bufferStock: 20, // 전자기기 10% 버퍼
            defectiveStock: 0,
            isForceSoldout: false,
          },
        ],
      },
      {
        id: 'PRD-02',
        category: '잡화',
        name: '한정 키링 세트',
        price: 18000,
        maxPerUser: 2,
        options: [
          {
            optionId: 'OPT-02-STD',
            name: '단품',
            initialStock: 30,
            availableStock: 0, // 완판 + 버퍼 0 테스트용
            reservedStock: 2,
            pickedUpStock: 27,
            bufferStock: 0,
            defectiveStock: 1,
            isForceSoldout: true,
          },
        ],
      },
    ],
    // 3. 시드 주문 목록 (WEB-05 CS 교환/부분취소 + QR 픽업 테스트 겸용)
    orders: [
      {
        orderId: 'ord_seed_042',
        orderNumber: 'A-042',
        customerName: 'Alex Tanaka',
        customerEmail: 'alex.tanaka@example.com',
        currency: 'KRW',
        totalAmount: 63000,
        status: 'PICKED_UP',
        pickupQrToken: 'ONSITE-PICKUP|ord_seed_042|A-042|SEED42',
        qrExpired: true,
        createdAtIso: nowIso,
        pickedUpAtIso: nowIso,
        processedByStaffId: 'STAFF-BOOTH-01',
        items: [
          {
            itemId: 'ITEM-101',
            productId: 'PRD-03',
            optionId: 'OPT-03-STD',
            skuId: 'OPT-03-STD',
            name: '스페셜 응원봉 Ver.2',
            option: '단품',
            quantity: 1,
            unitPrice: 45000,
            status: 'PICKED_UP',
          },
          {
            itemId: 'ITEM-102',
            productId: 'PRD-02',
            optionId: 'OPT-02-STD',
            skuId: 'OPT-02-STD',
            name: '한정 키링 세트',
            option: '단품',
            quantity: 1,
            unitPrice: 18000,
            status: 'PICKED_UP',
          },
        ],
      },
      {
        orderId: 'ord_seed_045',
        orderNumber: 'A-045',
        customerName: 'Sarah Lee',
        customerEmail: 'sarah.lee@example.com',
        currency: 'KRW',
        totalAmount: 68000,
        status: 'READY',
        pickupQrToken: 'ONSITE-PICKUP|ord_seed_045|A-045|SEED45',
        qrExpired: false,
        createdAtIso: nowIso,
        items: [
          {
            itemId: 'ITEM-201',
            productId: 'PRD-01',
            optionId: 'OPT-01-L',
            skuId: 'OPT-01-L',
            name: '공식 후드 집업',
            option: 'L',
            quantity: 1,
            unitPrice: 68000,
            status: 'NORMAL',
          },
        ],
      },
    ],
    // 4. 재고 변동 감사 로그
    inventoryLogs: [
      {
        id: 1,
        optionId: 'OPT-03-STD',
        productLabel: '스페셜 응원봉 Ver.2 (단품)',
        actionType: 'INITIAL_INBOUND',
        qty: 200,
        reason: '초기 입고 배정 (판매 180 / 버퍼 20)',
        staffId: 'STAFF-MGR-01',
        createdAt: '10:00:00',
      },
    ],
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
    const parsed = JSON.parse(raw) as Partial<MockDbState>
    if (
      !Array.isArray(parsed.orders)
      || !Array.isArray(parsed.auditLogs)
      || !Array.isArray(parsed.products)
      || !Array.isArray(parsed.inventoryLogs)
    ) {
      return createInitialState()
    }
    return {
      ...createInitialState(),
      ...parsed,
    }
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

export function createOrderInMockDb(input: {
  customerName: string
  customerEmail?: string
  items: CreateOrderItemInput[]
}): { order?: PickupOrder, auditLog?: AuditLogEntry, error?: string } {
  const db = loadMockDb()
  const resolvedItems: OrderItem[] = []

  // 1단계: 주문 가능 재고 및 강제 품절 사전 검증
  for (const rawItem of input.items) {
    const qty = Math.max(1, Number(rawItem.quantity) || 1)
    const targetOptionId = rawItem.optionId || rawItem.skuId || ''
    const found = targetOptionId ? findOptionInProducts(db.products, targetOptionId) : null

    if (found) {
      if (found.option.isForceSoldout) {
        return {
          error: `[${found.product.name} (${found.option.name})] 상품은 현재 강제 품절 상태입니다.`,
        }
      }
      if (found.option.availableStock < qty) {
        return {
          error: `[${found.product.name} (${found.option.name})] 판매 가용 재고가 부족합니다. (잔여: ${found.option.availableStock}개)`,
        }
      }
      resolvedItems.push({
        itemId: `ITEM-${Date.now().toString(36).toUpperCase()}-${generateNonce()}`,
        productId: found.product.id,
        optionId: found.option.optionId,
        skuId: found.option.optionId,
        name: found.product.name,
        option: found.option.name,
        quantity: qty,
        unitPrice: found.product.price,
        status: 'NORMAL',
      })
    }
    else {
      resolvedItems.push({
        itemId: `ITEM-${Date.now().toString(36).toUpperCase()}-${generateNonce()}`,
        productId: rawItem.productId || 'PRD-CUSTOM',
        optionId: targetOptionId || 'OPT-CUSTOM',
        skuId: targetOptionId || 'OPT-CUSTOM',
        name: rawItem.name || '현장 MD 상품',
        option: rawItem.option || '단품',
        quantity: qty,
        unitPrice: rawItem.unitPrice ?? 0,
        status: 'NORMAL',
      })
    }
  }

  db.seq += 1
  const nowIso = new Date().toISOString()
  const orderNumber = `A-${String(db.seq).padStart(3, '0')}`
  const orderId = `ord_${db.seq}_${Date.now().toString(36)}`
  const totalAmount = resolvedItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  )
  const pickupQrToken = `ONSITE-PICKUP|${orderId}|${orderNumber}|${generateNonce()}`

  // 2단계: 판매 가용 재고 -> 예약/대기 재고로 이동 (정산 합계 불변)
  for (const item of resolvedItems) {
    const found = findOptionInProducts(db.products, item.optionId)
    if (found) {
      found.option.availableStock -= item.quantity
      found.option.reservedStock += item.quantity
      appendInventoryLogInternal(db, {
        optionId: item.optionId,
        productLabel: `${found.product.name} (${found.option.name})`,
        orderNo: orderNumber,
        actionType: 'ORDER_RESERVED',
        qty: item.quantity,
        reason: '고객 주문 확정 (판매가용 → 예약·대기 이동)',
        staffId: 'SYSTEM-ORDER',
      })
    }
  }

  const order: PickupOrder = {
    orderId,
    orderNumber,
    customerName: input.customerName.trim() || db.currentUser.displayName,
    customerEmail: input.customerEmail?.trim() || db.currentUser.email,
    currency: 'KRW',
    totalAmount,
    status: 'READY',
    items: resolvedItems,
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
      customerEmail: order.customerEmail,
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

  // 예약·대기 재고 -> 수령 완료 재고로 이동 (정산 합계 불변)
  for (const item of target.items) {
    if (item.status !== 'NORMAL') continue
    item.status = 'PICKED_UP'
    const found = findOptionInProducts(db.products, item.optionId)
    if (found) {
      const movedQty = Math.min(found.option.reservedStock, item.quantity)
      found.option.reservedStock -= movedQty
      found.option.pickedUpStock += movedQty
      appendInventoryLogInternal(db, {
        optionId: item.optionId,
        productLabel: `${found.product.name} (${found.option.name})`,
        orderNo: target.orderNumber,
        actionType: 'PICKUP_COMPLETE',
        qty: movedQty,
        reason: 'QR 스캔 수령 확정 (예약·대기 → 수령완료 이동)',
        staffId,
      })
    }
  }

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
      customerEmail: target.customerEmail,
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

// WEB-04: 잔여 버퍼 -> 판매 가용 재고 전환
export function moveBufferToSalesInMockDb(
  optionId: string,
  qty = 1,
  staffId = 'STAFF-MGR-01',
): { success: boolean, message: string, option?: ProductOptionInventory, log?: InventoryLog } {
  const db = loadMockDb()
  const found = findOptionInProducts(db.products, optionId)
  if (!found) return { success: false, message: '상품 옵션을 찾을 수 없습니다.' }

  const amount = Math.max(1, Math.floor(qty))
  if (found.option.bufferStock < amount) {
    return { success: false, message: '전환할 교환 버퍼 재고가 부족합니다.' }
  }

  found.option.bufferStock -= amount
  found.option.availableStock += amount
  found.option.isForceSoldout = false

  const productLabel = `${found.product.name} (${found.option.name})`
  const log = appendInventoryLogInternal(db, {
    optionId,
    productLabel,
    actionType: 'BUFFER_TO_SALES',
    qty: amount,
    reason: '매니저 권한: 잔여 버퍼를 판매 가용 재고로 전환',
    staffId,
  })

  const nowIso = new Date().toISOString()
  const auditLog: AuditLogEntry = {
    id: `log_${Date.now().toString(36)}_${generateNonce()}`,
    timestampIso: nowIso,
    action: 'INVENTORY_ADJUSTED',
    actor: staffId,
    orderId: optionId,
    orderNumber: optionId,
    result: 'SUCCESS',
    summary: `버퍼 → 판매 전환 (${productLabel} +${amount}개)`,
    payload: {
      optionId,
      actionType: 'BUFFER_TO_SALES',
      qty: amount,
      availableStock: found.option.availableStock,
      bufferStock: found.option.bufferStock,
    },
  }

  db.auditLogs.unshift(auditLog)
  saveMockDb(db)

  publishRealtimeEvent({
    type: 'INVENTORY_CHANGED',
    optionId,
    auditLog,
    timestampIso: nowIso,
  })

  return {
    success: true,
    message: `${productLabel} 버퍼 ${amount}개를 판매 재고로 전환했습니다.`,
    option: { ...found.option },
    log,
  }
}

// WEB-04: 판매 가용 재고 -> 교환 버퍼 보충
export function moveSalesToBufferInMockDb(
  optionId: string,
  qty = 1,
  staffId = 'STAFF-MGR-01',
): { success: boolean, message: string, option?: ProductOptionInventory, log?: InventoryLog } {
  const db = loadMockDb()
  const found = findOptionInProducts(db.products, optionId)
  if (!found) return { success: false, message: '상품 옵션을 찾을 수 없습니다.' }

  const amount = Math.max(1, Math.floor(qty))
  if (found.option.availableStock < amount) {
    return { success: false, message: '보충할 판매 가용 재고가 부족합니다.' }
  }

  found.option.availableStock -= amount
  found.option.bufferStock += amount

  const productLabel = `${found.product.name} (${found.option.name})`
  const log = appendInventoryLogInternal(db, {
    optionId,
    productLabel,
    actionType: 'SALES_TO_BUFFER',
    qty: amount,
    reason: '매니저 권한: 판매 가용 재고를 교환 버퍼로 이동',
    staffId,
  })

  const nowIso = new Date().toISOString()
  const auditLog: AuditLogEntry = {
    id: `log_${Date.now().toString(36)}_${generateNonce()}`,
    timestampIso: nowIso,
    action: 'INVENTORY_ADJUSTED',
    actor: staffId,
    orderId: optionId,
    orderNumber: optionId,
    result: 'SUCCESS',
    summary: `판매 → 버퍼 보충 (${productLabel} +${amount}개)`,
    payload: {
      optionId,
      actionType: 'SALES_TO_BUFFER',
      qty: amount,
      availableStock: found.option.availableStock,
      bufferStock: found.option.bufferStock,
    },
  }

  db.auditLogs.unshift(auditLog)
  saveMockDb(db)

  publishRealtimeEvent({
    type: 'INVENTORY_CHANGED',
    optionId,
    auditLog,
    timestampIso: nowIso,
  })

  return {
    success: true,
    message: `${productLabel} 판매 재고 ${amount}개를 교환 버퍼로 이동했습니다.`,
    option: { ...found.option },
    log,
  }
}

// WEB-04: 원클릭 즉시 품절 / 판매 재개 토글
export function toggleForceSoldoutInMockDb(
  optionId: string,
  staffId = 'STAFF-MGR-01',
): { success: boolean, message: string, option?: ProductOptionInventory, log?: InventoryLog } {
  const db = loadMockDb()
  const found = findOptionInProducts(db.products, optionId)
  if (!found) return { success: false, message: '상품 옵션을 찾을 수 없습니다.' }

  found.option.isForceSoldout = !found.option.isForceSoldout
  const productLabel = `${found.product.name} (${found.option.name})`
  const stateLabel = found.option.isForceSoldout ? '강제 품절 전환' : '판매 노출 재개'

  const log = appendInventoryLogInternal(db, {
    optionId,
    productLabel,
    actionType: 'FORCE_SOLDOUT_TOGGLED',
    qty: 0,
    reason: `매니저 권한: 앱 노출 제어 (${stateLabel})`,
    staffId,
  })

  const nowIso = new Date().toISOString()
  const auditLog: AuditLogEntry = {
    id: `log_${Date.now().toString(36)}_${generateNonce()}`,
    timestampIso: nowIso,
    action: 'INVENTORY_ADJUSTED',
    actor: staffId,
    orderId: optionId,
    orderNumber: optionId,
    result: 'SUCCESS',
    summary: `앱 노출 제어 변경 (${productLabel} · ${stateLabel})`,
    payload: {
      optionId,
      isForceSoldout: found.option.isForceSoldout,
    },
  }

  db.auditLogs.unshift(auditLog)
  saveMockDb(db)

  publishRealtimeEvent({
    type: 'INVENTORY_CHANGED',
    optionId,
    auditLog,
    timestampIso: nowIso,
  })

  return {
    success: true,
    message: `${productLabel} 상태가 [${stateLabel}]로 변경되었습니다.`,
    option: { ...found.option },
    log,
  }
}

// WEB-05: 불량 1:1 교환 처리 (bufferStock -1, defectiveStock +1 / 판매 재고 무영향)
export function processDefectiveExchangeInMockDb(
  orderId: string,
  itemId: string,
  reason = '현장 불량 1:1 교환',
  staffId = 'STAFF-CS-01',
): {
  success: boolean
  message: string
  order?: PickupOrder
  option?: ProductOptionInventory
  log?: InventoryLog
} {
  const db = loadMockDb()
  const order = db.orders.find(o => o.orderId === orderId || o.orderNumber === orderId)
  if (!order) return { success: false, message: '주문을 찾을 수 없습니다.' }

  const item = order.items.find(i => i.itemId === itemId)
  if (!item) return { success: false, message: '주문 품목을 찾을 수 없습니다.' }

  if (item.status === 'EXCHANGED' || item.status === 'PARTIAL_CANCELED') {
    return { success: false, message: `이미 CS 처리된 품목입니다. (${item.status})` }
  }

  const found = findOptionInProducts(db.products, item.optionId)
  if (!found) return { success: false, message: '재고 옵션 정보를 찾을 수 없습니다.' }

  if (found.option.bufferStock < 1) {
    return {
      success: false,
      message: '교환용 버퍼 재고가 0개입니다. WEB-04에서 버퍼를 보충하거나 부분 환불을 진행하세요.',
    }
  }

  found.option.bufferStock -= 1
  found.option.defectiveStock += 1
  item.status = 'EXCHANGED'

  const productLabel = `${item.name} (${item.option})`
  const log = appendInventoryLogInternal(db, {
    optionId: item.optionId,
    productLabel,
    orderNo: order.orderNumber,
    actionType: 'DEFECTIVE_EXCHANGE',
    qty: 1,
    reason: reason.trim() || '현장 불량 1:1 교환',
    staffId,
  })

  const nowIso = new Date().toISOString()
  const auditLog: AuditLogEntry = {
    id: `log_${Date.now().toString(36)}_${generateNonce()}`,
    timestampIso: nowIso,
    action: 'DEFECTIVE_EXCHANGE',
    actor: staffId,
    orderId: order.orderId,
    orderNumber: order.orderNumber,
    result: 'SUCCESS',
    summary: `현장 불량 1:1 교환 완료 (${order.orderNumber} · ${productLabel}, 버퍼 -1 / 불량 +1)`,
    payload: {
      orderId: order.orderId,
      orderNumber: order.orderNumber,
      itemId: item.itemId,
      optionId: item.optionId,
      availableStock: found.option.availableStock,
      bufferStock: found.option.bufferStock,
      defectiveStock: found.option.defectiveStock,
      reason,
    },
  }

  db.auditLogs.unshift(auditLog)
  saveMockDb(db)

  publishRealtimeEvent({
    type: 'CS_PROCESSED',
    orderId: order.orderId,
    orderNumber: order.orderNumber,
    optionId: item.optionId,
    order: { ...order },
    auditLog,
    timestampIso: nowIso,
  })

  return {
    success: true,
    message: `${order.orderNumber} · ${productLabel} 불량 1:1 교환 완료 (판매 재고 무영향)`,
    order: { ...order },
    option: { ...found.option },
    log,
  }
}

// WEB-05: 품목 부분 환불 처리 (픽업 전: 예약→판매 원복 / 수령 후: 수령→불량 회수)
export function processPartialRefundInMockDb(
  orderId: string,
  itemId: string,
  reason = '현장 CS 부분 환불',
  staffId = 'STAFF-CS-01',
): {
  success: boolean
  message: string
  order?: PickupOrder
  option?: ProductOptionInventory
  log?: InventoryLog
} {
  const db = loadMockDb()
  const order = db.orders.find(o => o.orderId === orderId || o.orderNumber === orderId)
  if (!order) return { success: false, message: '주문을 찾을 수 없습니다.' }

  const item = order.items.find(i => i.itemId === itemId)
  if (!item) return { success: false, message: '주문 품목을 찾을 수 없습니다.' }

  if (item.status === 'PARTIAL_CANCELED') {
    return { success: false, message: '이미 부분 환불 완료된 품목입니다.' }
  }

  const found = findOptionInProducts(db.products, item.optionId)
  if (!found) return { success: false, message: '재고 옵션 정보를 찾을 수 없습니다.' }

  const refundAmount = item.unitPrice * item.quantity
  let stockRuleNote = ''

  if (item.status === 'NORMAL') {
    const movedQty = Math.min(found.option.reservedStock, item.quantity)
    found.option.reservedStock -= movedQty
    found.option.availableStock += movedQty
    stockRuleNote = '픽업 전 취소: 예약 → 판매가용 원복'
  }
  else {
    // PICKED_UP 또는 EXCHANGED 상태의 환불은 재판매 불가하므로 불량 회수로 누적
    const movedQty = Math.min(found.option.pickedUpStock, item.quantity)
    found.option.pickedUpStock -= movedQty
    found.option.defectiveStock += movedQty
    stockRuleNote = '수령 후 환불: 수령완료 → 불량회수 이동'
  }

  item.status = 'PARTIAL_CANCELED'
  if (order.items.every(i => i.status === 'PARTIAL_CANCELED')) {
    order.status = 'CANCELLED'
    order.qrExpired = true
  }

  const productLabel = `${item.name} (${item.option})`
  const log = appendInventoryLogInternal(db, {
    optionId: item.optionId,
    productLabel,
    orderNo: order.orderNumber,
    actionType: 'PARTIAL_REFUND',
    qty: item.quantity,
    reason: `PG 부분 환불 (-₩${refundAmount.toLocaleString()}) · ${stockRuleNote} · ${reason.trim() || '현장 CS'}`,
    staffId,
  })

  const nowIso = new Date().toISOString()
  const auditLog: AuditLogEntry = {
    id: `log_${Date.now().toString(36)}_${generateNonce()}`,
    timestampIso: nowIso,
    action: 'PARTIAL_REFUND',
    actor: staffId,
    orderId: order.orderId,
    orderNumber: order.orderNumber,
    result: 'SUCCESS',
    summary: `PG 부분 환불 완료 (${order.orderNumber} · ${productLabel}, -₩${refundAmount.toLocaleString()})`,
    payload: {
      orderId: order.orderId,
      orderNumber: order.orderNumber,
      itemId: item.itemId,
      optionId: item.optionId,
      refundAmount,
      stockRuleNote,
      reason,
    },
  }

  db.auditLogs.unshift(auditLog)
  saveMockDb(db)

  publishRealtimeEvent({
    type: 'CS_PROCESSED',
    orderId: order.orderId,
    orderNumber: order.orderNumber,
    optionId: item.optionId,
    order: { ...order },
    auditLog,
    timestampIso: nowIso,
  })

  return {
    success: true,
    message: `${order.orderNumber} · ${productLabel} 부분 환불 완료 (-₩${refundAmount.toLocaleString()})`,
    order: { ...order },
    option: { ...found.option },
    log,
  }
}

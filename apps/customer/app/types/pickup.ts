export type LockedCurrency = 'KRW' | 'USD' | 'EUR'

export type AuthProvider = 'GOOGLE' | 'APPLE' | 'KAKAO' | 'EMAIL_OTP'
export type LocaleCode = 'ko' | 'en' | 'ja' | 'zh'

export type OrderStatus =
  | 'PAID'
  | 'PREPARING'
  | 'PACKING'
  | 'READY'
  | 'PICKED_UP'
  | 'CANCELLED'

export type OrderItemStatus = 'NORMAL' | 'PICKED_UP' | 'EXCHANGED' | 'PARTIAL_CANCELED'

export type InventoryActionType =
  | 'INITIAL_INBOUND'
  | 'ORDER_RESERVED'
  | 'PICKUP_COMPLETE'
  | 'DEFECTIVE_EXCHANGE'
  | 'PARTIAL_REFUND'
  | 'BUFFER_TO_SALES'
  | 'SALES_TO_BUFFER'
  | 'FORCE_SOLDOUT_TOGGLED'

export interface GlobalUser {
  id: string
  email: string
  displayName: string
  authProvider: AuthProvider
  locale: LocaleCode
  deviceUuid: string
}

export interface PurchasePass {
  isActive: boolean
  eventId: string
  expiresAt: number | null
}

export interface ProductOptionInventory {
  optionId: string
  name: string
  initialStock: number    // 최초 총 입고 수량
  availableStock: number  // 판매 가용 재고 (고객 앱 노출)
  reservedStock: number   // 장바구니 선점 + 결제 후 픽업 대기
  pickedUpStock: number   // 수령 확정 완료 누적
  bufferStock: number     // 교환 전용 예비 재고 (고객 앱 미노출)
  defectiveStock: number  // 회수된 불량품 누적
  isForceSoldout: boolean // WEB-04 원클릭 강제 품절
}

export interface Product {
  id: string
  category: string
  name: string
  price: number
  maxPerUser: number
  options: ProductOptionInventory[]
}

export interface OrderItem {
  itemId: string
  productId: string
  optionId: string
  skuId: string
  name: string
  option: string
  quantity: number
  unitPrice: number
  status: OrderItemStatus
}

export interface PickupOrder {
  orderId: string
  orderNumber: string
  customerName: string
  customerEmail: string
  currency: LockedCurrency
  totalAmount: number
  status: OrderStatus
  items: OrderItem[]
  pickupQrToken: string
  qrExpired: boolean
  createdAtIso: string
  pickedUpAtIso?: string
  processedByStaffId?: string
}

export interface InventoryLog {
  id: number
  optionId: string
  productLabel: string
  orderNo?: string
  actionType: InventoryActionType
  qty: number
  reason: string
  staffId: string
  createdAt: string
}

export interface AuditLogEntry {
  id: string
  timestampIso: string
  action:
    | 'ORDER_CREATED'
    | 'PICKUP_VERIFIED'
    | 'PICKUP_COMPLETED'
    | 'DUPLICATE_SCAN_BLOCKED'
    | 'INVENTORY_ADJUSTED'
    | 'DEFECTIVE_EXCHANGE'
    | 'PARTIAL_REFUND'
  actor: string
  orderId: string
  orderNumber: string
  result: 'SUCCESS' | 'DUPLICATE' | 'NOT_FOUND'
  summary: string
  payload: Record<string, unknown>
}

export interface PickupVerifyResponse {
  valid: boolean
  alreadyPickedUp: boolean
  message: string
  order?: PickupOrder
}

export interface PickupCompleteResponse {
  success: boolean
  alreadyPickedUp: boolean
  message: string
  order: PickupOrder
  auditLog: AuditLogEntry
}

export interface AdminDashboardResponse {
  summary: {
    totalOrders: number
    readyOrders: number
    pickedUpOrders: number
    completedRevenueKrw: number
  }
  orders: PickupOrder[]
  auditLogs: AuditLogEntry[]
}

export interface InventoryResponse {
  currentUser: GlobalUser
  purchasePass: PurchasePass
  products: Product[]
  inventoryLogs: InventoryLog[]
}

export interface InventoryMutationResponse {
  success: boolean
  message: string
  option?: ProductOptionInventory
  log?: InventoryLog
}

export interface CsActionResponse {
  success: boolean
  message: string
  order?: PickupOrder
  option?: ProductOptionInventory
  log?: InventoryLog
}

export interface RealtimeEvent {
  type:
    | 'ORDER_CREATED'
    | 'ORDER_STATUS_CHANGED'
    | 'AUDIT_LOG_ADDED'
    | 'INVENTORY_CHANGED'
    | 'CS_PROCESSED'
    | 'DB_RESET'
  orderId?: string
  orderNumber?: string
  optionId?: string
  status?: OrderStatus
  order?: PickupOrder
  auditLog?: AuditLogEntry
  timestampIso: string
}


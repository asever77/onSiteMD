export type LockedCurrency = 'KRW' | 'USD' | 'EUR'

export type OrderStatus =
  | 'PAID'
  | 'PACKING'
  | 'READY'
  | 'PICKED_UP'
  | 'CANCELLED'

export interface OrderItem {
  skuId: string
  name: string
  option: string
  quantity: number
  unitPrice: number
}

export interface PickupOrder {
  orderId: string
  orderNumber: string
  customerName: string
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

export interface AuditLogEntry {
  id: string
  timestampIso: string
  action: 'ORDER_CREATED' | 'PICKUP_VERIFIED' | 'PICKUP_COMPLETED' | 'DUPLICATE_SCAN_BLOCKED'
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

export interface RealtimeEvent {
  type: 'ORDER_CREATED' | 'ORDER_STATUS_CHANGED' | 'AUDIT_LOG_ADDED' | 'DB_RESET'
  orderId?: string
  orderNumber?: string
  status?: OrderStatus
  order?: PickupOrder
  auditLog?: AuditLogEntry
  timestampIso: string
}


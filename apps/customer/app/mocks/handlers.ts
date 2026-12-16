import { http, HttpResponse, delay } from 'msw'
import type {
  AdminDashboardResponse,
  CsActionResponse,
  InventoryMutationResponse,
  InventoryResponse,
  PickupCompleteResponse,
  PickupVerifyResponse,
} from '~/types/pickup'
import {
  completePickupInMockDb,
  createOrderInMockDb,
  findOrderByQrToken,
  loadMockDb,
  moveBufferToSalesInMockDb,
  moveSalesToBufferInMockDb,
  processDefectiveExchangeInMockDb,
  processPartialRefundInMockDb,
  recordDuplicateScanInMockDb,
  resetMockDb,
  toggleForceSoldoutInMockDb,
  type CreateOrderItemInput,
} from './db'

export const handlers = [
  // 1) 고객: 주문 확정 & 1회성 픽업 QR 자동 발급 (4단계 재고 선점 연동)
  http.post('/api/v1/orders/confirm', async ({ request }) => {
    await delay(120)
    const body = (await request.json().catch(() => ({}))) as {
      customerName?: string
      customerEmail?: string
      items?: CreateOrderItemInput[]
    }

    const items: CreateOrderItemInput[] =
      Array.isArray(body.items) && body.items.length > 0
        ? body.items
        : [
            {
              optionId: 'OPT-03-STD',
              skuId: 'OPT-03-STD',
              name: '스페셜 응원봉 Ver.2',
              option: '단품',
              quantity: 1,
              unitPrice: 45000,
            },
          ]

    const result = createOrderInMockDb({
      customerName: body.customerName ?? 'Minji Kim',
      customerEmail: body.customerEmail,
      items,
    })

    if (result.error || !result.order) {
      return HttpResponse.json(
        { message: result.error ?? '주문을 생성할 수 없습니다.' },
        { status: 409 },
      )
    }

    return HttpResponse.json({ order: result.order }, { status: 201 })
  }),

  // 2) 공통: 주문 목록 조회
  http.get('/api/v1/orders', async () => {
    const db = loadMockDb()
    return HttpResponse.json({ orders: db.orders })
  }),

  // 3) 고객: 단건 주문 상태 조회
  http.get('/api/v1/orders/:orderId', async ({ params }) => {
    const db = loadMockDb()
    const order = db.orders.find(o => o.orderId === params.orderId)
    if (!order) {
      return HttpResponse.json({ message: '주문을 찾을 수 없습니다.' }, { status: 404 })
    }
    return HttpResponse.json({ order })
  }),

  // 4) 스태프: 카메라로 인식한 픽업 QR 검증
  http.post('/api/v1/staff/pickup/verify', async ({ request }) => {
    await delay(100)
    const body = (await request.json().catch(() => ({}))) as {
      pickupQrToken?: string
      staffId?: string
    }

    const token = body.pickupQrToken?.trim() ?? ''
    const staffId = body.staffId?.trim() || 'STAFF-BOOTH-01'

    if (!token) {
      return HttpResponse.json<PickupVerifyResponse>(
        {
          valid: false,
          alreadyPickedUp: false,
          message: 'QR 토큰이 비어 있습니다.',
        },
        { status: 400 },
      )
    }

    const order = findOrderByQrToken(token)
    if (!order) {
      return HttpResponse.json<PickupVerifyResponse>(
        {
          valid: false,
          alreadyPickedUp: false,
          message: `일치하는 주문 QR을 찾을 수 없습니다: ${token}`,
        },
        { status: 404 },
      )
    }

    if (order.status === 'CANCELLED') {
      return HttpResponse.json<PickupVerifyResponse>(
        {
          valid: false,
          alreadyPickedUp: false,
          message: `취소/환불 처리된 주문입니다. (${order.orderNumber})`,
          order,
        },
        { status: 409 },
      )
    }

    if (order.status === 'PICKED_UP') {
      recordDuplicateScanInMockDb(order, staffId)
      return HttpResponse.json<PickupVerifyResponse>({
        valid: false,
        alreadyPickedUp: true,
        message: `이미 수령 완료된 QR입니다! (주문 ${order.orderNumber})`,
        order,
      })
    }

    return HttpResponse.json<PickupVerifyResponse>({
      valid: true,
      alreadyPickedUp: false,
      message: `유효한 픽업 QR 확인 완료 (${order.orderNumber})`,
      order,
    })
  }),

  // 5) 스태프: 수령 완료 확정 -> 예약 재고 → 수령완료 이동 + 고객/관리자 전파
  http.post('/api/v1/staff/pickup/:orderId/complete', async ({ params, request }) => {
    await delay(120)
    const body = (await request.json().catch(() => ({}))) as {
      staffId?: string
    }
    const staffId = body.staffId?.trim() || 'STAFF-BOOTH-01'
    const orderId = String(params.orderId ?? '')

    const result = completePickupInMockDb(orderId, staffId)
    if (!result) {
      return HttpResponse.json({ message: '주문을 찾을 수 없습니다.' }, { status: 404 })
    }

    if (result.alreadyPickedUp) {
      return HttpResponse.json<PickupCompleteResponse>(
        {
          success: false,
          alreadyPickedUp: true,
          message: `이미 수령 완료된 주문입니다 (${result.order.orderNumber})`,
          order: result.order,
          auditLog: result.auditLog,
        },
        { status: 409 },
      )
    }

    return HttpResponse.json<PickupCompleteResponse>({
      success: true,
      alreadyPickedUp: false,
      message: `수령 완료 처리되었습니다 (${result.order.orderNumber})`,
      order: result.order,
      auditLog: result.auditLog,
    })
  }),

  // 6) 관리자: 대시보드 집계 + 전체 주문 + 감사 로그 조회
  http.get('/api/v1/admin/dashboard', async () => {
    const db = loadMockDb()
    const readyOrders = db.orders.filter(
      o => o.status === 'READY' || o.status === 'PAID' || o.status === 'PACKING' || o.status === 'PREPARING',
    ).length
    const pickedUpOrders = db.orders.filter(o => o.status === 'PICKED_UP').length
    const completedRevenueKrw = db.orders
      .filter(o => o.status === 'PICKED_UP')
      .reduce((sum, o) => sum + o.totalAmount, 0)

    const response: AdminDashboardResponse = {
      summary: {
        totalOrders: db.orders.length,
        readyOrders,
        pickedUpOrders,
        completedRevenueKrw,
      },
      orders: db.orders,
      auditLogs: db.auditLogs,
    }
    return HttpResponse.json(response)
  }),

  // 7) WEB-04: 4단계 재고 현황 및 감사 로그 조회
  http.get('/api/v1/inventory', async () => {
    const db = loadMockDb()
    const response: InventoryResponse = {
      currentUser: db.currentUser,
      purchasePass: db.purchasePass,
      products: db.products,
      inventoryLogs: db.inventoryLogs,
    }
    return HttpResponse.json(response)
  }),

  // 8) WEB-04: 잔여 버퍼 -> 판매 재고 전환
  http.post('/api/v1/inventory/:optionId/buffer-to-sales', async ({ params, request }) => {
    await delay(80)
    const body = (await request.json().catch(() => ({}))) as {
      qty?: number
      staffId?: string
    }
    const result = moveBufferToSalesInMockDb(
      String(params.optionId ?? ''),
      body.qty ?? 1,
      body.staffId ?? 'STAFF-MGR-01',
    )
    return HttpResponse.json<InventoryMutationResponse>(result, {
      status: result.success ? 200 : 409,
    })
  }),

  // 9) WEB-04: 판매 재고 -> 교환 버퍼 보충
  http.post('/api/v1/inventory/:optionId/sales-to-buffer', async ({ params, request }) => {
    await delay(80)
    const body = (await request.json().catch(() => ({}))) as {
      qty?: number
      staffId?: string
    }
    const result = moveSalesToBufferInMockDb(
      String(params.optionId ?? ''),
      body.qty ?? 1,
      body.staffId ?? 'STAFF-MGR-01',
    )
    return HttpResponse.json<InventoryMutationResponse>(result, {
      status: result.success ? 200 : 409,
    })
  }),

  // 10) WEB-04: 원클릭 즉시 품절 / 판매 재개 토글
  http.post('/api/v1/inventory/:optionId/toggle-soldout', async ({ params, request }) => {
    await delay(80)
    const body = (await request.json().catch(() => ({}))) as {
      staffId?: string
    }
    const result = toggleForceSoldoutInMockDb(
      String(params.optionId ?? ''),
      body.staffId ?? 'STAFF-MGR-01',
    )
    return HttpResponse.json<InventoryMutationResponse>(result, {
      status: result.success ? 200 : 404,
    })
  }),

  // 11) WEB-05: 현장 불량 1:1 교환 (버퍼 -1, 불량 +1 / 판매 재고 무영향)
  http.post('/api/v1/cs/orders/:orderId/items/:itemId/exchange', async ({ params, request }) => {
    await delay(100)
    const body = (await request.json().catch(() => ({}))) as {
      reason?: string
      staffId?: string
    }
    const result = processDefectiveExchangeInMockDb(
      String(params.orderId ?? ''),
      String(params.itemId ?? ''),
      body.reason,
      body.staffId ?? 'STAFF-CS-01',
    )
    return HttpResponse.json<CsActionResponse>(result, {
      status: result.success ? 200 : 409,
    })
  }),

  // 12) WEB-05: 품목 부분 환불 처리 (PG 부분 취소 연동 자리)
  http.post('/api/v1/cs/orders/:orderId/items/:itemId/refund', async ({ params, request }) => {
    await delay(100)
    const body = (await request.json().catch(() => ({}))) as {
      reason?: string
      staffId?: string
    }
    const result = processPartialRefundInMockDb(
      String(params.orderId ?? ''),
      String(params.itemId ?? ''),
      body.reason,
      body.staffId ?? 'STAFF-CS-01',
    )
    return HttpResponse.json<CsActionResponse>(result, {
      status: result.success ? 200 : 409,
    })
  }),

  // 13) 개발/테스트용 Mock DB 초기화
  http.post('/api/v1/dev/reset', async () => {
    resetMockDb()
    return HttpResponse.json({ ok: true })
  }),
]

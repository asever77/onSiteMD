<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ensureMswReady } from '~/mocks/browser'
import type {
  CsActionResponse,
  InventoryLog,
  InventoryResponse,
  OrderItem,
  PickupOrder,
  Product,
  ProductOptionInventory,
} from '~/types/pickup'

const searchQuery = ref('A-042')
const csReason = ref('현장 검수 중 점등/외관 불량 확인')
const staffId = ref('STAFF-CS-01')

const orders = ref<PickupOrder[]>([])
const products = ref<Product[]>([])
const inventoryLogs = ref<InventoryLog[]>([])
const busyItemKey = ref<string | null>(null)
const notice = ref<{ type: 'success' | 'error', text: string } | null>(null)

const matchedOrders = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return orders.value
  return orders.value.filter(
    o =>
      o.orderNumber.toLowerCase().includes(q)
      || o.customerEmail.toLowerCase().includes(q)
      || o.customerName.toLowerCase().includes(q),
  )
})

const csLogs = computed(() => {
  return inventoryLogs.value.filter(
    log => log.actionType === 'DEFECTIVE_EXCHANGE' || log.actionType === 'PARTIAL_REFUND',
  )
})

function getOptionInventory(optionId: string): ProductOptionInventory | null {
  for (const product of products.value) {
    const found = product.options.find(o => o.optionId === optionId)
    if (found) return found
  }
  return null
}

async function fetchData() {
  await ensureMswReady()
  const [ordersRes, invRes] = await Promise.all([
    fetch('/api/v1/orders'),
    fetch('/api/v1/inventory'),
  ])

  if (ordersRes.ok && (ordersRes.headers.get('content-type') || '').includes('application/json')) {
    const data = (await ordersRes.json()) as { orders: PickupOrder[] }
    orders.value = data.orders
  }
  if (invRes.ok && (invRes.headers.get('content-type') || '').includes('application/json')) {
    const data = (await invRes.json()) as InventoryResponse
    products.value = data.products
    inventoryLogs.value = data.inventoryLogs
  }
}

// 1. 불량 1:1 교환 처리 (bufferStock -1, defectiveStock +1 / 판매 재고 무영향)
async function handleDefectiveExchange(order: PickupOrder, item: OrderItem) {
  const key = `${order.orderId}:${item.itemId}`
  if (busyItemKey.value) return
  busyItemKey.value = key
  notice.value = null

  try {
    await ensureMswReady()
    const res = await fetch(
      `/api/v1/cs/orders/${encodeURIComponent(order.orderId)}/items/${encodeURIComponent(item.itemId)}/exchange`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reason: csReason.value,
          staffId: staffId.value,
        }),
      },
    )
    const data = (await res.json()) as CsActionResponse
    notice.value = { type: data.success ? 'success' : 'error', text: data.message }
    await fetchData()
  }
  finally {
    busyItemKey.value = null
  }
}

// 2. 품목 부분 환불 처리 (PG 부분 취소 연동 자리)
async function handlePartialRefund(order: PickupOrder, item: OrderItem) {
  const key = `${order.orderId}:${item.itemId}`
  if (busyItemKey.value) return
  busyItemKey.value = key
  notice.value = null

  try {
    await ensureMswReady()
    const res = await fetch(
      `/api/v1/cs/orders/${encodeURIComponent(order.orderId)}/items/${encodeURIComponent(item.itemId)}/refund`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reason: csReason.value,
          staffId: staffId.value,
        }),
      },
    )
    const data = (await res.json()) as CsActionResponse
    notice.value = { type: data.success ? 'success' : 'error', text: data.message }
    await fetchData()
  }
  finally {
    busyItemKey.value = null
  }
}

useRealtimeSync(async () => {
  await fetchData()
})

onMounted(() => {
  fetchData()
})
</script>

<template>
  <div class="mx-auto max-w-4xl space-y-6 py-2">
    <header class="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
      <div>
        <h1 class="text-xl font-bold">WEB-05 · 현장 CS (불량 1:1 교환 / 부분 취소)</h1>
        <p class="mt-0.5 text-sm text-muted-foreground">
          주문번호 또는 구매자 이메일·이름으로 조회하여 교환 버퍼를 차감하거나 부분 환불을 처리합니다.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <label class="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>CS 담당</span>
          <input
            v-model="staffId"
            type="text"
            class="w-28 rounded border bg-background px-2 py-1 text-xs text-foreground"
          >
        </label>
        <NuxtLink to="/web/inventory" class="rounded border px-3 py-1.5 text-xs font-medium hover:bg-muted">
          ← WEB-04 재고 관제로 이동
        </NuxtLink>
      </div>
    </header>

    <!-- 주문 검색 및 사유 입력 -->
    <div class="grid grid-cols-1 gap-3 rounded-lg border bg-muted/40 p-4 md:grid-cols-2">
      <div>
        <div class="mb-1 flex items-center justify-between">
          <label class="block text-xs font-semibold">주문번호 / 이메일 / 영문명 검색</label>
          <div class="flex gap-1.5 text-[11px]">
            <button type="button" class="text-blue-600 underline" @click="searchQuery = 'A-042'">
              #A-042
            </button>
            <button type="button" class="text-blue-600 underline" @click="searchQuery = 'A-045'">
              #A-045
            </button>
            <button type="button" class="text-muted-foreground underline" @click="searchQuery = ''">
              전체보기
            </button>
          </div>
        </div>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="예: A-042 또는 alex.tanaka@example.com"
          class="w-full rounded border bg-background px-3 py-2 text-sm"
        >
      </div>
      <div>
        <label class="mb-1 block text-xs font-semibold">CS 처리 사유 (감사 로그 기록용)</label>
        <input
          v-model="csReason"
          type="text"
          class="w-full rounded border bg-background px-3 py-2 text-sm"
        >
      </div>
    </div>

    <!-- 처리 결과 배너 -->
    <div
      v-if="notice"
      class="rounded-lg border px-4 py-2.5 text-sm font-medium"
      :class="
        notice.type === 'success'
          ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
          : 'border-red-300 bg-red-50 text-red-900'
      "
    >
      {{ notice.text }}
    </div>

    <!-- 조회된 주문 카드 -->
    <div v-if="matchedOrders.length === 0" class="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
      검색 조건과 일치하는 주문이 없습니다.
    </div>

    <div v-for="order in matchedOrders" :key="order.orderId" class="space-y-3 rounded-lg border p-4">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b pb-2.5">
        <div>
          <span class="mr-2 font-mono text-lg font-bold">#{{ order.orderNumber }}</span>
          <span class="text-sm font-medium">{{ order.customerName }}</span>
          <span class="ml-2 text-xs text-muted-foreground">({{ order.customerEmail }})</span>
        </div>
        <span
          class="rounded px-2 py-0.5 text-xs font-semibold"
          :class="{
            'bg-emerald-100 text-emerald-800': order.status === 'PICKED_UP',
            'bg-amber-100 text-amber-800': order.status === 'READY',
            'bg-red-100 text-red-800': order.status === 'CANCELLED',
            'bg-muted text-foreground': order.status !== 'PICKED_UP' && order.status !== 'READY' && order.status !== 'CANCELLED',
          }"
        >
          {{ order.status }}
        </span>
      </div>

      <!-- 주문 품목 리스트 -->
      <div
        v-for="item in order.items"
        :key="item.itemId"
        class="flex flex-col justify-between gap-3 rounded-lg bg-muted/40 p-3 md:flex-row md:items-center"
      >
        <div>
          <div class="text-sm font-medium">
            {{ item.name }} ({{ item.option }}) × {{ item.quantity }}
            <span
              class="ml-2 rounded px-1.5 py-0.5 text-[11px] font-bold"
              :class="{
                'bg-purple-100 text-purple-800': item.status === 'EXCHANGED',
                'bg-red-100 text-red-800': item.status === 'PARTIAL_CANCELED',
                'bg-blue-100 text-blue-800': item.status === 'NORMAL' || item.status === 'PICKED_UP',
              }"
            >
              {{ item.status }}
            </span>
          </div>
          <div class="mt-1 text-xs text-muted-foreground">
            결제금액: ₩{{ (item.unitPrice * item.quantity).toLocaleString() }} ·
            판매가용:
            <strong class="text-blue-700">{{ getOptionInventory(item.optionId)?.availableStock ?? '-' }}개</strong> ·
            현재 교환 버퍼 잔여:
            <strong
              :class="(getOptionInventory(item.optionId)?.bufferStock ?? 0) > 0 ? 'text-purple-700' : 'text-red-600'"
            >
              {{ getOptionInventory(item.optionId)?.bufferStock ?? 0 }}개
            </strong>
          </div>

          <!-- 버퍼 0개일 때 자동 분기 안내 -->
          <p
            v-if="(getOptionInventory(item.optionId)?.bufferStock ?? 0) === 0 && item.status !== 'PARTIAL_CANCELED' && item.status !== 'EXCHANGED'"
            class="mt-1 text-xs font-medium text-red-600"
          >
            ※ 교환 버퍼가 소진되었습니다. WEB-04에서 버퍼를 보충하거나 아래 [품목 부분 환불]을 진행하세요.
          </p>
        </div>

        <div class="flex shrink-0 items-center gap-2">
          <button
            type="button"
            class="rounded bg-purple-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-purple-700 disabled:bg-muted disabled:text-muted-foreground"
            :disabled="
              busyItemKey === `${order.orderId}:${item.itemId}`
                || item.status === 'EXCHANGED'
                || item.status === 'PARTIAL_CANCELED'
                || (getOptionInventory(item.optionId)?.bufferStock ?? 0) < 1
            "
            @click="handleDefectiveExchange(order, item)"
          >
            불량 1:1 교환 (버퍼 -1)
          </button>
          <button
            type="button"
            class="rounded bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 disabled:bg-muted disabled:text-muted-foreground"
            :disabled="
              busyItemKey === `${order.orderId}:${item.itemId}`
                || item.status === 'PARTIAL_CANCELED'
            "
            @click="handlePartialRefund(order, item)"
          >
            품목 부분 환불
          </button>
        </div>
      </div>
    </div>

    <!-- 최근 CS 처리 이력 -->
    <section v-if="csLogs.length > 0" class="space-y-2">
      <h2 class="text-sm font-bold">최근 CS 처리 로그</h2>
      <ul class="divide-y rounded-lg border text-xs">
        <li v-for="log in csLogs.slice(0, 10)" :key="log.id" class="flex flex-wrap justify-between gap-2 p-2.5">
          <div>
            <span class="mr-2 font-mono text-muted-foreground">[{{ log.createdAt }}]</span>
            <span class="mr-2 font-semibold">{{ log.actionType }}</span>
            <span>{{ log.productLabel }}</span>
            <span v-if="log.orderNo" class="ml-2 font-mono text-blue-600">#{{ log.orderNo }}</span>
            <span class="ml-2 text-muted-foreground">- {{ log.reason }}</span>
          </div>
          <span class="font-mono text-muted-foreground">{{ log.staffId }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>


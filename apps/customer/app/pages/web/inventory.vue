<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ensureMswReady } from '~/mocks/browser'
import type {
  InventoryLog,
  InventoryMutationResponse,
  InventoryResponse,
  Product,
  ProductOptionInventory,
} from '~/types/pickup'

const products = ref<Product[]>([])
const inventoryLogs = ref<InventoryLog[]>([])
const staffId = ref('STAFF-MGR-01')
const busyOptionId = ref<string | null>(null)
const notice = ref<{ type: 'success' | 'error', text: string } | null>(null)
const lastUpdated = ref('-')

const totals = computed(() => {
  return products.value.flatMap(p => p.options).reduce(
    (acc, opt) => {
      acc.initial += opt.initialStock
      acc.available += opt.availableStock
      acc.reserved += opt.reservedStock
      acc.pickedUp += opt.pickedUpStock
      acc.buffer += opt.bufferStock
      acc.defective += opt.defectiveStock
      return acc
    },
    { initial: 0, available: 0, reserved: 0, pickedUp: 0, buffer: 0, defective: 0 },
  )
})

// 정산 공식 검증: (판매가용 + 예약대기 + 수령완료 + 버퍼 + 불량회수) === 최초입고
function isBalanced(opt: ProductOptionInventory): boolean {
  const sum =
    opt.availableStock
    + opt.reservedStock
    + opt.pickedUpStock
    + opt.bufferStock
    + opt.defectiveStock
  return sum === opt.initialStock
}

async function fetchInventory() {
  await ensureMswReady()
  const res = await fetch('/api/v1/inventory')
  if (!res.ok || !(res.headers.get('content-type') || '').includes('application/json')) return
  const data = (await res.json()) as InventoryResponse
  products.value = data.products
  inventoryLogs.value = data.inventoryLogs
  lastUpdated.value = new Date().toLocaleTimeString('ko-KR', { hour12: false })
}

async function moveBufferToSales(opt: ProductOptionInventory, qty = 1) {
  if (opt.bufferStock < qty || busyOptionId.value) return
  busyOptionId.value = opt.optionId
  notice.value = null
  try {
    await ensureMswReady()
    const res = await fetch(`/api/v1/inventory/${encodeURIComponent(opt.optionId)}/buffer-to-sales`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ qty, staffId: staffId.value }),
    })
    const data = (await res.json()) as InventoryMutationResponse
    notice.value = { type: data.success ? 'success' : 'error', text: data.message }
    await fetchInventory()
  }
  finally {
    busyOptionId.value = null
  }
}

async function moveSalesToBuffer(opt: ProductOptionInventory, qty = 1) {
  if (opt.availableStock < qty || busyOptionId.value) return
  busyOptionId.value = opt.optionId
  notice.value = null
  try {
    await ensureMswReady()
    const res = await fetch(`/api/v1/inventory/${encodeURIComponent(opt.optionId)}/sales-to-buffer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ qty, staffId: staffId.value }),
    })
    const data = (await res.json()) as InventoryMutationResponse
    notice.value = { type: data.success ? 'success' : 'error', text: data.message }
    await fetchInventory()
  }
  finally {
    busyOptionId.value = null
  }
}

async function toggleForceSoldout(opt: ProductOptionInventory) {
  if (busyOptionId.value) return
  busyOptionId.value = opt.optionId
  notice.value = null
  try {
    await ensureMswReady()
    const res = await fetch(`/api/v1/inventory/${encodeURIComponent(opt.optionId)}/toggle-soldout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ staffId: staffId.value }),
    })
    const data = (await res.json()) as InventoryMutationResponse
    notice.value = { type: data.success ? 'success' : 'error', text: data.message }
    await fetchInventory()
  }
  finally {
    busyOptionId.value = null
  }
}

async function handleResetDb() {
  await ensureMswReady()
  await fetch('/api/v1/dev/reset', { method: 'POST' })
  notice.value = { type: 'success', text: 'Mock DB를 초기 시드 상태로 복원했습니다.' }
  await fetchInventory()
}

useRealtimeSync(async () => {
  await fetchInventory()
})

onMounted(() => {
  fetchInventory()
})
</script>

<template>
  <div class="mx-auto max-w-6xl space-y-6 py-2">
    <header class="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
      <div>
        <div class="flex items-center gap-2">
          <h1 class="text-xl font-bold">WEB-04 · 4단계 재고 관제 및 버퍼 전환</h1>
          <span class="rounded border px-2 py-0.5 text-[11px] text-muted-foreground">
            갱신: {{ lastUpdated }}
          </span>
        </div>
        <p class="mt-0.5 text-sm text-muted-foreground">
          판매용 재고와 교환용 버퍼(고객 앱 미노출)를 분리 관리하며, 고객 주문·스태프 픽업·CS 처리와 실시간 동기화됩니다.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <label class="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>담당자</span>
          <input
            v-model="staffId"
            type="text"
            class="w-32 rounded border bg-background px-2 py-1 text-xs text-foreground"
          >
        </label>
        <button
          type="button"
          class="rounded border px-3 py-1.5 text-xs font-medium hover:bg-muted"
          @click="handleResetDb"
        >
          Mock DB 초기화
        </button>
        <NuxtLink
          to="/web/cs-refund"
          class="rounded bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90"
        >
          WEB-05 CS 교환 화면 이동 →
        </NuxtLink>
      </div>
    </header>

    <!-- 4단계 재고 합계 요약 카드 -->
    <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
      <div class="rounded-lg border p-3">
        <div class="text-[11px] text-muted-foreground">최초 총 입고</div>
        <div class="mt-0.5 font-mono text-lg font-bold">{{ totals.initial }}</div>
      </div>
      <div class="rounded-lg border p-3">
        <div class="text-[11px] text-blue-700">① 판매가용 (앱 노출)</div>
        <div class="mt-0.5 font-mono text-lg font-bold text-blue-700">{{ totals.available }}</div>
      </div>
      <div class="rounded-lg border p-3">
        <div class="text-[11px] text-amber-700">② 예약·픽업대기</div>
        <div class="mt-0.5 font-mono text-lg font-bold text-amber-700">{{ totals.reserved }}</div>
      </div>
      <div class="rounded-lg border p-3">
        <div class="text-[11px] text-emerald-700">③ 수령완료</div>
        <div class="mt-0.5 font-mono text-lg font-bold text-emerald-700">{{ totals.pickedUp }}</div>
      </div>
      <div class="rounded-lg border p-3">
        <div class="text-[11px] text-purple-700">④ 교환버퍼 (앱 미노출)</div>
        <div class="mt-0.5 font-mono text-lg font-bold text-purple-700">{{ totals.buffer }}</div>
      </div>
      <div class="rounded-lg border p-3">
        <div class="text-[11px] text-red-700">불량회수 누적</div>
        <div class="mt-0.5 font-mono text-lg font-bold text-red-700">{{ totals.defective }}</div>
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

    <!-- 상품 옵션별 4단계 재고 현황 테이블 -->
    <div class="overflow-x-auto rounded-lg border">
      <table class="w-full text-left text-sm">
        <thead class="border-b bg-muted/60 text-xs">
          <tr>
            <th class="p-3">상품 / 옵션</th>
            <th class="p-3 text-right">최초입고</th>
            <th class="p-3 text-right text-blue-700">판매가용</th>
            <th class="p-3 text-right text-amber-700">예약·대기</th>
            <th class="p-3 text-right text-emerald-700">수령완료</th>
            <th class="p-3 text-right text-purple-700">교환버퍼</th>
            <th class="p-3 text-right text-red-700">불량회수</th>
            <th class="p-3 text-center">정산검증</th>
            <th class="p-3 text-center">버퍼 ↔ 판매 전환</th>
            <th class="p-3 text-center">앱 노출 제어</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="product in products" :key="product.id">
            <tr v-for="opt in product.options" :key="opt.optionId" class="border-b last:border-b-0">
              <td class="p-3">
                <div class="font-medium">
                  {{ product.name }}
                  <span class="text-muted-foreground">({{ opt.name }})</span>
                </div>
                <div class="font-mono text-[11px] text-muted-foreground">
                  {{ opt.optionId }} · ₩{{ product.price.toLocaleString() }}
                </div>
              </td>
              <td class="p-3 text-right font-mono">{{ opt.initialStock }}</td>
              <td class="p-3 text-right font-mono font-bold text-blue-700">{{ opt.availableStock }}</td>
              <td class="p-3 text-right font-mono text-amber-700">{{ opt.reservedStock }}</td>
              <td class="p-3 text-right font-mono text-emerald-700">{{ opt.pickedUpStock }}</td>
              <td class="p-3 text-right font-mono font-bold text-purple-700">{{ opt.bufferStock }}</td>
              <td class="p-3 text-right font-mono text-red-700">{{ opt.defectiveStock }}</td>
              <td class="p-3 text-center">
                <span
                  :class="isBalanced(opt) ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'"
                  class="rounded px-2 py-0.5 text-xs font-semibold"
                >
                  {{ isBalanced(opt) ? '일치' : '오차발생' }}
                </span>
              </td>
              <td class="p-3 text-center">
                <div class="inline-flex items-center gap-1">
                  <button
                    type="button"
                    class="rounded border px-2 py-1 text-xs hover:bg-muted disabled:opacity-40"
                    :disabled="opt.bufferStock < 1 || busyOptionId === opt.optionId"
                    @click="moveBufferToSales(opt, 1)"
                  >
                    버퍼→판매 (+1)
                  </button>
                  <button
                    type="button"
                    class="rounded border px-2 py-1 text-xs hover:bg-muted disabled:opacity-40"
                    :disabled="opt.availableStock < 1 || busyOptionId === opt.optionId"
                    @click="moveSalesToBuffer(opt, 1)"
                  >
                    판매→버퍼 (+1)
                  </button>
                </div>
              </td>
              <td class="p-3 text-center">
                <button
                  type="button"
                  :class="
                    opt.isForceSoldout
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  "
                  class="rounded px-2.5 py-1 text-xs font-medium disabled:opacity-50"
                  :disabled="busyOptionId === opt.optionId"
                  @click="toggleForceSoldout(opt)"
                >
                  {{ opt.isForceSoldout ? '강제 품절됨' : '판매중 (품절 전환)' }}
                </button>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>

    <!-- 실시간 감사 로그 -->
    <section class="space-y-2">
      <div class="flex items-center justify-between">
        <h2 class="text-base font-bold">재고 변동 감사 로그</h2>
        <span class="text-xs text-muted-foreground">총 {{ inventoryLogs.length }}건</span>
      </div>
      <ul class="divide-y rounded-lg border text-xs">
        <li
          v-for="log in inventoryLogs"
          :key="log.id"
          class="flex flex-wrap items-center justify-between gap-2 p-2.5"
        >
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="font-mono text-muted-foreground">[{{ log.createdAt }}]</span>
            <span
              class="rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold"
              :class="{
                'bg-purple-100 text-purple-800': log.actionType === 'DEFECTIVE_EXCHANGE' || log.actionType === 'SALES_TO_BUFFER',
                'bg-blue-100 text-blue-800': log.actionType === 'BUFFER_TO_SALES' || log.actionType === 'ORDER_RESERVED',
                'bg-emerald-100 text-emerald-800': log.actionType === 'PICKUP_COMPLETE',
                'bg-red-100 text-red-800': log.actionType === 'PARTIAL_REFUND' || log.actionType === 'FORCE_SOLDOUT_TOGGLED',
                'bg-muted text-foreground': log.actionType === 'INITIAL_INBOUND',
              }"
            >
              {{ log.actionType }}
            </span>
            <span class="font-medium">{{ log.productLabel }} ({{ log.qty }}개)</span>
            <span v-if="log.orderNo" class="font-mono font-semibold text-blue-600">#{{ log.orderNo }}</span>
            <span class="text-muted-foreground">- {{ log.reason }}</span>
          </div>
          <span class="font-mono text-muted-foreground">{{ log.staffId }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>


<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import QRCode from 'qrcode'
import { ensureMswReady } from '~/mocks/browser'
import { Button } from '~/components/ui/button'
import { Badge } from '~/components/ui/badge'
import { Input } from '~/components/ui/input'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '~/components/ui/card'
import type { InventoryResponse, PickupOrder, Product, ProductOptionInventory } from '~/types/pickup'

interface SelectableOption {
  productId: string
  optionId: string
  name: string
  option: string
  unitPrice: number
  availableStock: number
  isForceSoldout: boolean
}

const customerName = ref('Minji Kim')
const customerEmail = ref('minji.kim@example.com')
const products = ref<Product[]>([])
const selectedOptionIds = ref<string[]>(['OPT-03-STD'])
const loading = ref(false)
const orderError = ref<string | null>(null)
const activeOrder = ref<PickupOrder | null>(null)
const recentOrders = ref<PickupOrder[]>([])
const qrDataUrl = ref<string>('')
const copied = ref(false)
const completionNotice = ref<string | null>(null)

const selectableOptions = computed<SelectableOption[]>(() => {
  return products.value.flatMap(product =>
    product.options.map((opt: ProductOptionInventory) => ({
      productId: product.id,
      optionId: opt.optionId,
      name: product.name,
      option: opt.name,
      unitPrice: product.price,
      availableStock: opt.availableStock,
      isForceSoldout: opt.isForceSoldout,
    })),
  )
})

function isOptionSoldOut(opt: SelectableOption): boolean {
  return opt.isForceSoldout || opt.availableStock < 1
}

function toggleOption(opt: SelectableOption) {
  if (isOptionSoldOut(opt)) return
  if (selectedOptionIds.value.includes(opt.optionId)) {
    if (selectedOptionIds.value.length > 1) {
      selectedOptionIds.value = selectedOptionIds.value.filter(id => id !== opt.optionId)
    }
  }
  else {
    selectedOptionIds.value = [...selectedOptionIds.value, opt.optionId]
  }
}

function formatKst(iso?: string): string {
  if (!iso) return '-'
  return new Intl.DateTimeFormat('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date(iso)) + ' KST'
}

async function generateQrImage(token: string) {
  qrDataUrl.value = await QRCode.toDataURL(token, {
    width: 260,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#000000',
      light: '#FFFFFF',
    },
  })
}

watch(
  () => activeOrder.value?.pickupQrToken,
  async (token) => {
    if (token) {
      await generateQrImage(token)
    }
    else {
      qrDataUrl.value = ''
    }
  },
  { immediate: true },
)

async function fetchInventory() {
  await ensureMswReady()
  const res = await fetch('/api/v1/inventory')
  if (!res.ok || !(res.headers.get('content-type') || '').includes('application/json')) return
  const data = (await res.json()) as InventoryResponse
  products.value = data.products

  // 강제 품절 또는 품절로 전환된 옵션은 선택 목록에서 자동 해제
  const availableIds = new Set(
    selectableOptions.value.filter(o => !isOptionSoldOut(o)).map(o => o.optionId),
  )
  selectedOptionIds.value = selectedOptionIds.value.filter(id => availableIds.has(id))
  if (selectedOptionIds.value.length === 0) {
    const firstAvailable = selectableOptions.value.find(o => !isOptionSoldOut(o))
    if (firstAvailable) {
      selectedOptionIds.value = [firstAvailable.optionId]
    }
  }
}

async function fetchOrders() {
  await ensureMswReady()
  const res = await fetch('/api/v1/orders')
  if (!res.ok || !(res.headers.get('content-type') || '').includes('application/json')) return
  const data = (await res.json()) as { orders: PickupOrder[] }
  recentOrders.value = data.orders

  if (activeOrder.value) {
    const updated = data.orders.find(o => o.orderId === activeOrder.value?.orderId)
    if (updated) {
      activeOrder.value = updated
    }
    else {
      activeOrder.value = data.orders[0] ?? null
    }
  }
  else if (data.orders.length > 0) {
    activeOrder.value = data.orders[0] ?? null
  }
}

async function createOrderAndQr() {
  loading.value = true
  orderError.value = null
  completionNotice.value = null
  try {
    await ensureMswReady()
    const items = selectableOptions.value
      .filter(opt => selectedOptionIds.value.includes(opt.optionId))
      .map(opt => ({
        productId: opt.productId,
        optionId: opt.optionId,
        skuId: opt.optionId,
        name: opt.name,
        option: opt.option,
        quantity: 1,
        unitPrice: opt.unitPrice,
      }))

    if (items.length === 0) {
      orderError.value = '주문 가능한 상품을 1개 이상 선택해 주세요.'
      return
    }

    const res = await fetch('/api/v1/orders/confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName: customerName.value,
        customerEmail: customerEmail.value,
        items,
      }),
    })
    if (!(res.headers.get('content-type') || '').includes('application/json')) {
      throw new Error('MSW Mock 응답을 받지 못했습니다. 페이지를 새로고침(F5)해 주세요.')
    }
    const data = (await res.json()) as { order?: PickupOrder, message?: string }
    if (!res.ok || !data.order) {
      orderError.value = data.message || '주문 생성에 실패했습니다.'
      await fetchInventory()
      return
    }
    activeOrder.value = data.order
    await Promise.all([fetchOrders(), fetchInventory()])
  }
  catch (err) {
    orderError.value = err instanceof Error ? err.message : '주문 처리 중 오류가 발생했습니다.'
  }
  finally {
    loading.value = false
  }
}

async function copyToken() {
  if (!activeOrder.value) return
  await navigator.clipboard.writeText(activeOrder.value.pickupQrToken)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1500)
}

function downloadQrPng() {
  if (!qrDataUrl.value || !activeOrder.value) return
  const a = document.createElement('a')
  a.href = qrDataUrl.value
  a.download = `pickup-qr-${activeOrder.value.orderNumber}.png`
  a.click()
}

// 스태프 픽업 완료 · WEB-04 재고 변경 · WEB-05 CS 처리 시 실시간 반영
useRealtimeSync(async (event) => {
  if (event.type === 'DB_RESET') {
    activeOrder.value = null
    recentOrders.value = []
    completionNotice.value = null
    orderError.value = null
    await Promise.all([fetchOrders(), fetchInventory()])
    return
  }

  await Promise.all([fetchOrders(), fetchInventory()])

  if (
    event.type === 'ORDER_STATUS_CHANGED'
    && event.status === 'PICKED_UP'
    && event.order
  ) {
    if (!activeOrder.value || activeOrder.value.orderId === event.order.orderId) {
      activeOrder.value = event.order
    }
    completionNotice.value = `주문 ${event.order.orderNumber} 수령이 완료되었습니다! (${formatKst(event.order.pickedUpAtIso)} · 처리: ${event.order.processedByStaffId ?? '-'})`
  }
})

onMounted(() => {
  Promise.all([fetchOrders(), fetchInventory()])
})
</script>

<template>
  <Card class="h-full">
    <CardHeader>
      <div class="flex items-center justify-between gap-2">
        <div>
          <CardTitle class="text-lg">① 고객용 (Customer)</CardTitle>
          <CardDescription>판매 가용 재고 실시간 연동 · 1회성 픽업 QR 발급</CardDescription>
        </div>
        <Badge variant="outline">MSW: POST /orders/confirm</Badge>
      </div>
    </CardHeader>

    <CardContent class="space-y-4">
      <!-- 주문 생성 폼 -->
      <div class="space-y-3 rounded-lg border p-3">
        <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div class="space-y-1">
            <label class="text-xs font-medium text-muted-foreground">고객명 (글로벌 최소 정보)</label>
            <Input v-model="customerName" placeholder="영문명/고객명" class="h-8 text-xs" />
          </div>
          <div class="space-y-1">
            <label class="text-xs font-medium text-muted-foreground">이메일 (휴대폰 번호 미수집)</label>
            <Input v-model="customerEmail" placeholder="email@example.com" class="h-8 text-xs" />
          </div>
        </div>

        <div class="space-y-1.5">
          <div class="flex items-center justify-between text-xs text-muted-foreground">
            <span class="font-medium">MD 상품 선택 (판매 가용 재고만 노출 · 버퍼 비노출)</span>
          </div>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="opt in selectableOptions"
              :key="opt.optionId"
              type="button"
              :disabled="isOptionSoldOut(opt)"
              class="rounded border px-2.5 py-1.5 text-left text-xs transition disabled:cursor-not-allowed disabled:opacity-50"
              :class="
                isOptionSoldOut(opt)
                  ? 'border-red-200 bg-red-50 text-red-700 line-through'
                  : selectedOptionIds.includes(opt.optionId)
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background hover:bg-muted'
              "
              @click="toggleOption(opt)"
            >
              <div>{{ opt.name }} ({{ opt.option }}) · ₩{{ opt.unitPrice.toLocaleString() }}</div>
              <div class="text-[10px] opacity-80">
                {{ isOptionSoldOut(opt) ? '품절 (구매 불가)' : `잔여 ${opt.availableStock}개` }}
              </div>
            </button>
          </div>
        </div>

        <p v-if="orderError" class="rounded bg-destructive/10 p-2 text-xs font-medium text-destructive">
          {{ orderError }}
        </p>

        <Button :disabled="loading || selectedOptionIds.length === 0" class="w-full" @click="createOrderAndQr">
          {{ loading ? 'QR 발급 중...' : '주문 확정 & 픽업 QR 자동생성' }}
        </Button>
      </div>

      <!-- 실시간 수령 완료 메시지 배너 -->
      <div
        v-if="completionNotice || activeOrder?.status === 'PICKED_UP'"
        class="rounded-lg border-2 border-emerald-500 bg-emerald-50 p-3 text-emerald-900"
      >
        <div class="flex items-center gap-2 font-bold">
          <span>✅ 수령 완료 메시지 수신됨!</span>
          <Badge class="bg-emerald-600 text-white">PICKED_UP</Badge>
        </div>
        <p class="mt-1 text-sm">
          {{
            completionNotice
              || `주문 ${activeOrder?.orderNumber} 상품 수령이 완료되었습니다. (${formatKst(activeOrder?.pickedUpAtIso)})`
          }}
        </p>
      </div>

      <!-- 자동생성된 QR 코드 영역 -->
      <div v-if="activeOrder" class="space-y-3 rounded-lg border p-4 text-center">
        <div class="flex items-center justify-between text-sm">
          <span class="font-bold">주문번호: {{ activeOrder.orderNumber }}</span>
          <Badge :variant="activeOrder.status === 'PICKED_UP' ? 'secondary' : 'default'">
            {{
              activeOrder.status === 'PICKED_UP'
                ? '수령완료 (QR 만료)'
                : activeOrder.status === 'CANCELLED'
                  ? '취소/환불됨'
                  : '픽업대기 (스캔 가능)'
            }}
          </Badge>
        </div>

        <div class="relative mx-auto inline-block rounded-lg border bg-white p-3">
          <img
            v-if="qrDataUrl"
            :src="qrDataUrl"
            :alt="`Pickup QR ${activeOrder.orderNumber}`"
            class="h-52 w-52"
            :class="{ 'opacity-25 grayscale': activeOrder.qrExpired }"
          >
          <div
            v-if="activeOrder.qrExpired"
            class="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-black/15"
          >
            <span class="rounded bg-emerald-700 px-3 py-1 text-sm font-bold text-white shadow">
              {{ activeOrder.status === 'CANCELLED' ? '취소됨 · QR 만료' : '수령 완료 · QR 만료됨' }}
            </span>
          </div>
        </div>

        <div class="space-y-1 text-left text-xs">
          <div class="text-muted-foreground">
            구매자: {{ activeOrder.customerName }} ({{ activeOrder.customerEmail }})
          </div>
          <div class="text-muted-foreground">
            품목:
            {{ activeOrder.items.map(i => `${i.name}(${i.option}) x${i.quantity}`).join(', ') }}
            · ₩{{ activeOrder.totalAmount.toLocaleString() }}
          </div>
          <div class="break-all rounded bg-muted p-2 font-mono text-[11px]">
            {{ activeOrder.pickupQrToken }}
          </div>
        </div>

        <div class="flex gap-2">
          <Button variant="outline" size="sm" class="flex-1" @click="copyToken">
            {{ copied ? '토큰 복사됨!' : 'QR 토큰 복사' }}
          </Button>
          <Button variant="outline" size="sm" class="flex-1" @click="downloadQrPng">
            QR PNG 저장
          </Button>
        </div>
      </div>

      <div v-else class="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
        위 버튼을 눌러 주문을 생성하면 1회성 픽업 QR이 자동으로 발급됩니다.
      </div>

      <!-- 최근 발급 주문 전환 목록 -->
      <div v-if="recentOrders.length > 1" class="space-y-1.5">
        <div class="text-xs font-medium text-muted-foreground">발급된 주문 전환 (중복 스캔 테스트 가능)</div>
        <div class="flex flex-wrap gap-1.5">
          <Button
            v-for="order in recentOrders.slice(0, 6)"
            :key="order.orderId"
            size="sm"
            :variant="activeOrder?.orderId === order.orderId ? 'default' : 'outline'"
            class="h-7 text-xs"
            @click="activeOrder = order; completionNotice = null"
          >
            {{ order.orderNumber }} ({{ order.status === 'PICKED_UP' ? '완료' : order.status === 'CANCELLED' ? '취소' : '대기' }})
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
</template>

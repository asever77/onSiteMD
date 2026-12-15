<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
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
import type { OrderItem, PickupOrder } from '~/types/pickup'

const SAMPLE_PRODUCTS: OrderItem[] = [
  { skuId: 'MD-LS-01', name: '공식 응원봉 Ver.3', option: '단일', quantity: 1, unitPrice: 45000 },
  { skuId: 'MD-HD-02', name: '투어 후드집업', option: 'L', quantity: 1, unitPrice: 89000 },
  { skuId: 'MD-PC-03', name: '포토카드 세트', option: 'A타입', quantity: 1, unitPrice: 15000 },
]

const customerName = ref('김팬덤')
const selectedSkus = ref<string[]>(['MD-LS-01', 'MD-PC-03'])
const loading = ref(false)
const activeOrder = ref<PickupOrder | null>(null)
const recentOrders = ref<PickupOrder[]>([])
const qrDataUrl = ref<string>('')
const copied = ref(false)
const completionNotice = ref<string | null>(null)

function toggleProduct(skuId: string) {
  if (selectedSkus.value.includes(skuId)) {
    if (selectedSkus.value.length > 1) {
      selectedSkus.value = selectedSkus.value.filter(id => id !== skuId)
    }
  }
  else {
    selectedSkus.value = [...selectedSkus.value, skuId]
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
  completionNotice.value = null
  try {
    await ensureMswReady()
    const items = SAMPLE_PRODUCTS.filter(p => selectedSkus.value.includes(p.skuId))
    const res = await fetch('/api/v1/orders/confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName: customerName.value,
        items,
      }),
    })
    if (!(res.headers.get('content-type') || '').includes('application/json')) {
      throw new Error('MSW Mock 응답을 받지 못했습니다. 페이지를 새로고침(F5)해 주세요.')
    }
    const data = (await res.json()) as { order: PickupOrder }
    activeOrder.value = data.order
    await fetchOrders()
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

// 스태프가 QR 스캔 후 완료 처리하면 실시간으로 고객 화면에 완료 메시지 반영
useRealtimeSync(async (event) => {
  if (event.type === 'DB_RESET') {
    activeOrder.value = null
    recentOrders.value = []
    completionNotice.value = null
    return
  }

  await fetchOrders()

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
  fetchOrders()
})
</script>

<template>
  <Card class="h-full">
    <CardHeader>
      <div class="flex items-center justify-between gap-2">
        <div>
          <CardTitle class="text-lg">① 고객용 (Customer)</CardTitle>
          <CardDescription>주문 확정 시 1회성 픽업 QR 자동생성 · 수령 완료 실시간 수신</CardDescription>
        </div>
        <Badge variant="outline">MSW: POST /orders/confirm</Badge>
      </div>
    </CardHeader>

    <CardContent class="space-y-4">
      <!-- 주문 생성 폼 -->
      <div class="space-y-3 rounded-lg border p-3">
        <div class="flex items-center gap-2">
          <label class="w-16 shrink-0 text-sm font-medium">고객명</label>
          <Input v-model="customerName" placeholder="고객명 입력" class="h-8" />
        </div>

        <div class="space-y-1.5">
          <div class="text-xs font-medium text-muted-foreground">테스트 MD 상품 선택</div>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="item in SAMPLE_PRODUCTS"
              :key="item.skuId"
              type="button"
              class="rounded border px-2.5 py-1 text-xs transition"
              :class="
                selectedSkus.includes(item.skuId)
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background hover:bg-muted'
              "
              @click="toggleProduct(item.skuId)"
            >
              {{ item.name }} (₩{{ item.unitPrice.toLocaleString() }})
            </button>
          </div>
        </div>

        <Button :disabled="loading" class="w-full" @click="createOrderAndQr">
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
            {{ activeOrder.status === 'PICKED_UP' ? '수령완료 (QR 만료)' : '픽업대기 (스캔 가능)' }}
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
              수령 완료 · QR 만료됨
            </span>
          </div>
        </div>

        <div class="space-y-1 text-left text-xs">
          <div class="text-muted-foreground">
            품목:
            {{ activeOrder.items.map(i => `${i.name} x${i.quantity}`).join(', ') }}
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
            {{ order.orderNumber }} ({{ order.status === 'PICKED_UP' ? '완료' : '대기' }})
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
</template>


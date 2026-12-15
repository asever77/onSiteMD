<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { QrcodeCapture, QrcodeStream } from 'vue-qrcode-reader'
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
import type {
  PickupCompleteResponse,
  PickupOrder,
  PickupVerifyResponse,
} from '~/types/pickup'

interface DetectedCode {
  rawValue: string
}

const staffId = ref('STAFF-BOOTH-01')
const cameraActive = ref(false)
const cameraError = ref<string | null>(null)
const autoCompleteOnScan = ref(true)
const manualToken = ref('')
const processing = ref(false)

const pendingOrder = ref<PickupOrder | null>(null)
const recentOrders = ref<PickupOrder[]>([])

const lastResult = ref<{
  status: 'idle' | 'verified' | 'completed' | 'duplicate' | 'error'
  message: string
  scannedToken?: string
  order?: PickupOrder
  rawResponse?: unknown
}>({
  status: 'idle',
  message: '카메라를 켜거나 QR 토큰/이미지로 스캔을 시작하세요.',
})

let lastScannedToken = ''
let lastScannedAt = 0

function playBeep(type: 'success' | 'error') {
  if (typeof window === 'undefined') return
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new AudioCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.type = type === 'success' ? 'sine' : 'sawtooth'
    osc.frequency.value = type === 'success' ? 880 : 220
    gain.gain.value = 0.08
    osc.start()
    osc.stop(ctx.currentTime + (type === 'success' ? 0.14 : 0.35))
  }
  catch {
    // 브라우저 오디오 정책 차단 시 무시
  }
}

async function fetchOrders() {
  await ensureMswReady()
  const res = await fetch('/api/v1/orders')
  if (!res.ok || !(res.headers.get('content-type') || '').includes('application/json')) return
  const data = (await res.json()) as { orders: PickupOrder[] }
  recentOrders.value = data.orders
}

async function completeOrder(orderId: string) {
  processing.value = true
  try {
    await ensureMswReady()
    const res = await fetch(`/api/v1/staff/pickup/${encodeURIComponent(orderId)}/complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ staffId: staffId.value }),
    })
    const data = (await res.json()) as PickupCompleteResponse

    if (res.ok && data.success) {
      pendingOrder.value = null
      lastResult.value = {
        status: 'completed',
        message: `${data.message} → 고객 완료 알림 및 관리자 감사로그 전달 완료`,
        scannedToken: data.order.pickupQrToken,
        order: data.order,
        rawResponse: data,
      }
      playBeep('success')
    }
    else if (data.alreadyPickedUp) {
      pendingOrder.value = null
      lastResult.value = {
        status: 'duplicate',
        message: data.message,
        scannedToken: data.order?.pickupQrToken,
        order: data.order,
        rawResponse: data,
      }
      playBeep('error')
    }
    else {
      lastResult.value = {
        status: 'error',
        message: data.message || '수령 완료 처리 실패',
        rawResponse: data,
      }
      playBeep('error')
    }
    await fetchOrders()
  }
  finally {
    processing.value = false
  }
}

async function handleQrToken(token: string, fromCamera = false) {
  const trimmed = token.trim()
  if (!trimmed || processing.value) return

  // 카메라 연속 프레임 중복 호출 방지 (2초 쿨다운)
  const now = Date.now()
  if (fromCamera && trimmed === lastScannedToken && now - lastScannedAt < 2000) {
    return
  }
  lastScannedToken = trimmed
  lastScannedAt = now

  processing.value = true
  try {
    await ensureMswReady()
    const verifyRes = await fetch('/api/v1/staff/pickup/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        pickupQrToken: trimmed,
        staffId: staffId.value,
      }),
    })
    const verifyData = (await verifyRes.json()) as PickupVerifyResponse

    if (verifyData.alreadyPickedUp) {
      pendingOrder.value = null
      lastResult.value = {
        status: 'duplicate',
        message: `🚨 중복 수령 차단: ${verifyData.message}`,
        scannedToken: trimmed,
        order: verifyData.order,
        rawResponse: verifyData,
      }
      playBeep('error')
      await fetchOrders()
      return
    }

    if (!verifyRes.ok || !verifyData.valid || !verifyData.order) {
      pendingOrder.value = null
      lastResult.value = {
        status: 'error',
        message: verifyData.message || '유효하지 않은 QR 코드입니다.',
        scannedToken: trimmed,
        rawResponse: verifyData,
      }
      playBeep('error')
      return
    }

    if (autoCompleteOnScan.value) {
      processing.value = false
      await completeOrder(verifyData.order.orderId)
      return
    }

    pendingOrder.value = verifyData.order
    lastResult.value = {
      status: 'verified',
      message: `${verifyData.message} — 품목 대조 후 [수령 완료 확정] 버튼을 누르세요.`,
      scannedToken: trimmed,
      order: verifyData.order,
      rawResponse: verifyData,
    }
    playBeep('success')
  }
  finally {
    processing.value = false
  }
}

function onCameraDetect(detectedCodes: DetectedCode[]) {
  const rawValue = detectedCodes[0]?.rawValue
  if (rawValue) {
    handleQrToken(rawValue, true)
  }
}

function onCameraError(err: Error) {
  if (err.name === 'NotAllowedError') {
    cameraError.value = '카메라 권한이 거부되었습니다. 브라우저 주소창에서 카메라 권한을 허용해 주세요.'
  }
  else if (err.name === 'NotFoundError') {
    cameraError.value = '연결된 카메라를 찾을 수 없습니다. 아래 QR 이미지 업로드나 토큰 입력으로 테스트하세요.'
  }
  else if (err.name === 'InsecureContextError') {
    cameraError.value = 'HTTPS 또는 localhost 환경에서만 카메라를 사용할 수 있습니다.'
  }
  else {
    cameraError.value = `카메라 오류: ${err.message}`
  }
  cameraActive.value = false
}

function toggleCamera() {
  cameraError.value = null
  cameraActive.value = !cameraActive.value
}

useRealtimeSync(async (event) => {
  if (event.type === 'DB_RESET') {
    recentOrders.value = []
    pendingOrder.value = null
    lastResult.value = {
      status: 'idle',
      message: 'Mock DB가 초기화되었습니다.',
    }
    return
  }
  await fetchOrders()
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
          <CardTitle class="text-lg">② 스태프용 (Staff Scanner)</CardTitle>
          <CardDescription>카메라 QR 인식 → 검증 · 완료 확정 → 고객/관리자 결과 전파</CardDescription>
        </div>
        <Badge variant="outline">MSW: /staff/pickup/*</Badge>
      </div>
    </CardHeader>

    <CardContent class="space-y-4">
      <!-- 스태프 설정 -->
      <div class="flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3 text-sm">
        <div class="flex items-center gap-2">
          <span class="text-xs font-medium text-muted-foreground">스태프 ID</span>
          <Input v-model="staffId" class="h-7 w-36 text-xs" />
        </div>
        <label class="flex cursor-pointer items-center gap-1.5 text-xs">
          <input v-model="autoCompleteOnScan" type="checkbox" class="h-4 w-4">
          <span>스캔 즉시 수령 완료 확정</span>
        </label>
      </div>

      <!-- 실시간 카메라 스캐너 -->
      <div class="space-y-2 rounded-lg border p-3">
        <div class="flex items-center justify-between">
          <span class="text-sm font-semibold">📷 카메라 QR 스캐너</span>
          <Button
            size="sm"
            :variant="cameraActive ? 'destructive' : 'default'"
            @click="toggleCamera"
          >
            {{ cameraActive ? '카메라 끄기' : '카메라 켜기' }}
          </Button>
        </div>

        <ClientOnly>
          <div
            v-if="cameraActive"
            class="relative overflow-hidden rounded-lg border bg-black"
          >
            <QrcodeStream
              class="aspect-video w-full"
              @detect="onCameraDetect"
              @error="onCameraError"
            />
            <div class="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div class="h-40 w-40 rounded-lg border-2 border-emerald-400/90 shadow-[0_0_0_9999px_rgba(0,0,0,0.35)]" />
            </div>
          </div>
          <div
            v-else
            class="rounded-lg border border-dashed py-6 text-center text-xs text-muted-foreground"
          >
            [카메라 켜기]를 누르면 웹캠/모바일 카메라로 고객 QR을 바로 인식합니다.
          </div>
        </ClientOnly>

        <p v-if="cameraError" class="rounded bg-destructive/10 p-2 text-xs text-destructive">
          {{ cameraError }}
        </p>

        <!-- 카메라 없는 환경 대체 테스트 수단 -->
        <div class="space-y-2 border-t pt-2">
          <div class="flex items-center justify-between gap-2 text-xs">
            <span class="text-muted-foreground">QR 이미지 파일로 스캔:</span>
            <ClientOnly>
              <QrcodeCapture class="max-w-48 text-xs" @detect="onCameraDetect" />
            </ClientOnly>
          </div>

          <div class="flex gap-2">
            <Input
              v-model="manualToken"
              placeholder="QR 토큰 붙여넣기 또는 주문번호 (예: A-101)"
              class="h-8 text-xs"
              @keyup.enter="handleQrToken(manualToken)"
            />
            <Button
              size="sm"
              variant="secondary"
              :disabled="processing"
              @click="handleQrToken(manualToken)"
            >
              스캔 실행
            </Button>
          </div>

          <div v-if="recentOrders.length > 0" class="space-y-1">
            <div class="text-[11px] text-muted-foreground">
              빠른 시뮬레이션 (발급된 QR 원클릭 스캔):
            </div>
            <div class="flex flex-wrap gap-1.5">
              <Button
                v-for="order in recentOrders.slice(0, 5)"
                :key="order.orderId"
                size="sm"
                variant="outline"
                class="h-7 text-xs"
                :disabled="processing"
                @click="handleQrToken(order.pickupQrToken)"
              >
                🔍 {{ order.orderNumber }}
                ({{ order.status === 'PICKED_UP' ? '중복테스트' : '스캔' }})
              </Button>
            </div>
          </div>
        </div>
      </div>

      <!-- 2단계 수동 확정 버튼 (autoCompleteOnScan OFF일 때) -->
      <div
        v-if="pendingOrder"
        class="space-y-2 rounded-lg border-2 border-blue-500 bg-blue-50 p-3 text-blue-950"
      >
        <div class="flex items-center justify-between text-sm font-bold">
          <span>검증 완료: {{ pendingOrder.orderNumber }} ({{ pendingOrder.customerName }})</span>
          <Badge>READY</Badge>
        </div>
        <ul class="list-disc pl-5 text-xs">
          <li v-for="item in pendingOrder.items" :key="item.skuId">
            {{ item.name }} ({{ item.option }}) x {{ item.quantity }}
          </li>
        </ul>
        <Button class="w-full" :disabled="processing" @click="completeOrder(pendingOrder.orderId)">
          수령 완료 확정 (고객·관리자에 결과 전송)
        </Button>
      </div>

      <!-- 스태프 결과값 출력 영역 -->
      <div
        class="space-y-2 rounded-lg border p-3 text-xs"
        :class="{
          'border-emerald-500 bg-emerald-50 text-emerald-950': lastResult.status === 'completed',
          'border-red-500 bg-red-50 text-red-950': lastResult.status === 'duplicate' || lastResult.status === 'error',
          'border-blue-400 bg-blue-50 text-blue-950': lastResult.status === 'verified',
        }"
      >
        <div class="flex items-center justify-between">
          <span class="font-bold">스태프 처리 결과</span>
          <Badge
            :variant="
              lastResult.status === 'duplicate' || lastResult.status === 'error'
                ? 'destructive'
                : 'secondary'
            "
          >
            {{ lastResult.status.toUpperCase() }}
          </Badge>
        </div>
        <p class="text-sm font-medium">{{ lastResult.message }}</p>

        <pre
          v-if="lastResult.rawResponse"
          class="max-h-40 overflow-auto rounded bg-black/85 p-2 font-mono text-[11px] text-emerald-300"
        >{{ JSON.stringify(lastResult.rawResponse, null, 2) }}</pre>
      </div>
    </CardContent>
  </Card>
</template>


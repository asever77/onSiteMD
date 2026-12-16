<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ensureMswReady } from '~/mocks/browser'
import { Button } from '~/components/ui/button'
import { Badge } from '~/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '~/components/ui/card'
import type { AdminDashboardResponse } from '~/types/pickup'

const dashboard = ref<AdminDashboardResponse>({
  summary: {
    totalOrders: 0,
    readyOrders: 0,
    pickedUpOrders: 0,
    completedRevenueKrw: 0,
  },
  orders: [],
  auditLogs: [],
})

const lastUpdated = ref<string>('-')

function formatTime(iso?: string): string {
  if (!iso) return '-'
  return new Intl.DateTimeFormat('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date(iso))
}

async function fetchDashboard() {
  await ensureMswReady()
  const res = await fetch('/api/v1/admin/dashboard')
  if (!res.ok || !(res.headers.get('content-type') || '').includes('application/json')) return
  dashboard.value = (await res.json()) as AdminDashboardResponse
  lastUpdated.value = formatTime(new Date().toISOString())
}

async function handleResetDb() {
  await ensureMswReady()
  await fetch('/api/v1/dev/reset', { method: 'POST' })
  await fetchDashboard()
}

useRealtimeSync(async () => {
  await fetchDashboard()
})

onMounted(() => {
  fetchDashboard()
})
</script>

<template>
  <Card class="h-full">
    <CardHeader>
      <div class="flex items-center justify-between gap-2">
        <div>
          <CardTitle class="text-lg">③ 관리자용 (Admin Monitor)</CardTitle>
          <CardDescription>스태프 QR 스캔 · 수령 완료 결과값 실시간 수신 및 감사 로그</CardDescription>
        </div>
        <div class="flex items-center gap-2">
          <Badge variant="outline">갱신: {{ lastUpdated }}</Badge>
          <Button size="sm" variant="outline" class="h-7 text-xs" @click="handleResetDb">
            Mock DB 초기화
          </Button>
        </div>
      </div>
    </CardHeader>

    <CardContent class="space-y-4">
      <!-- 실시간 요약 KPI -->
      <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div class="rounded-lg border p-2.5">
          <div class="text-[11px] text-muted-foreground">전체 주문</div>
          <div class="text-xl font-bold">{{ dashboard.summary.totalOrders }}</div>
        </div>
        <div class="rounded-lg border p-2.5">
          <div class="text-[11px] text-muted-foreground">픽업 대기</div>
          <div class="text-xl font-bold text-amber-600">{{ dashboard.summary.readyOrders }}</div>
        </div>
        <div class="rounded-lg border p-2.5">
          <div class="text-[11px] text-muted-foreground">수령 완료</div>
          <div class="text-xl font-bold text-emerald-600">{{ dashboard.summary.pickedUpOrders }}</div>
        </div>
        <div class="rounded-lg border p-2.5">
          <div class="text-[11px] text-muted-foreground">완료 매출</div>
          <div class="text-base font-bold">₩{{ dashboard.summary.completedRevenueKrw.toLocaleString() }}</div>
        </div>
      </div>

      <!-- 주문 현황 테이블 -->
      <div class="space-y-1.5">
        <div class="text-xs font-semibold">실시간 주문 현황</div>
        <div class="overflow-x-auto rounded-lg border">
          <table class="w-full text-left text-xs">
            <thead class="bg-muted/60 text-[11px]">
              <tr>
                <th class="p-2">주문번호</th>
                <th class="p-2">고객</th>
                <th class="p-2">상태</th>
                <th class="p-2">처리 스태프</th>
                <th class="p-2">수령시각</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="order in dashboard.orders"
                :key="order.orderId"
                class="border-t"
              >
                <td class="p-2 font-mono font-semibold">{{ order.orderNumber }}</td>
                <td class="p-2">
                  <div>{{ order.customerName }}</div>
                  <div v-if="order.customerEmail" class="text-[10px] text-muted-foreground">
                    {{ order.customerEmail }}
                  </div>
                </td>
                <td class="p-2">
                  <Badge
                    :variant="order.status === 'PICKED_UP' ? 'default' : 'secondary'"
                    class="text-[10px]"
                  >
                    {{ order.status }}
                  </Badge>
                </td>
                <td class="p-2 font-mono text-[11px]">{{ order.processedByStaffId ?? '-' }}</td>
                <td class="p-2 font-mono text-[11px]">{{ formatTime(order.pickedUpAtIso) }}</td>
              </tr>
              <tr v-if="dashboard.orders.length === 0">
                <td colspan="5" class="p-4 text-center text-muted-foreground">
                  아직 생성된 주문이 없습니다.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 결과 전달 감사 로그 -->
      <div class="space-y-1.5">
        <div class="text-xs font-semibold">실시간 결과 수신 로그 (Audit Logs)</div>
        <div class="max-h-72 space-y-2 overflow-y-auto pr-1">
          <div
            v-for="log in dashboard.auditLogs"
            :key="log.id"
            class="rounded-lg border p-2.5 text-xs"
            :class="{
              'border-emerald-300 bg-emerald-50/60': log.action === 'PICKUP_COMPLETED',
              'border-red-300 bg-red-50/60': log.action === 'DUPLICATE_SCAN_BLOCKED' || log.action === 'PARTIAL_REFUND',
              'border-purple-300 bg-purple-50/60': log.action === 'DEFECTIVE_EXCHANGE',
              'border-blue-300 bg-blue-50/60': log.action === 'INVENTORY_ADJUSTED',
            }"
          >
            <div class="flex flex-wrap items-center justify-between gap-1">
              <div class="flex items-center gap-1.5">
                <Badge
                  :variant="log.result === 'DUPLICATE' ? 'destructive' : 'outline'"
                  class="text-[10px]"
                >
                  {{ log.action }}
                </Badge>
                <span class="font-mono font-semibold">{{ log.orderNumber }}</span>
              </div>
              <span class="font-mono text-[10px] text-muted-foreground">
                {{ formatTime(log.timestampIso) }} · {{ log.actor }}
              </span>
            </div>
            <p class="mt-1 font-medium">{{ log.summary }}</p>
            <pre class="mt-1.5 overflow-x-auto rounded bg-muted p-1.5 font-mono text-[10px]">{{ JSON.stringify(log.payload, null, 2) }}</pre>
          </div>

          <div
            v-if="dashboard.auditLogs.length === 0"
            class="rounded-lg border border-dashed p-4 text-center text-xs text-muted-foreground"
          >
            고객 QR 생성 및 스태프 스캔 결과가 여기에 실시간으로 기록됩니다.
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</template>


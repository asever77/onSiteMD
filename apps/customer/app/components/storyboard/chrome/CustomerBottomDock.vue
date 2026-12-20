<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'

withDefaults(
  defineProps<{
    activeTab?: 'home' | 'cart' | 'qr' | 'my' | null
    showTabs?: boolean
    showPendingBar?: boolean
  }>(),
  {
    activeTab: null,
    showTabs: false,
    showPendingBar: true,
  },
)
</script>

<template>
  <Flex v-if="showTabs || showPendingBar" dir="col" gap="1" class="mt-auto pt-1">
    <!-- 하단 고정 4탭 -->
    <Grid
      v-if="showTabs"
      cols="4"
      gap="1"
      class="rounded-lg border border-gray-300 bg-white p-1 text-center text-[0.8rem] font-bold"
    >
      <div :class="['rounded py-0.5', activeTab === 'home' ? 'bg-gray-900 text-white' : 'text-gray-500']">
        홈
      </div>
      <div :class="['rounded py-0.5', activeTab === 'cart' ? 'bg-gray-900 text-white' : 'text-gray-600']">
        장바구니 <span class="rounded-full bg-blue-600 px-1 text-[0.7rem] text-white">2</span>
      </div>
      <div
        :class="[
          'rounded py-0.5',
          activeTab === 'qr'
            ? 'bg-emerald-600 text-white'
            : 'border border-emerald-400 bg-emerald-50 text-emerald-800',
        ]"
      >
        픽업 QR <span :class="['rounded-full px-1 text-[0.7rem]', activeTab === 'qr' ? 'bg-white text-emerald-700' : 'bg-emerald-600 text-white']">1</span>
      </div>
      <div :class="['rounded py-0.5', activeTab === 'my' ? 'bg-gray-900 text-white' : 'text-gray-500']">
        마이
      </div>
    </Grid>

    <!-- 전역 최하단 내 교환타임 고정 바 (교환타임 배정 주문 존재 시 전 페이지 최하단 영역 차지 · safe-area 포함) -->
    <Flex
      v-if="showPendingBar"
      align="bwc"
      class="rounded border border-blue-500 bg-blue-50 px-2.5 py-1 text-[0.75rem] font-bold text-blue-950"
    >
      <span>🎫 내 교환타임 1타임 (10:00~11:00) · #15 (A-042) 외 1건 · 11:00 현장 미결제 주의</span>
      <span class="shrink-0 text-blue-700 underline">QR/목록 →</span>
    </Flex>
  </Flex>
</template>

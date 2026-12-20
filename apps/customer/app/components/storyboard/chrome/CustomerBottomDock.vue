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

    <!-- 전역 최하단 현장결제 대기 고정 바 (미결제 시 전 페이지 최하단 영역 차지 · safe-area 포함) -->
    <Flex
      v-if="showPendingBar"
      align="bwc"
      class="rounded border border-orange-400 bg-orange-50 px-2.5 py-1 text-[0.76rem] font-bold text-orange-950"
    >
      <span>🟠 현장결제 대기 1건 (A-042) · 결제 전 재고 미확보</span>
      <span class="shrink-0 text-orange-700 underline">코드 보기 →</span>
    </Flex>
  </Flex>
</template>

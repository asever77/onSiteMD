<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" gap="2.5" class="flex-1">
    <!-- 상단: 결제 전(블러 더미 QR + 오버레이) → 결제 후(실제 1회성 교환 QR) 2단 비교 -->
    <Grid cols="2" gap="3" class="flex-1">
      <!-- 1. 현장결제 대기 (PAYMENT_PENDING) -->
      <Flex
        dir="col"
        gap="2"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border-2 p-3 transition', boxClass('1', 'border-orange-400 bg-orange-50/40')]"
        @click="toggle('1')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="1" :inline="false" />
            <span class="rounded bg-orange-500 px-2 py-0.5 text-[0.9rem] font-extrabold text-white">결제 전 · 현장결제 대기</span>
          </Flex>
          <span class="font-mono text-[0.85rem] text-gray-500">pickupQrToken: null</span>
        </Flex>

        <!-- 블러 더미 QR 배경 + 전면 고대비 코드 오버레이 -->
        <div class="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-lg border border-orange-200 bg-white p-4">
          <div class="pointer-events-none grid grid-cols-5 gap-1.5 opacity-30 blur-[3px] select-none">
            <div v-for="n in 25" :key="n" :class="['h-4 w-4 rounded-xs', n % 2 === 0 ? 'bg-gray-900' : 'bg-gray-300']" />
          </div>
          <div class="absolute inset-x-3 rounded-xl border-2 border-gray-900 bg-white/95 px-3 py-3 text-center shadow-lg">
            <div class="text-[0.85rem] font-bold text-orange-700">현장결제 코드 (A게이트 결제 데스크)</div>
            <div class="mt-0.5 font-mono text-[2.2rem] font-black tracking-wider text-gray-900">A-042</div>
            <div class="text-[0.85rem] font-semibold text-red-600">결제 완료 전 재고 미확보 · 실제 QR 미발급</div>
          </div>
        </div>

        <Grid
          cols="2"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded border p-1.5 text-center text-[0.9rem] font-bold transition', boxClass('1-1')]"
          @click.stop="toggle('1-1')"
        >
          <Flex align="cc" gap="1" class="rounded bg-gray-900 py-1 text-white">
            <StoryboardPin description="1-1" :inline="false" />
            <span>결제 상태 새로고침</span>
          </Flex>
          <div class="rounded border border-red-300 bg-white py-1 text-red-600">주문 취소</div>
        </Grid>
      </Flex>

      <!-- 2. 결제완료 (PAID) — 실제 교환 QR 즉시 전환 -->
      <Flex
        dir="col"
        gap="2"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border-2 p-3 transition', boxClass('2', 'border-emerald-500 bg-emerald-50/40')]"
        @click="toggle('2')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="rounded bg-emerald-600 px-2 py-0.5 text-[0.9rem] font-extrabold text-white">결제 후 · 결제순번 #15</span>
          </Flex>
          <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.85rem] font-bold text-emerald-800">오프라인 저장 ✓</span>
        </Flex>

        <Flex dir="col" align="cc" gap="1.5" class="flex-1 rounded-lg border border-emerald-200 bg-white p-3">
          <div class="flex h-[8.5rem] w-[8.5rem] items-center justify-center rounded-lg border-4 border-gray-900 bg-white font-mono text-[1rem] font-black text-gray-900">
            [실제 1회성 QR]
          </div>
          <div class="text-[0.95rem] font-bold text-gray-900">주문번호 A-042 · B게이트 픽업</div>
          <div class="text-[0.82rem] text-gray-500">ONSITE_PAYMENT_CONFIRMED 즉시 블러 해제</div>
        </Flex>

        <!-- 3. 4단계 트래커 -->
        <Flex
          align="bwc"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded border px-2 py-1.5 text-[0.85rem] font-bold transition', boxClass('3')]"
          @click.stop="toggle('3')"
        >
          <StoryboardPin description="3" :inline="false" />
          <span class="text-emerald-700">● 결제완료</span>
          <span class="text-gray-400">→ 준비중</span>
          <span class="text-gray-400">→ 픽업대기</span>
          <span class="text-gray-400">→ 수령완료</span>
        </Flex>
      </Flex>
    </Grid>

    <!-- 하단: 품목(현장 교환/환불 반영) + 하단 액션 -->
    <Grid cols="1.4fr 1fr" gap="2.5">
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.92rem] transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="4" :inline="false" />
          <span>품목 대조 · 현장 교환/환불 실시간 반영</span>
        </Flex>
        <Flex align="bwc">
          <span>Tour T-Shirt <strong class="text-blue-700">L → XL (현장 교환 완료)</strong></span>
          <span>1개</span>
        </Flex>
        <Flex align="bwc" class="text-gray-400">
          <span class="line-through">Photo Card Pack (부분 환불 완료)</span>
          <span class="text-red-600">환불됨</span>
        </Flex>
      </Flex>

      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('5')]"
        @click="toggle('5')"
      >
        <Flex align="sc" gap="1.5" class="text-[0.95rem] font-bold">
          <StoryboardPin description="5" :inline="false" />
          <span>하단 액션</span>
        </Flex>
        <Grid cols="2" gap="1.5" class="text-center text-[0.9rem] font-bold">
          <div class="rounded border border-gray-300 bg-gray-50 py-1">전자영수증 보기</div>
          <div class="rounded border border-red-300 bg-white py-1 text-red-600">주문 취소(조건부)</div>
        </Grid>
      </Flex>
    </Grid>
  </Flex>
</template>

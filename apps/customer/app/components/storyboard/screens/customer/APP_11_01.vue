<script setup lang="ts">
import { Flex } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" align="cc" class="flex-1 rounded border border-gray-200 bg-gray-100/70 p-3">
    <Flex dir="col" gap="2" class="w-full max-w-[38rem] flex-1 rounded-xl border-2 border-gray-800 bg-white p-3.5 shadow-sm">
      <!-- 1. 언어 전환 탭 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border px-2.5 py-1.5 transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="1" :inline="false" />
          <span class="text-[1rem] font-extrabold">전자영수증 (인앱 열람 전용)</span>
        </Flex>
        <Flex gap="1" class="text-[0.9rem] font-bold">
          <span class="rounded bg-gray-900 px-2 py-0.5 text-white">한국어</span>
          <span class="rounded bg-gray-100 px-2 py-0.5 text-gray-600">English</span>
        </Flex>
      </Flex>

      <!-- 2. 행사·결제 메타 -->
      <Flex
        dir="col"
        gap="0.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border p-2.5 text-[0.92rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="2" :inline="false" />
          <span>[Glendale] 2025 ATEEZ WORLD TOUR POPUP</span>
        </Flex>
        <div class="text-gray-600">주문번호 A-042 · 결제순번 #15 · 2025-08-11 10:15 (America/Phoenix)</div>
      </Flex>

      <!-- 3. 품목 & 세금 분리 명세 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border p-2.5 text-[0.92rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="3" :inline="false" />
          <span>품목 및 현지 판매세 명세 (USD $)</span>
        </Flex>
        <Flex align="bwc"><span>Tour T-Shirt (XL · 교환반영) × 2</span><span>$90.00</span></Flex>
        <div class="border-t border-dashed border-gray-300 pt-1">
          <Flex align="bwc" class="text-gray-600"><span>공급가액 (세전)</span><span>$90.00</span></Flex>
          <Flex align="bwc" class="text-gray-600"><span>현지 판매세 (Sales Tax 9.2%)</span><span>$8.28</span></Flex>
          <Flex align="bwc" class="text-[1.05rem] font-extrabold text-gray-900"><span>최종 결제 금액</span><span>$98.28</span></Flex>
          <div class="mt-0.5 text-[0.85rem] text-gray-500">결제방식: 온라인 Visa ****1234 · 승인번호 849201</div>
        </div>
      </Flex>

      <!-- 4. 교환·부분환불 분리 표기 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['mt-auto cursor-pointer rounded border p-2.5 text-[0.92rem] transition', boxClass('4', 'border-red-200 bg-red-50/50')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1.5" class="font-bold text-red-800">
          <StoryboardPin description="4" :inline="false" />
          <span>부분 환불 / 교환 이력</span>
        </Flex>
        <Flex align="bwc" class="text-red-700"><span>부분 환불 (1건 · 불량 회수)</span><span>-$49.14</span></Flex>
        <Flex align="bwc" class="font-extrabold text-gray-900"><span>최종 잔여 결제액</span><span>$49.14</span></Flex>
      </Flex>
    </Flex>
  </Flex>
</template>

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
    <Flex dir="col" gap="2" class="w-full max-w-[40rem] flex-1 rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <div class="text-[1.1rem] font-extrabold text-gray-900">주문 목록 (APP-09)</div>

      <!-- 1. 상태 필터 탭 -->
      <Flex
        align="sc"
        gap="1"
        wrap
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border p-1.5 text-[0.9rem] font-bold transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <StoryboardPin description="1" :inline="false" />
        <span class="rounded bg-gray-900 px-2 py-0.5 text-white">전체</span>
        <span class="rounded bg-orange-100 px-2 py-0.5 text-orange-800">현장결제 대기</span>
        <span class="rounded bg-gray-100 px-2 py-0.5 text-gray-600">픽업 전</span>
        <span class="rounded bg-gray-100 px-2 py-0.5 text-gray-600">수령완료</span>
        <span class="rounded bg-gray-100 px-2 py-0.5 text-gray-600">교환·취소</span>
      </Flex>

      <!-- 2. 현장결제 대기 카드 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('2', 'border-orange-300 bg-orange-50/40')]"
        @click="toggle('2')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="rounded bg-orange-500 px-1.5 py-0.5 text-[0.85rem] font-bold text-white">현장결제 대기</span>
            <span class="font-mono text-[1rem] font-extrabold">A-042</span>
          </Flex>
          <span class="text-[0.85rem] text-gray-500">08.11 10:12 (Phoenix)</span>
        </Flex>
        <div class="text-[0.95rem] font-bold">Tour T-Shirt (L) 외 1건 · $98.28</div>
        <Flex align="ec" gap="1.5" class="text-[0.9rem] font-bold">
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5">주문 취소</span>
          <span class="rounded bg-orange-600 px-2.5 py-0.5 text-white">현장결제 코드 보기</span>
        </Flex>
      </Flex>

      <!-- 3. 결제완료 / 픽업 전 카드 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span class="rounded bg-blue-600 px-1.5 py-0.5 text-[0.85rem] font-bold text-white">결제순번 #15</span>
            <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.85rem] font-bold text-emerald-800">결제완료 · 온라인</span>
          </Flex>
          <span class="rounded bg-amber-50 px-1.5 py-0.5 text-[0.82rem] font-bold text-amber-800">취소가능 (패킹 전)</span>
        </Flex>
        <div class="text-[0.95rem] font-bold">Official Hoodie (XL) · $71.00</div>
        <Flex align="ec" gap="1.5" class="text-[0.9rem] font-bold">
          <span class="rounded border border-red-300 px-2 py-0.5 text-red-600">주문 취소</span>
          <span class="rounded bg-gray-900 px-2.5 py-0.5 text-white">교환 QR 보기</span>
        </Flex>
      </Flex>

      <!-- 4. 수령완료 / 교환 카드 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="4" :inline="false" />
            <span class="rounded bg-gray-700 px-1.5 py-0.5 text-[0.85rem] font-bold text-white">수령완료 · 교환반영</span>
            <span class="font-mono text-[0.95rem] font-bold">#08 · A-019</span>
          </Flex>
          <span class="text-[0.95rem] font-extrabold">$54.60</span>
        </Flex>
        <Flex align="ec" gap="1.5" class="text-[0.9rem] font-bold">
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5">전자영수증</span>
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5">1:1 문의</span>
        </Flex>
      </Flex>
    </Flex>
  </Flex>
</template>

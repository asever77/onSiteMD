<script setup lang="ts">
import { Flex } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import CustomerBottomDock from '../../chrome/CustomerBottomDock.vue'
import CustomerTopBar from '../../chrome/CustomerTopBar.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" align="cc" class="flex-1 rounded border border-gray-200 bg-gray-100/70 p-3">
    <Flex dir="col" gap="1.5" class="w-full max-w-[38rem] flex-1 rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <CustomerTopBar title="공지사항 & FAQ" :show-back="true" :show-home="true" />
      <!-- 1. 공지 / FAQ 탭 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border p-1.5 text-[0.95rem] font-bold transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="1" :inline="false" />
          <span class="rounded bg-gray-900 px-3 py-0.5 text-white">공지사항</span>
          <span class="rounded bg-gray-100 px-3 py-0.5 text-gray-600">FAQ</span>
        </Flex>
        <span class="text-[0.85rem] text-gray-500">KO / EN 자동</span>
      </Flex>

      <!-- 2. 상단 고정 긴급 공지 -->
      <Flex
        dir="col"
        gap="0.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('2', 'border-red-300 bg-red-50 text-red-900')]"
        @click="toggle('2')"
      >
        <Flex align="sc" gap="1.5" class="text-[0.95rem] font-extrabold">
          <StoryboardPin description="2" :inline="false" />
          <span>[긴급 공지 · 상단 고정] B게이트 픽업 대기열 안내</span>
        </Flex>
        <p class="text-[0.88rem]">결제순번 1~100번 고객님은 B게이트로 바로 입장해 교환 QR을 제시해 주세요.</p>
      </Flex>

      <!-- 3. 일반 공지 & FAQ 4대 카테고리 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.92rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="3" :inline="false" />
          <span>일반 공지 &amp; FAQ 카테고리</span>
        </Flex>
        <Flex gap="1" wrap class="text-[0.85rem] font-semibold">
          <span class="rounded-full bg-blue-600 px-2 py-0.5 text-white">행사/GPS</span>
          <span class="rounded-full bg-gray-100 px-2 py-0.5">온라인·현장결제</span>
          <span class="rounded-full bg-gray-100 px-2 py-0.5">현장픽업</span>
          <span class="rounded-full bg-gray-100 px-2 py-0.5">교환/환불</span>
        </Flex>
        <div class="rounded border border-gray-200 bg-gray-50 p-2 font-semibold">Q. 실내에서 GPS 위치 확인이 안 될 때는 어떻게 하나요? ▾</div>
        <div class="rounded border border-gray-200 bg-gray-50 p-2 font-semibold">Q. 현장결제 대기 중 상품이 품절될 수 있나요? ▾</div>
      </Flex>

      <!-- 4. 1:1 문의 CTA -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-3 py-2 text-[0.95rem] font-bold transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="4" :inline="false" />
          <span class="text-gray-600">원하는 답변을 찾지 못하셨나요?</span>
        </Flex>
        <span class="rounded bg-gray-900 px-2.5 py-1 text-white">1:1 문의하기</span>
      </Flex>

      <CustomerBottomDock active-tab="my" :show-tabs="true" :show-pending-bar="true" />
    </Flex>
  </Flex>
</template>

<script setup lang="ts">
import { Flex } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import CustomerBottomDock from '../../chrome/CustomerBottomDock.vue'
import CustomerTopBar from '../../chrome/CustomerTopBar.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" align="cc" class="flex-1 rounded border border-gray-200 bg-gray-100/70 p-3">
    <Flex dir="col" gap="1.5" class="w-full max-w-[38rem] flex-1 rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <CustomerTopBar title="1:1 고객 문의 목록" :show-back="true" :show-home="true" />

      <Flex
        align="sc"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border p-1.5 text-[0.92rem] font-bold transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <StoryboardPin description="1" :inline="false" />
        <span class="rounded bg-gray-900 px-2.5 py-0.5 text-white">전체 (2)</span>
        <span class="rounded bg-amber-100 px-2.5 py-0.5 text-amber-800">답변대기 (1)</span>
        <span class="rounded bg-emerald-100 px-2.5 py-0.5 text-emerald-800">답변완료 (1)</span>
      </Flex>

      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2.5 transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="sc" gap="1.5" class="text-[0.95rem] font-bold">
          <StoryboardPin description="2" :inline="false" />
          <span>문의 카드 리스트</span>
        </Flex>
        <div class="rounded border border-gray-200 bg-gray-50 p-2.5 text-[0.92rem]">
          <Flex align="bwc">
            <span class="rounded bg-amber-100 px-1.5 py-0.5 text-[0.82rem] font-bold text-amber-800">답변대기 · 중대 불량/누락</span>
            <span class="font-mono text-[0.85rem] text-gray-500">A-042 · 📎2</span>
          </Flex>
          <div class="mt-1 font-bold text-gray-900">수령한 티셔츠 프린팅 불량 문의드립니다</div>
        </div>
        <div class="rounded border border-gray-200 bg-white p-2.5 text-[0.92rem]">
          <Flex align="bwc">
            <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.82rem] font-bold text-emerald-800">답변완료 · 결제/환불</span>
            <span class="font-mono text-[0.85rem] text-gray-500">A-019</span>
          </Flex>
          <div class="mt-1 font-bold text-gray-700">부분 환불 카드 승인 취소 소요기간 문의</div>
        </div>
      </Flex>

      <Flex
        align="cc"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border py-2 text-[1.05rem] font-bold transition', darkBoxClass('3')]"
        @click="toggle('3')"
      >
        <StoryboardPin description="3" :inline="false" />
        <span>1:1 문의 작성하기</span>
      </Flex>

      <CustomerBottomDock active-tab="my" :show-tabs="true" :show-pending-bar="true" />
    </Flex>
  </Flex>
</template>

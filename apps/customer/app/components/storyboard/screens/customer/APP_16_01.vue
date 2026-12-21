<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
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
    <Flex dir="col" gap="1.5" class="w-full max-w-[38rem] flex-1 rounded-xl border-2 border-gray-800 bg-white p-3.5 shadow-sm">
      <CustomerTopBar title="1:1 고객 문의 상세" :show-back="true" back-label="← 목록" :show-home="true" />

      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border px-2.5 py-2 text-[0.92rem] transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="1" :inline="false" />
          <span class="rounded bg-emerald-100 px-1.5 py-0.5 font-bold text-emerald-800">답변완료</span>
          <span class="font-bold">불량/누락</span>
        </Flex>
        <span class="font-mono font-bold text-blue-600 underline">주문 A-042 →</span>
      </Flex>

      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border p-2.5 text-[0.92rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="2" :inline="false" />
          <span>수령한 티셔츠 프린팅 불량 문의드립니다</span>
        </Flex>
        <p class="text-gray-600">현장에서 개봉해 보니 등판 프린팅 일부가 번져 있습니다. 교환 가능한가요?</p>
        <Flex gap="1.5">
          <div class="rounded bg-gray-200 px-3 py-2 text-[0.85rem] font-semibold">🔍 사진1 (원본 확대)</div>
          <div class="rounded bg-gray-200 px-3 py-2 text-[0.85rem] font-semibold">🔍 사진2 (원본 확대)</div>
        </Flex>
      </Flex>

      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded border p-2.5 text-[0.92rem] transition', boxClass('3', 'border-blue-200 bg-blue-50/60')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="font-bold text-blue-900">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span>운영팀 공식 답변 (ADMIN-10)</span>
          </Flex>
          <span class="text-[0.82rem] text-blue-600">08.11 13:20</span>
        </Flex>
        <p class="text-blue-950">
          증빙 사진 확인 완료되었습니다. 부스 운영 중에는 B게이트 현장 교환이 가능하며, 부스 철수 후 확인된 중대 불량 건은 원결제 수단 부분 환불로 처리해 드립니다.
        </p>
      </Flex>

      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border p-2 text-center text-[0.86rem] font-bold transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Grid cols="2" gap="2">
          <Flex align="cc" gap="1" class="rounded bg-gray-100 py-1 text-gray-400">
            <StoryboardPin description="4" :inline="false" />
            <span>수정 (답변완료 시 잠금)</span>
          </Flex>
          <div class="rounded bg-gray-100 py-1 text-gray-400">삭제 (답변완료 시 잠금)</div>
        </Grid>
        <div class="rounded bg-blue-50 px-2 py-0.5 text-[0.76rem] font-semibold text-blue-900">
          [답변 대기 시] 수정 클릭 → <strong>APP-15 수정 모드</strong> 진입 · 첨부 사진 클릭 시 <strong>풀스크린 핀치 줌 뷰어</strong>
        </div>
      </Flex>

      <CustomerBottomDock active-tab="my" :show-tabs="true" :show-pending-bar="true" />
    </Flex>
  </Flex>
</template>

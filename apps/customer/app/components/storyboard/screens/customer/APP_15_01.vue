<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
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
    <Flex dir="col" gap="1.5" class="w-full max-w-[38rem] flex-1 rounded-xl border-2 border-gray-800 bg-white p-3.5 shadow-sm">
      <CustomerTopBar title="1:1 고객 문의 작성" :show-back="true" back-label="← 이탈확인" :show-home="false" :show-close="true" />

      <div class="rounded border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-[0.8rem] font-semibold text-amber-950">
        ⚠️ 수령 완료 후 단순 변심 교환·환불 및 부스 철수 후 상품 교환은 불가합니다. 결제 오류 · 중대 불량(증빙 사진 필수) · 미수령 문의만 접수해 주세요.
      </div>

      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border p-2.5 text-[0.92rem] transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="1" :inline="false" />
          <span>문의 유형(4종) · 주문번호 (불량/픽업 필수 · 결제/기타 선택)</span>
        </Flex>
        <Flex wrap gap="1.5" class="text-[0.8rem] font-bold">
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5 text-gray-700">결제/환불 (주문 선택)</span>
          <span class="rounded bg-gray-900 px-2 py-0.5 text-white">불량/누락 (주문·사진 필수)</span>
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5 text-gray-700">픽업/미수령 (주문 필수)</span>
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5 text-gray-700">GPS/계정/기타</span>
        </Flex>
        <Flex align="bwc" class="rounded border border-gray-300 bg-gray-50 px-2.5 py-1.5 font-mono text-[0.86rem]">
          <span>주문 A-042 (#15) · Tour T-Shirt 외 1개 (또는 주문 없음 선택)</span>
          <span class="text-gray-500">▾</span>
        </Flex>
      </Flex>

      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded border p-2.5 text-[0.92rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span>제목 · 내용 입력</span>
          </Flex>
          <span class="rounded bg-blue-50 px-1.5 py-0.5 text-[0.82rem] text-blue-700">언어 태그: [KO]</span>
        </Flex>
        <div class="rounded border border-gray-300 bg-gray-50 px-2 py-1 text-gray-400">제목을 입력해 주세요 (최대 80자)</div>
        <div class="flex-1 rounded border border-gray-300 bg-gray-50 p-2 text-gray-400">문의 내용을 상세히 입력해 주세요 (0 / 1,000자)</div>
      </Flex>

      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border p-2.5 text-[0.92rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span>이미지 등록 (최대 3장)</span>
          </Flex>
          <span class="rounded bg-violet-100 px-1.5 py-0.5 font-mono text-[0.74rem] font-bold text-violet-900">NATIVE 카메라·HEIC→JPG</span>
        </Flex>
        <Flex gap="2">
          <div class="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded border border-dashed border-gray-400 text-[0.9rem] font-bold text-gray-500">+ 추가</div>
          <div class="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded bg-gray-200 text-[0.85rem]">사진1 ✕</div>
          <div class="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded bg-gray-200 text-[0.85rem]">사진2 ✕</div>
        </Flex>
      </Flex>

      <Flex
        align="cc"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border py-2 text-[1.05rem] font-bold transition', darkBoxClass('4')]"
        @click="toggle('4')"
      >
        <StoryboardPin description="4" :inline="false" />
        <span>문의 등록 (ADMIN-10 실시간 접수)</span>
      </Flex>

      <CustomerBottomDock :show-tabs="false" :show-pending-bar="true" />
    </Flex>
  </Flex>
</template>

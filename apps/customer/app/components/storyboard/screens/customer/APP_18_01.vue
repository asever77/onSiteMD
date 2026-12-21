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
      <CustomerTopBar title="알림함" :show-back="true" :show-home="true" />
      <!-- 1. 상단 모두 읽음 + APNs/FCM 네이티브 배지 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border px-2.5 py-1.5 transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="1" :inline="false" />
          <span class="text-[0.96rem] font-extrabold">알림함 (최근 30일 보관)</span>
          <span class="rounded bg-violet-100 px-1.5 py-0.5 font-mono text-[0.72rem] font-bold text-violet-900">APNs/FCM 딥링크</span>
        </Flex>
        <span class="rounded border border-gray-300 bg-white px-2 py-0.5 text-[0.84rem] font-bold">모두 읽음</span>
      </Flex>

      <!-- 2. 결제순 구간 호출 푸시 -->
      <Flex
        dir="col"
        gap="0.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.92rem] transition', boxClass('2', 'border-blue-300 bg-blue-50/70')]"
        @click="toggle('2')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5" class="font-extrabold text-blue-900">
            <StoryboardPin description="2" :inline="false" />
            <span>[결제순 호출 · ADMIN-07] 1~100번 고객님 픽업 안내</span>
          </Flex>
          <span class="text-[0.8rem] text-blue-600">방금 전</span>
        </Flex>
        <p class="text-blue-950">지금 B게이트 픽업 데스크로 오셔서 교환 QR을 제시해 주세요! (→ APP-10)</p>
      </Flex>

      <!-- 3. 현장결제 완료 & 픽업 준비 알림 -->
      <Flex
        dir="col"
        gap="0.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.92rem] transition', boxClass('3', 'border-emerald-300 bg-emerald-50/60')]"
        @click="toggle('3')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5" class="font-extrabold text-emerald-900">
            <StoryboardPin description="3" :inline="false" />
            <span>[현장결제 완료] 주문 A-042 (#15) 교환 QR 발급됨</span>
          </Flex>
          <span class="text-[0.8rem] text-emerald-700">5분 전</span>
        </Flex>
        <p class="text-emerald-950">현장결제가 확인되어 1회성 교환 QR이 활성화되었습니다. (→ APP-10)</p>
      </Flex>

      <!-- 4. 환불 / CS 답변 / 긴급 공지 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.92rem] transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1.5" class="font-bold text-gray-800">
          <StoryboardPin description="4" :inline="false" />
          <span>배정·연장 · 환불 · CS 답변 · 긴급 공지 알림</span>
        </Flex>
        <div class="rounded bg-amber-50 px-2 py-1 text-[0.84rem] text-amber-950">[타임 배정 / 마감 연장] 4타임(13:00~14:00) 자동 배정 · 마감 +30분 연장 (→ APP-10)</div>
        <div class="rounded bg-gray-50 px-2 py-1 text-[0.84rem]">[1:1 문의] 운영팀 답변이 등록되었습니다. (→ APP-16)</div>
        <div class="rounded bg-gray-50 px-2 py-1 text-[0.84rem]">[환불 완료] 주문 A-019 ($49.14) 부분 환불이 완료되었습니다. (→ APP-10)</div>
      </Flex>

      <CustomerBottomDock active-tab="my" :show-tabs="true" :show-pending-bar="true" />
    </Flex>
  </Flex>
</template>

<script setup lang="ts">
import { Flex } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import CustomerBottomDock from '../../chrome/CustomerBottomDock.vue'
import CustomerTopBar from '../../chrome/CustomerTopBar.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, dangerBoxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" align="cc" class="flex-1 rounded border border-gray-200 bg-gray-100/70 p-3">
    <Flex dir="col" gap="1.5" class="w-full max-w-[38rem] flex-1 rounded-xl border-2 border-gray-800 bg-white p-3.5 shadow-sm">
      <CustomerTopBar title="계정 · 언어 · 약관 · 탈퇴" :show-back="true" :show-home="true" />

      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border p-2 text-[0.9rem] transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="1" :inline="false" />
          <span>언어 수동 전환 (UI + 푸시 동기화)</span>
        </Flex>
        <Flex gap="1.5" class="font-bold">
          <span class="rounded bg-gray-900 px-2 py-0.5 text-white">◉ 한국어</span>
          <span class="rounded bg-gray-100 px-2 py-0.5 text-gray-600">○ English</span>
        </Flex>
      </Flex>

      <!-- 1-1. 푸시 알림 & OS 권한 설정 (NATIVE BRIDGE) -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border p-2 text-[0.86rem] transition', boxClass('1-1', 'border-violet-300 bg-violet-50/40')]"
        @click="toggle('1-1')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="1-1" :inline="false" />
          <div>
            <div class="font-bold text-gray-900">픽업 호출 · 타임 배정 푸시 알림 <span class="rounded bg-violet-700 px-1 py-0.5 font-mono text-[0.7rem] text-white">NATIVE OS</span></div>
            <div class="text-[0.76rem] text-gray-600">OS 권한 상태: 허용됨 (거부 시 [OS 설정 열기] 노출)</div>
          </div>
        </Flex>
        <span class="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[0.78rem] font-bold text-white">ON</span>
      </Flex>

      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border p-2 text-[0.88rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span>필수 3종 회원 정보 수정</span>
          </Flex>
          <span class="rounded bg-blue-600 px-2 py-0.5 text-[0.82rem] text-white">저장</span>
        </Flex>
        <div class="rounded border border-gray-200 bg-gray-100 px-2 py-0.5 text-gray-500">이메일(읽기 전용): fan@example.com</div>
        <div class="rounded border border-gray-300 bg-white px-2 py-0.5">이름: 홍길동 · 휴대폰: +82 010-1234-5678</div>
      </Flex>

      <Flex
        dir="col"
        gap="0.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded border p-2 text-[0.88rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="3" :inline="false" />
          <span>국/영 약관 · 개인정보 전문 (ADMIN-11 연동 · APP_01_03 모달)</span>
        </Flex>
        <Flex align="bwc" class="border-b border-gray-100 py-0.5"><span>서비스 이용약관</span><span>&gt;</span></Flex>
        <Flex align="bwc" class="border-b border-gray-100 py-0.5"><span>개인정보처리방침 (필수 3종 · GPS 위치 확인 고지)</span><span>&gt;</span></Flex>
        <Flex align="bwc" class="py-0.5"><span>공통 수령 · 교환 · 환불 규정 · 앱 버전 v1.0.0</span><span>&gt;</span></Flex>
      </Flex>

      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-3 py-1.5 text-[0.88rem] font-bold transition', dangerBoxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="4" :inline="false" />
          <span>로그아웃 · 인앱 회원 탈퇴 (진행 중 주문/환불 시 409 차단)</span>
        </Flex>
        <Flex align="sc" gap="2">
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5 text-gray-700">로그아웃</span>
          <span class="underline">탈퇴하기</span>
        </Flex>
      </Flex>

      <CustomerBottomDock active-tab="my" :show-tabs="true" :show-pending-bar="true" />
    </Flex>
  </Flex>
</template>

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
    <Flex dir="col" gap="1.5" class="w-full max-w-[38rem] flex-1 rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <CustomerTopBar title="마이페이지" :show-back="false" :show-home="false" :show-bell="true" />

      <!-- 1. 회원 프로필 카드 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-3 transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="1" :inline="false" />
          <div class="text-[0.95rem]">
            <div class="font-extrabold text-gray-900">홍길동 <span class="rounded bg-blue-50 px-1 text-[0.8rem] text-blue-700">Google</span></div>
            <div class="text-gray-600">fan@example.com · 010-****-5678</div>
          </div>
        </Flex>
        <span class="rounded border border-gray-300 px-2 py-0.5 text-[0.88rem] font-bold">정보 수정</span>
      </Flex>

      <!-- 2. 2대 퀵메뉴 (전자영수증 APP-11은 APP-10 주문 상세로 통합) -->
      <Grid
        cols="2"
        gap="2"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-center text-[0.95rem] font-bold transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex dir="col" align="cc" gap="1" class="rounded bg-gray-50 py-2">
          <StoryboardPin description="2" :inline="false" />
          <span>전체 주문 · 결제 내역 (APP-09)</span>
        </Flex>
        <Flex dir="col" align="cc" gap="1" class="rounded bg-gray-50 py-2">
          <span>🔔 <span class="rounded-full bg-red-500 px-1 text-[0.8rem] text-white">2</span></span>
          <span>알림함 (APP-18)</span>
        </Flex>
      </Grid>

      <!-- 3. 고객 지원 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.95rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="sc" gap="1.5" class="font-bold text-gray-500">
          <StoryboardPin description="3" :inline="false" />
          <span>고객 지원</span>
        </Flex>
        <Flex align="bwc" class="border-b border-gray-100 py-1 font-semibold">
          <Flex align="sc" gap="1.5">
            <span>1:1 문의 (APP-14)</span>
            <span class="rounded bg-emerald-50 px-1.5 py-0.5 text-[0.74rem] font-bold text-emerald-800">결제·GPS·계정 포함 상시 접수</span>
          </Flex>
          <span>&gt;</span>
        </Flex>
        <Flex align="bwc" class="py-1 font-semibold"><span>공지사항 &amp; FAQ (APP-17)</span><span>&gt;</span></Flex>
      </Flex>

      <!-- 4. 설정 / 약관 / 탈퇴 + 비회원(Guest) 상태 안내 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.92rem] transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1.5" class="font-bold text-gray-500">
          <StoryboardPin description="4" :inline="false" />
          <span>설정 · 약관 · 비회원(Guest) 분기</span>
        </Flex>
        <Flex align="bwc" class="py-0.5"><span>언어(KO/EN) · 푸시 알림 · 약관 · 로그아웃/탈퇴 (APP-19)</span><span>&gt;</span></Flex>
        <div class="rounded bg-gray-100 px-2 py-1 text-[0.78rem] text-gray-600">
          <strong>[비회원(Guest) 진입 시]</strong> 프로필·주문·1:1 문의 대신 "로그인하고 현장 MD 픽업을 이용하세요" CTA + 공지/FAQ·언어 설정만 노출
        </div>
      </Flex>

      <CustomerBottomDock active-tab="my" :show-tabs="true" :show-pending-bar="true" />
    </Flex>
  </Flex>
</template>

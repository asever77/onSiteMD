<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import AdminShell from '../../chrome/AdminShell.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass } = useScreenPin()
</script>

<template>
  <AdminShell active-menu="ADMIN-11" scope-mode="global" role-label="마스터 관리자">
  <Flex dir="col" gap="2.5" class="flex-1">
    <!-- 1. 3대 문서 탭 -->
    <Flex
      align="bwc"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border px-3 py-2 text-[0.95rem] font-bold transition', boxClass('1')]"
      @click="toggle('1')"
    >
      <Flex align="sc" gap="1.5">
        <StoryboardPin description="1" :inline="false" />
        <span class="rounded bg-gray-100 px-2.5 py-0.5 text-gray-600">서비스 이용약관</span>
        <span class="rounded bg-gray-900 px-2.5 py-0.5 text-white">개인정보처리방침 (결제 시 GPS·필수3종)</span>
        <span class="rounded bg-gray-100 px-2.5 py-0.5 text-gray-600">공통 수령·교환·환불 규정 (단순변심 불가)</span>
      </Flex>
      <span class="rounded bg-purple-100 px-2 py-0.5 text-[0.82rem] text-purple-800">MASTER 전용</span>
    </Flex>

    <!-- 2. 국/영 2단 편집기 -->
    <Flex
      dir="col"
      gap="2"
      role="button"
      tabindex="0"
      :class="['flex-1 cursor-pointer rounded-lg border p-3 text-[0.9rem] transition', boxClass('2')]"
      @click="toggle('2')"
    >
      <Flex align="bwc" class="font-extrabold">
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="2" :inline="false" />
          <span>국문(KO) · 영문(EN) 2단 동시 편집기</span>
        </Flex>
        <span :class="['rounded border px-3 py-1 text-[0.88rem] font-bold', darkBoxClass('2')]">저장 및 즉시 반영</span>
      </Flex>
      <Grid cols="2" gap="2" class="flex-1">
        <div class="rounded border border-gray-300 bg-gray-50 p-2.5">
          <div class="font-bold text-gray-700">[KO] 국문 전문 (APP_01_03 공통 모달 실시간 연동)</div>
          <p class="mt-1 text-[0.86rem] text-gray-500">제1조(수집) 이름·이메일·휴대폰 및 결제 시(온라인·현장 공통) GPS 1회 확인 · 현장결제 배정 시간 미결제 자동취소 · 수령 후 단순 변심 불가...</p>
        </div>
        <div class="rounded border border-gray-300 bg-gray-50 p-2.5">
          <div class="font-bold text-gray-700">[EN] English Version (Live Sync to APP_01_03 Modal)</div>
          <p class="mt-1 text-[0.86rem] text-gray-500">Article 1: Name, email, mobile, and one-time GPS check at checkout (online &amp; on-site) · On-site unpaid auto-cancel after assigned slot...</p>
        </div>
      </Grid>
    </Flex>

    <!-- 3. 당일 현장 작업 감사 로그 (1차 MVP 간이 조회 · CSV 추출) -->
    <Flex
      dir="col"
      gap="1.5"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border-2 p-2.5 text-[0.78rem] transition', boxClass('3', 'border-slate-400 bg-slate-50')]"
      @click="toggle('3')"
    >
      <Flex align="bwc" class="font-extrabold text-slate-900">
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="3" :inline="false" />
          <span>당일 현장 작업 감사 로그 (`audit_logs`) 간이 조회 &amp; CSV 추출 (1차 MVP 포함)</span>
        </Flex>
        <Flex align="sc" gap="1" class="text-[0.72rem] font-bold">
          <span class="rounded border border-slate-300 bg-white px-2 py-0.5 text-slate-700">유형: 전체 ▾ (환불·교환·재고·폴백조회)</span>
          <span class="rounded bg-slate-800 px-2 py-0.5 text-white">당일 로그 CSV ↓</span>
        </Flex>
      </Flex>
      <div class="space-y-1 font-mono text-[0.72rem]">
        <Flex align="bwc" class="rounded border border-slate-200 bg-white px-2 py-1">
          <span>14:22 · <strong class="text-red-700">POS_REFUND</strong> · A-019 (현금 -$45.00 · 사은품 회수✓)</span>
          <span class="font-sans text-gray-600">staff07 (Sarah K.)</span>
        </Flex>
        <Flex align="bwc" class="rounded border border-slate-200 bg-white px-2 py-1">
          <span>13:50 · <strong class="text-blue-700">ORDER_FALLBACK_LOOKUP</strong> · 1615 (폰 방전 · 이메일 대조✓)</span>
          <span class="font-sans text-gray-600">staff02 (Mike T.)</span>
        </Flex>
        <Flex align="bwc" class="rounded border border-slate-200 bg-white px-2 py-1">
          <span>11:05 · <strong class="text-amber-700">INVENTORY_HOLD_TO_SALE</strong> · T-Shirt M (보류→판매 +5)</span>
          <span class="font-sans text-gray-600">admin (홍길동)</span>
        </Flex>
      </div>
    </Flex>
  </Flex>
  </AdminShell>
</template>

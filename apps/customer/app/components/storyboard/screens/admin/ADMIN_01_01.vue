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
  <AdminShell active-menu="ADMIN-01-GLOBAL" scope-mode="global" role-label="마스터 / 본사 운영진">
    <Flex dir="col" gap="2" class="flex-1">
      <!-- 1. 기간 · 지역 · 행사 · 아티스트 통합 필터 & 신규 행사 등록 -->
      <Flex
        align="bwc"
        wrap
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-2.5 py-1.5 text-[0.84rem] font-bold transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5" wrap>
          <StoryboardPin description="1" :inline="false" />
          <span class="rounded bg-gray-900 px-2 py-0.5 text-white">기간: 2025.08.01~08.31 ▾</span>
          <span class="rounded bg-blue-50 px-2 py-0.5 text-blue-800">지역: 전체 (KR·US·EU) ▾</span>
          <span class="rounded bg-violet-50 px-2 py-0.5 text-violet-800">아티스트: 전체 ▾</span>
          <span class="rounded bg-gray-100 px-2 py-0.5 text-gray-700">상태: 진행중·예정 ▾</span>
        </Flex>
        <span :class="['rounded border px-2.5 py-0.5 text-[0.82rem] font-extrabold', darkBoxClass('1')]">
          + 신규 행사 등록 (ADMIN-02)
        </span>
      </Flex>

      <!-- 2. 전사 통화별 매출 요약 KPI (KRW / USD / EUR 분리 집계) -->
      <Grid
        cols="4"
        gap="2"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <div class="rounded border border-gray-200 bg-gray-50 p-2">
          <Flex align="sc" gap="1">
            <StoryboardPin description="2" :inline="false" />
            <span class="text-[0.8rem] font-bold text-gray-500">USD 매출 (미국/글로벌)</span>
          </Flex>
          <div class="mt-0.5 text-[1.22rem] font-extrabold text-gray-900">$48,920.00</div>
          <div class="text-[0.76rem] text-gray-500">진행·종료 3개 행사 합계</div>
        </div>
        <div class="rounded border border-gray-200 bg-gray-50 p-2">
          <div class="text-[0.8rem] font-bold text-gray-500">KRW 매출 (대한민국)</div>
          <div class="mt-0.5 text-[1.22rem] font-extrabold text-gray-900">₩84,500,000</div>
          <div class="text-[0.76rem] text-gray-500">진행·종료 2개 행사 합계</div>
        </div>
        <div class="rounded border border-gray-200 bg-gray-50 p-2">
          <div class="text-[0.8rem] font-bold text-gray-500">EUR 매출 (유로존)</div>
          <div class="mt-0.5 text-[1.22rem] font-extrabold text-gray-900">€19,400.00</div>
          <div class="text-[0.76rem] text-gray-500">베를린 팝업 1개 행사</div>
        </div>
        <div class="rounded border border-emerald-200 bg-emerald-50 p-2">
          <div class="text-[0.8rem] font-bold text-emerald-800">전체 행사 · 평균 픽업률</div>
          <div class="mt-0.5 text-[1.22rem] font-extrabold text-emerald-950">운영 2 / 예정 3</div>
          <div class="text-[0.76rem] text-emerald-700">평균 픽업률 91.4% · 투입 스태프 24명</div>
        </div>
      </Grid>

      <!-- 3. 행사별 매출 · 운영 현황 비교 테이블 (행 클릭 → 개별 행사 대시보드 진입) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.84rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="font-extrabold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span>행사별 매출 · 운영 현황 비교 (클릭 시 해당 행사 전용 대시보드 진입)</span>
          </Flex>
          <span class="rounded bg-blue-50 px-2 py-0.5 text-[0.76rem] text-blue-700">기간 · 지역 · 아티스트별 정렬</span>
        </Flex>

        <div class="space-y-1">
          <Flex align="bwc" class="rounded border-2 border-blue-500 bg-blue-50/40 px-2.5 py-1.5">
            <Flex align="sc" gap="1.5">
              <span class="rounded bg-emerald-600 px-1.5 py-0.5 text-[0.74rem] font-bold text-white">운영중</span>
              <span class="font-extrabold text-gray-900">[Glendale] 2025 ATEEZ POPUP</span>
              <span class="text-[0.78rem] text-gray-500">US · 08.11~12 · EN</span>
            </Flex>
            <Flex align="sc" gap="2">
              <span class="font-mono font-extrabold text-gray-900">$15,288 (486건)</span>
              <span class="rounded bg-gray-900 px-2 py-0.5 text-[0.76rem] font-bold text-white">행사 대시보드 →</span>
            </Flex>
          </Flex>

          <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2.5 py-1.5">
            <Flex align="sc" gap="1.5">
              <span class="rounded bg-emerald-600 px-1.5 py-0.5 text-[0.74rem] font-bold text-white">운영중</span>
              <span class="font-extrabold text-gray-900">[Seoul] WINTER MD KSPO DOME</span>
              <span class="text-[0.78rem] text-gray-500">KR · 12.20~21 · KO</span>
            </Flex>
            <Flex align="sc" gap="2">
              <span class="font-mono font-extrabold text-gray-900">₩42,100,000 (912건)</span>
              <span class="rounded border border-gray-300 px-2 py-0.5 text-[0.76rem] font-bold text-gray-700">행사 대시보드 →</span>
            </Flex>
          </Flex>

          <Flex align="bwc" class="rounded border border-gray-200 bg-gray-50 px-2.5 py-1.5">
            <Flex align="sc" gap="1.5">
              <span class="rounded bg-gray-400 px-1.5 py-0.5 text-[0.74rem] font-bold text-white">오픈예정</span>
              <span class="font-bold text-gray-700">[Berlin] 2025 EUROPE TOUR POPUP</span>
              <span class="text-[0.78rem] text-gray-500">EU · 09.05~06 · EN</span>
            </Flex>
            <Flex align="sc" gap="2">
              <span class="text-[0.78rem] text-gray-500">상품 14종 연동됨 · 스태프 8명 배정</span>
              <span class="rounded border border-gray-300 bg-white px-2 py-0.5 text-[0.76rem] font-bold text-gray-700">행사 설정 →</span>
            </Flex>
          </Flex>
        </div>
      </Flex>

      <!-- 4. 전사 통합 알림 · 품절 임박 · 미처리 CS 요약 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-3 py-1.5 text-[0.82rem] font-bold transition', boxClass('4', 'border-amber-300 bg-amber-50/50')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="4" :inline="false" />
          <span class="text-amber-950">전사 실시간 경보:</span>
          <span class="text-red-700">품절 임박 행사 2곳</span>
          <span class="text-gray-400">|</span>
          <span class="text-blue-800">미답변 1:1 문의 4건</span>
          <span class="text-gray-400">|</span>
          <span class="text-orange-800">스태프 비번 초기화 요청 1건</span>
        </Flex>
        <span class="text-[0.76rem] text-gray-600">각 행사 클릭 시 즉시 이동</span>
      </Flex>
    </Flex>
  </AdminShell>
</template>

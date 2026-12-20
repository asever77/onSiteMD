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

      <!-- 2. 전사 핵심 KPI 4종 (통화별 총매출 통합 · 주문/픽업/취소/환불 · 회원/객단가 · 3분할 재고/불량) -->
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
            <span class="text-[0.76rem] font-extrabold text-gray-600">총 매출 (3개 통화 통합)</span>
          </Flex>
          <div class="mt-1 space-y-0.5 font-mono text-[0.82rem] leading-tight font-extrabold text-gray-900">
            <Flex align="bwc"><span class="text-blue-700">USD</span><span>$48,920.00</span></Flex>
            <Flex align="bwc"><span class="text-emerald-700">KRW</span><span>₩84,500,000</span></Flex>
            <Flex align="bwc"><span class="text-violet-700">EUR</span><span>€19,400.00</span></Flex>
          </div>
        </div>

        <div class="rounded border border-gray-200 bg-gray-50 p-2">
          <div class="text-[0.76rem] font-extrabold text-gray-600">총 주문 · 픽업 · 취소/환불</div>
          <div class="mt-0.5 text-[1.12rem] font-extrabold text-gray-900">1,398 / 1,278건</div>
          <div class="text-[0.74rem] font-bold text-emerald-700">픽업률 91.4% (미수령 60건)</div>
          <div class="text-[0.73rem] font-bold text-red-600">취소 42건 · 환불 18건</div>
        </div>

        <div class="rounded border border-gray-200 bg-gray-50 p-2">
          <div class="text-[0.76rem] font-extrabold text-gray-600">이용 회원 · 평균 구매금액</div>
          <div class="mt-0.5 text-[1.12rem] font-extrabold text-gray-900">1,142명</div>
          <div class="text-[0.74rem] font-bold text-blue-700">평균 객단가 $88.50 / ₩92,600</div>
          <div class="text-[0.73rem] text-gray-500">운영 2 · 예정 3행사 · 스태프 24명</div>
        </div>

        <div class="rounded border border-amber-200 bg-amber-50/70 p-2">
          <div class="text-[0.76rem] font-extrabold text-amber-900">전사 3분할 재고 · 불량 현황</div>
          <div class="mt-0.5 text-[1.06rem] font-extrabold text-gray-900">판매 1,480 · 보류 160</div>
          <div class="text-[0.74rem] text-gray-700">총 입고 4,200 · 판매됨 2,537</div>
          <div class="text-[0.74rem] font-extrabold text-red-600">불량/분실 23개 (0.5%)</div>
        </div>
      </Grid>

      <!-- 3. 전사 분석 차트 3종 (기간별 매출 추이 · 지역별 비중 · 상품별 판매 TOP) -->
      <Grid
        cols="3"
        gap="2"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2 text-[0.78rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <!-- ① 기간별 매출 추이 (막대 차트) -->
        <Flex dir="col" gap="1" class="rounded border border-gray-200 bg-gray-50 p-2">
          <Flex align="bwc" class="font-extrabold text-gray-800">
            <Flex align="sc" gap="1">
              <StoryboardPin description="3" :inline="false" />
              <span>기간별 매출 추이</span>
            </Flex>
            <span class="rounded bg-white px-1.5 py-0.5 text-[0.7rem] text-gray-500">일별 · 월별</span>
          </Flex>
          <div class="flex h-[5.2rem] items-end gap-1.5 pt-2">
            <div v-for="(bar, idx) in [{ l: '08.08', h: 38 }, { l: '08.09', h: 58 }, { l: '08.10', h: 72 }, { l: '08.11', h: 100 }, { l: '08.12', h: 84 }]" :key="idx" class="flex flex-1 flex-col items-center gap-0.5">
              <div class="w-full rounded-t bg-blue-600/85" :style="{ height: `${bar.h * 0.32}px` }" />
              <span class="text-[0.68rem] text-gray-500">{{ bar.l }}</span>
            </div>
          </div>
        </Flex>

        <!-- ② 지역별 매출 비중 (비중 바 차트) -->
        <Flex dir="col" gap="1" class="rounded border border-gray-200 bg-gray-50 p-2">
          <Flex align="bwc" class="font-extrabold text-gray-800">
            <span>지역별 매출 비중</span>
            <span class="text-[0.7rem] text-gray-500">KR · US · EU</span>
          </Flex>
          <div class="mt-0.5 space-y-1.5">
            <div>
              <Flex align="bwc" class="text-[0.72rem] font-bold"><span>US (미국/글로벌)</span><span class="text-blue-700">48% ($48.9K)</span></Flex>
              <div class="h-2 w-full rounded-full bg-gray-200"><div class="h-2 w-[48%] rounded-full bg-blue-600" /></div>
            </div>
            <div>
              <Flex align="bwc" class="text-[0.72rem] font-bold"><span>KR (대한민국)</span><span class="text-emerald-700">36% (₩84.5M)</span></Flex>
              <div class="h-2 w-full rounded-full bg-gray-200"><div class="h-2 w-[36%] rounded-full bg-emerald-600" /></div>
            </div>
            <div>
              <Flex align="bwc" class="text-[0.72rem] font-bold"><span>EU (유로존)</span><span class="text-violet-700">16% (€19.4K)</span></Flex>
              <div class="h-2 w-full rounded-full bg-gray-200"><div class="h-2 w-[16%] rounded-full bg-violet-600" /></div>
            </div>
          </div>
        </Flex>

        <!-- ③ 상품별 판매 TOP 3 (랭킹 바 차트) -->
        <Flex dir="col" gap="1" class="rounded border border-gray-200 bg-gray-50 p-2">
          <Flex align="bwc" class="font-extrabold text-gray-800">
            <span>상품별 판매 TOP 3</span>
            <span class="text-[0.7rem] text-gray-500">수량 기준</span>
          </Flex>
          <div class="mt-0.5 space-y-1.5">
            <div>
              <Flex align="bwc" class="text-[0.72rem] font-bold"><span>1. Lightstick Ver.2</span><span>420개</span></Flex>
              <div class="h-2 w-full rounded-full bg-gray-200"><div class="h-2 w-[92%] rounded-full bg-gray-900" /></div>
            </div>
            <div>
              <Flex align="bwc" class="text-[0.72rem] font-bold"><span>2. Tour T-Shirt</span><span>318개</span></Flex>
              <div class="h-2 w-full rounded-full bg-gray-200"><div class="h-2 w-[70%] rounded-full bg-gray-700" /></div>
            </div>
            <div>
              <Flex align="bwc" class="text-[0.72rem] font-bold"><span>3. Official Hoodie</span><span>195개</span></Flex>
              <div class="h-2 w-full rounded-full bg-gray-200"><div class="h-2 w-[45%] rounded-full bg-gray-500" /></div>
            </div>
          </div>
        </Flex>
      </Grid>

      <!-- 4. 행사별 매출 · 운영 현황 비교 테이블 (행 클릭 → 개별 행사 대시보드 진입) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2 text-[0.82rem] transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="bwc" class="font-extrabold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="4" :inline="false" />
            <span>행사별 매출 · 운영 현황 비교 (클릭 시 해당 행사 전용 대시보드 진입)</span>
          </Flex>
          <span class="rounded bg-blue-50 px-2 py-0.5 text-[0.74rem] text-blue-700">기간 · 지역 · 아티스트별 정렬</span>
        </Flex>

        <div class="space-y-1">
          <Flex align="bwc" class="rounded border-2 border-blue-500 bg-blue-50/40 px-2.5 py-1">
            <Flex align="sc" gap="1.5">
              <span class="rounded bg-emerald-600 px-1.5 py-0.5 text-[0.72rem] font-bold text-white">운영중</span>
              <span class="font-extrabold text-gray-900">[Glendale] 2025 ATEEZ POPUP</span>
              <span class="text-[0.76rem] text-gray-500">US · 08.11~12 · EN</span>
            </Flex>
            <Flex align="sc" gap="2">
              <span class="font-mono font-extrabold text-gray-900">$15,288 (486건)</span>
              <span class="rounded bg-gray-900 px-2 py-0.5 text-[0.74rem] font-bold text-white">행사 대시보드 →</span>
            </Flex>
          </Flex>

          <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2.5 py-1">
            <Flex align="sc" gap="1.5">
              <span class="rounded bg-emerald-600 px-1.5 py-0.5 text-[0.72rem] font-bold text-white">운영중</span>
              <span class="font-extrabold text-gray-900">[Seoul] WINTER MD KSPO DOME</span>
              <span class="text-[0.76rem] text-gray-500">KR · 12.20~21 · KO</span>
            </Flex>
            <Flex align="sc" gap="2">
              <span class="font-mono font-extrabold text-gray-900">₩42,100,000 (912건)</span>
              <span class="rounded border border-gray-300 px-2 py-0.5 text-[0.74rem] font-bold text-gray-700">행사 대시보드 →</span>
            </Flex>
          </Flex>
        </div>
      </Flex>

      <!-- 5. 전사 통합 알림 · 품절 임박 · 미처리 CS 요약 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-3 py-1.5 text-[0.8rem] font-bold transition', boxClass('5', 'border-amber-300 bg-amber-50/50')]"
        @click="toggle('5')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="5" :inline="false" />
          <span class="text-amber-950">전사 실시간 경보:</span>
          <span class="text-red-700">품절 임박 행사 2곳</span>
          <span class="text-gray-400">|</span>
          <span class="text-blue-800">미답변 1:1 문의 4건</span>
          <span class="text-gray-400">|</span>
          <span class="text-orange-800">스태프 비번 초기화 요청 1건</span>
        </Flex>
        <span class="text-[0.74rem] text-gray-600">각 행사 클릭 시 즉시 이동</span>
      </Flex>
    </Flex>
  </AdminShell>
</template>

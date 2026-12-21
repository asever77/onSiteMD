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
  <Grid cols="1.25fr 1fr" gap="3" class="flex-1">
    <!-- 좌측: APP-09 주문 카드 클릭 시 진입하는 공통 주문·결제 상세 (픽업 전 · 픽업 완료 공용) -->
    <Flex dir="col" gap="1.5" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <CustomerTopBar title="주문 · 결제 상세" :show-back="true" back-label="← 목록" :show-home="true" />

      <!-- 1. 주문 상태 요약 헤더 (픽업 전 / 수령완료 / 취소) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.84rem] transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="1" :inline="false" />
            <span class="rounded bg-emerald-600 px-2 py-0.5 text-[0.78rem] font-extrabold text-white">결제완료 · 픽업 전</span>
            <span class="rounded bg-gray-200 px-1.5 py-0.5 text-[0.74rem] font-bold text-gray-700">수령완료 시 배지 전환</span>
          </Flex>
          <span class="rounded bg-sky-100 px-1.5 py-0.5 text-[0.74rem] font-bold text-sky-900">🎁 사은품 대상</span>
        </Flex>
        <div class="font-extrabold text-gray-900">[Glendale] 2025 ATEEZ WORLD TOUR POPUP</div>
        <div class="text-[0.78rem] text-gray-600">
          주문번호 <strong class="font-mono text-gray-900">1615</strong> · 순번 <strong>#15</strong> · 1타임(10:00~11:00) · 08.11 10:15
        </div>
      </Flex>

      <!-- 2. 구매 품목 상세 (전체 품목 · 수령 후 교환/부분환불 반영) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.84rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span>구매 품목 상세 (2건)</span>
          </Flex>
          <span class="text-[0.76rem] text-gray-500">최종 옵션 기준</span>
        </Flex>

        <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2.5 py-1.5">
          <div>
            <div class="font-bold text-gray-900">Tour Short Sleeve T-Shirt × 1</div>
            <div class="text-[0.76rem] font-semibold text-blue-700">옵션: L (수령 후 교환 시 L → XL 표기)</div>
          </div>
          <span class="font-extrabold text-gray-900">$45.00</span>
        </Flex>

        <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2.5 py-1.5">
          <div>
            <div class="font-bold text-gray-900">Tour Short Sleeve T-Shirt (Black / M) × 1</div>
            <div class="text-[0.75rem] text-gray-500">부분 환불 시 취소선·환불 시각 표시</div>
          </div>
          <span class="font-extrabold text-gray-900">$45.00</span>
        </Flex>
      </Flex>

      <!-- 3. 결제 · 판매세 · 환불 명세 (앱 전역 언어 연동) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.83rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span>결제 · 판매세 · 환불 명세 (USD $ · 앱 언어 자동)</span>
          </Flex>
          <span class="rounded bg-blue-50 px-1.5 py-0.5 text-[0.74rem] font-bold text-blue-700 underline">PG 매출전표 ↗</span>
        </Flex>
        <Flex align="bwc" class="text-gray-600"><span>상품 합계 (세전 $90.00 + 판매세 9.2% $8.28)</span><span>$98.28</span></Flex>
        <Flex align="bwc" class="border-t border-gray-200 pt-1 text-[0.94rem] font-extrabold text-gray-900">
          <span>최종 결제 금액</span><span>$98.28</span>
        </Flex>
        <div class="rounded bg-gray-100 px-2 py-1 text-[0.74rem] text-gray-600">
          • <strong>온라인:</strong> Visa ****1234 · [PG 매출전표] / <strong>현장:</strong> 현장 POS 결제(데스크 발급)
        </div>
      </Flex>

      <!-- 4. 상태별 하단 액션 (픽업 전: [주문 취소] + [QR/코드] / 수령완료: [1:1 문의]) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2 text-[0.82rem] font-bold transition', boxClass('4', 'border-red-300 bg-white')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1">
          <StoryboardPin description="4" :inline="false" />
          <span class="text-gray-700">픽업 전(QR 스캔 전) 전용 액션 — 리스트에서는 숨김</span>
        </Flex>
        <Grid cols="2" gap="1.5" class="text-center">
          <div class="rounded-lg border-2 border-red-400 bg-red-50 py-1.5 font-extrabold text-red-700">주문 취소 (APP-12)</div>
          <div class="rounded-lg bg-gray-900 py-1.5 font-extrabold text-white">교환 QR / 코드 보기</div>
        </Grid>
      </Flex>

      <CustomerBottomDock :show-tabs="false" :show-pending-bar="true" />
    </Flex>

    <!-- 우측: 5. 수령완료(PICKED_UP) 화면 예시 + 6. 결제취소·자동취소(CANCELLED/EXPIRED) 화면 예시 -->
    <Flex dir="col" gap="2">
      <!-- 5. 수령완료 (PICKED_UP) 화면 예시 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-xl border-2 p-2.5 shadow-sm transition', boxClass('5', 'border-gray-700 bg-gray-50')]"
        @click="toggle('5')"
      >
        <Flex align="bwc" class="border-b border-gray-200 pb-1">
          <Flex align="sc" gap="1">
            <StoryboardPin description="5" :inline="false" />
            <span class="text-[0.86rem] font-extrabold text-gray-900">[화면 예시] 수령완료 (PICKED_UP)</span>
          </Flex>
          <span class="rounded bg-gray-800 px-1.5 py-0.5 text-[0.72rem] font-bold text-white">취소 버튼 숨김</span>
        </Flex>

        <div class="rounded-lg border border-gray-200 bg-white p-2 text-[0.78rem]">
          <Flex align="bwc">
            <Flex align="sc" gap="1">
              <span class="rounded bg-gray-800 px-1.5 py-0.5 text-[0.72rem] font-bold text-white">수령완료</span>
              <span class="rounded bg-blue-100 px-1.5 py-0.5 text-[0.72rem] font-bold text-blue-800">교환·부분환불</span>
              <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.72rem] font-bold text-emerald-800">✓ 사은품 완료</span>
            </Flex>
            <span class="text-[0.7rem] text-gray-500">QR 만료</span>
          </Flex>
          <div class="mt-1 font-mono text-[0.76rem] font-bold text-gray-700">A-019 · #08 · 수령 08.11 11:04</div>
          <div class="mt-1 space-y-0.5 border-t border-gray-100 pt-1">
            <Flex align="bwc">
              <span>T-Shirt <strong class="text-blue-700">L → XL (현장교환)</strong></span>
              <span class="font-bold">$45.00</span>
            </Flex>
            <Flex align="bwc" class="text-red-600">
              <span class="line-through">T-Shirt Black/M (수령 시 불량·재고0 부분환불 · Q7)</span>
              <span class="font-bold">-$45.00</span>
            </Flex>
          </div>
          <Flex align="bwc" class="mt-1 border-t border-gray-200 pt-1 font-extrabold text-gray-900">
            <span>최종 잔여 결제액 (PG 매출전표 ↗)</span>
            <span>$49.14</span>
          </Flex>
        </div>

        <Flex align="bwc" class="mt-auto text-[0.76rem] font-bold">
          <span class="text-gray-500">불량·교환은 부스에 A-019 제시</span>
          <span class="rounded bg-gray-900 px-2.5 py-1 text-white">이 주문 1:1 문의 →</span>
        </Flex>
      </Flex>

      <!-- 6. 결제취소 / 자동취소 (CANCELLED / EXPIRED) 화면 예시 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-xl border-2 p-2.5 shadow-sm transition', boxClass('6', 'border-red-400 bg-red-50/40')]"
        @click="toggle('6')"
      >
        <Flex align="bwc" class="border-b border-red-200 pb-1">
          <Flex align="sc" gap="1">
            <StoryboardPin description="6" :inline="false" />
            <span class="text-[0.86rem] font-extrabold text-red-950">[화면 예시] 결제취소 · 자동취소</span>
          </Flex>
          <span class="rounded bg-red-600 px-1.5 py-0.5 text-[0.72rem] font-bold text-white">CANCELLED / EXPIRED</span>
        </Flex>

        <div class="rounded-lg border border-red-200 bg-white p-2 text-[0.78rem]">
          <Flex align="bwc">
            <span class="rounded bg-red-600 px-1.5 py-0.5 text-[0.72rem] font-bold text-white">결제취소 완료</span>
            <span class="font-mono text-[0.74rem] text-gray-500">A-031 · 취소 08.11 11:00</span>
          </Flex>
          <div class="mt-1 text-gray-700">
            • 사유: <strong>단순 오주문</strong> <span class="text-gray-400">/</span> <strong class="text-red-700">1타임 미결제 자동취소(EXPIRED)</strong>
          </div>
          <div class="mt-1 space-y-0.5 border-t border-gray-100 pt-1">
            <Flex align="bwc" class="text-gray-500"><span>원결제 금액 (세금 포함)</span><span>$98.28</span></Flex>
            <Flex align="bwc" class="font-bold text-red-600"><span>취소 · 환불 금액 (PG 원승인 취소)</span><span>-$98.28</span></Flex>
            <Flex align="bwc" class="border-t border-gray-200 pt-0.5 font-extrabold text-gray-900">
              <span>최종 결제 금액</span><span>$0.00</span>
            </Flex>
          </div>
          <div class="mt-1 rounded bg-gray-100 px-2 py-0.5 text-[0.72rem] text-gray-600">
            ✓ 선차감 판매재고 즉시 원복 완료 · 카드 취소 영업일 2~5일 소요
          </div>
          <div class="mt-1 rounded border border-amber-300 bg-amber-50 px-2 py-1 text-[0.72rem] font-semibold text-amber-950">
            <strong>[현장결제 미수령·현장환불대기 (ADMIN-05-03)]</strong> 현장 POS 결제 건은 원격 환불 불가 → 당일 부스 POS 또는 1:1 문의로 영수증 제시 환불 안내
          </div>
        </div>

        <Flex align="ec" gap="1.5" class="mt-auto text-[0.76rem] font-bold">
          <span class="rounded border border-gray-300 bg-white px-2.5 py-1 text-gray-700">목록으로</span>
          <span class="rounded bg-gray-900 px-2.5 py-1 text-white">1:1 문의 →</span>
        </Flex>
      </Flex>
    </Flex>
  </Grid>
</template>

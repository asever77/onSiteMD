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
    <!-- 좌측: 수령완료 / 교환·환불 / 취소 주문·결제 상세 화면 -->
    <Flex dir="col" gap="1.5" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <CustomerTopBar title="주문 · 결제 상세" :show-back="true" back-label="← 목록" :show-home="true" />

      <!-- 1. 종료 상태 요약 헤더 (수령완료 / 부분환불 / 취소완료) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.86rem] transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="1" :inline="false" />
            <span class="rounded bg-gray-800 px-2 py-0.5 text-[0.8rem] font-extrabold text-white">수령완료 (PICKED_UP)</span>
            <span class="rounded bg-blue-100 px-1.5 py-0.5 text-[0.76rem] font-bold text-blue-800">교환 · 부분환불 반영</span>
          </Flex>
          <span class="rounded bg-gray-200 px-1.5 py-0.5 text-[0.74rem] font-bold text-gray-600">사용된 QR 만료</span>
        </Flex>
        <div class="font-extrabold text-gray-900">[Glendale] 2025 ATEEZ WORLD TOUR POPUP</div>
        <div class="text-[0.8rem] text-gray-600">
          주문번호 <strong class="font-mono">A-019</strong> · 결제순번 <strong>#08</strong> · 결제 08.11 10:15 / 수령 11:04 (America/Phoenix)
        </div>
      </Flex>

      <!-- 2. 구매 품목 상세 (교환·부분환불 이력 반영) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.86rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span>구매 품목 상세 (2건)</span>
          </Flex>
          <span class="text-[0.78rem] text-gray-500">최종 옵션 기준</span>
        </Flex>

        <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2.5 py-1.5">
          <div>
            <div class="font-bold text-gray-900">Tour Short Sleeve T-Shirt × 1</div>
            <div class="text-[0.78rem] font-semibold text-blue-700">옵션: L → XL (현장 사이즈 교환 완료)</div>
          </div>
          <span class="font-extrabold text-gray-900">$45.00</span>
        </Flex>

        <Flex align="bwc" class="rounded border border-red-200 bg-red-50/50 px-2.5 py-1.5">
          <div>
            <div class="font-bold text-gray-400 line-through">Tour Short Sleeve T-Shirt (Black / M) × 1</div>
            <div class="text-[0.78rem] font-bold text-red-600">부분 환불 완료 (불량 회수 · 08.11 11:18)</div>
          </div>
          <span class="font-bold text-red-600">-$45.00</span>
        </Flex>
      </Flex>

      <!-- 3. 결제 · 판매세 · 환불 명세 (앱 전역 언어 연동) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.85rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span>결제 · 판매세 · 환불 명세 (USD $ · 앱 언어 자동)</span>
          </Flex>
          <span class="rounded bg-blue-50 px-1.5 py-0.5 text-[0.76rem] font-bold text-blue-700 underline">PG 매출전표 ↗</span>
        </Flex>
        <Flex align="bwc" class="text-gray-600"><span>원결제 금액 (세전 $90.00 + 판매세 9.2% $8.28)</span><span>$98.28</span></Flex>
        <Flex align="bwc" class="font-semibold text-red-600"><span>부분 환불 금액 (세금 포함)</span><span>-$49.14</span></Flex>
        <Flex align="bwc" class="border-t border-gray-200 pt-1 text-[0.98rem] font-extrabold text-gray-900">
          <span>최종 잔여 결제액</span><span>$49.14</span>
        </Flex>
        <div class="rounded bg-gray-100 px-2 py-1 text-[0.76rem] text-gray-600">
          • <strong>온라인:</strong> Visa ****1234 (승인 849201) · [PG 매출전표] / <strong>현장:</strong> 현장 POS 결제(데스크 발급)
        </div>
      </Flex>

      <!-- 4. 현장 교환 안내 & 1:1 문의 CTA -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-2.5 py-1.5 text-[0.84rem] font-bold transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="4" :inline="false" />
          <span class="text-gray-700">불량·교환은 현장 부스에 A-019 제시</span>
        </Flex>
        <span class="rounded bg-gray-900 px-2.5 py-1 text-white">이 주문 1:1 문의 →</span>
      </Flex>

      <CustomerBottomDock :show-tabs="false" :show-pending-bar="true" />
    </Flex>

    <!-- 우측: 상태별 화면 분기 가이드 (APP_10_01 / 02 / 03) -->
    <Flex dir="col" gap="2.5">
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border p-3.5 transition', boxClass('5', 'border-blue-300 bg-blue-50/40')]"
        @click="toggle('5')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="5" :inline="false" />
            <span class="text-[1rem] font-extrabold text-blue-950">취소 / 전체환불 주문 표시 변형</span>
          </Flex>
          <span class="rounded bg-red-100 px-1.5 py-0.5 text-[0.78rem] font-bold text-red-700">CANCELLED / REFUNDED</span>
        </Flex>
        <div class="rounded-lg border border-gray-200 bg-white p-2.5 text-[0.86rem] text-gray-700">
          <div class="font-bold text-red-700">취소완료 (또는 전체 환불 완료)</div>
          <div class="mt-1 text-[0.82rem]">
            • 취소 일시(현지시간) · 취소 사유(`오주문` / `미수령 자동 마감` 등)<br>
            • 원결제액 vs 환불 완료액(최종 결제액 <strong>$0.00</strong>)<br>
            • 온라인 PG 취소 소요기간 안내 / 현장결제 대기는 재고 미변동 표기
          </div>
        </div>
      </Flex>

      <div class="flex-1 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-3.5 text-[0.88rem] text-gray-700">
        <div class="font-extrabold text-gray-900">단일 라우트(`/orders/:orderId`) 상태별 3뷰 정리</div>
        <ul class="mt-2 space-y-1.5">
          <li><strong>① 진행 중 QR (`APP_10_01`)</strong>: `PAYMENT_PENDING` (블러 QR + 코드 `A-042`) ↔ `PAID` (실제 1회성 교환 QR + `#15`).</li>
          <li><strong>② 재주문 수정 (`APP_10_02`)</strong>: 현장결제 대기 중 스태프 `[재주문 요청]` 시 품목 편집 + 화면 내 `[퀵 상품 고르기]`.</li>
          <li><strong>③ 종료 주문 상세 (`APP_10_03`, 본 화면)</strong>: `PICKED_UP` / `PARTIALLY_REFUNDED` / `REFUNDED` / `CANCELLED` 건에서 `APP-09` `[주문·결제 상세]` 클릭 시 대형 QR 없이 구매·교환·환불·세금 명세 중심으로 표시.</li>
        </ul>
      </div>
    </Flex>
  </Grid>
</template>

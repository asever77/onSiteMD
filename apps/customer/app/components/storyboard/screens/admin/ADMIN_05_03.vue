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
  <AdminShell active-menu="ADMIN-05">
    <Flex dir="col" gap="2" class="flex-1">
      <!-- 1. 3개 하위 탭 헤더 (② 미수령 일괄 마감 / ③ 상품·일자별 정산 엑셀) -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-2.5 py-1.5 text-[0.84rem] font-bold transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="2.5">
          <StoryboardPin description="1" :inline="false" />
          <span class="pb-0.5 text-gray-500">① 전체 주문 목록</span>
          <span class="border-b-2 border-amber-600 pb-0.5 font-extrabold text-amber-900">② 미수령 일괄 마감</span>
          <span class="border-b-2 border-emerald-700 pb-0.5 font-extrabold text-emerald-900">③ 상품·일자별 정산 엑셀</span>
        </Flex>
        <Flex align="sc" gap="1.5" class="text-[0.74rem]">
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5 text-gray-700">기간: 08.11~08.12 (다일 합산) ▾</span>
          <span class="rounded bg-emerald-600 px-2 py-0.5 font-bold text-white">정산 엑셀 다운로드 (.xlsx)</span>
        </Flex>
      </Flex>

      <!-- 상단: 2. [② 미수령 일괄 마감] -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border-2 p-2.5 text-[0.78rem] transition', boxClass('2', 'border-amber-400 bg-amber-50/40')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="font-extrabold text-amber-950">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span>② 미수령(No-show) 일괄 마감 — 현지 픽업 마감 시각(20:00 America/Phoenix) 도래 시 활성화</span>
          </Flex>
          <Flex align="sc" gap="1.5" class="text-[0.72rem]">
            <span class="rounded border border-amber-500 bg-white px-2 py-0.5 font-bold text-amber-900">⏰ 마감 +30분 연장 &amp; 알림</span>
            <span class="rounded bg-amber-200 px-2 py-0.5 font-bold text-amber-950">스캔 대상 14건 (온라인 11 · 현장 3)</span>
            <span :class="['rounded border px-2.5 py-0.5 font-extrabold', darkBoxClass('2')]">미수령 일괄 마감 실행</span>
          </Flex>
        </Flex>

        <Grid cols="1.35fr 1fr" gap="2">
          <div class="overflow-hidden rounded border border-amber-200 bg-white text-[0.74rem]">
            <Grid cols="0.7fr 0.9fr 1fr 1.6fr 0.9fr" gap="1" class="border-b border-gray-200 bg-gray-100 px-2 py-1 font-extrabold text-gray-700">
              <span>예외 제외</span>
              <span>주문번호</span>
              <span>결제수단</span>
              <span>구매자 · 품목</span>
              <span class="text-right">환불 예정</span>
            </Grid>
            <div class="divide-y divide-gray-100">
              <Grid cols="0.7fr 0.9fr 1fr 1.6fr 0.9fr" gap="1" class="items-center px-2 py-1">
                <span class="font-bold text-gray-400">[ ] 포함</span>
                <span class="font-mono font-bold">A-108</span>
                <span class="text-blue-700 font-bold">온라인 PG</span>
                <span class="truncate">홍길동 · Lightstick × 1</span>
                <span class="text-right font-mono font-bold">$84.08</span>
              </Grid>
              <Grid cols="0.7fr 0.9fr 1fr 1.6fr 0.9fr" gap="1" class="items-center bg-blue-50/50 px-2 py-1">
                <span class="font-bold text-blue-700">[☑] 연장</span>
                <span class="font-mono font-bold">A-114</span>
                <span class="text-blue-700 font-bold">온라인 PG</span>
                <span class="truncate">Jane D. · 현장 연장 승인</span>
                <span class="text-right font-bold text-blue-700">제외됨</span>
              </Grid>
              <Grid cols="0.7fr 0.9fr 1fr 1.6fr 0.9fr" gap="1" class="items-center bg-orange-50/50 px-2 py-1">
                <span class="font-bold text-gray-400">[ ] 포함</span>
                <span class="font-mono font-bold">A-121</span>
                <span class="font-bold text-orange-700">현장 POS</span>
                <span class="truncate">박지민 · T-Shirt × 1</span>
                <span class="text-right font-bold text-orange-800">현장환불대기</span>
              </Grid>
            </div>
          </div>

          <div class="space-y-1 rounded border border-amber-200 bg-white p-2 text-[0.73rem] text-gray-700">
            <div class="font-extrabold text-amber-950">일괄 마감 처리 · 해외 PG 실패 재시도 규칙</div>
            <div>• <strong>온라인 PG</strong>: 원승인 통화 취소 + `saleStock` 원복 + `NOSHOW_REFUNDED` 푸시</div>
            <div>• <strong>현장결제 PAID 미수령</strong>: `미수령·현장환불대기` 별도 상태(실환불 완료 전 매출 오차감 방지)</div>
            <Flex align="bwc" class="rounded border border-red-200 bg-red-50 px-2 py-1 text-[0.7rem]">
              <span class="font-bold text-red-800">PG 처리: 10/11 성공 · 타임아웃 1건 (A-109)</span>
              <span class="rounded bg-red-600 px-1.5 py-0.5 font-bold text-white">실패 건만 재시도</span>
            </Flex>
          </div>
        </Grid>
      </Flex>

      <!-- 하단: 3. [③ 상품·일자별 매출 집계] + 4. [세금 포함 정산 엑셀(.xlsx) & 사은품 정산 시트 규격] -->
      <Grid cols="1.25fr 1fr" gap="2" class="flex-1">
        <!-- 3. 상품·일자별 매출 집계 매트릭스 -->
        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 text-[0.75rem] transition', boxClass('3')]"
          @click="toggle('3')"
        >
          <Flex align="bwc" class="font-extrabold text-gray-900">
            <Flex align="sc" gap="1">
              <StoryboardPin description="3" :inline="false" />
              <span>③ 상품·옵션별 / 날짜별 매출 집계 매트릭스</span>
            </Flex>
            <Flex align="sc" gap="1" class="text-[0.7rem]">
              <span class="rounded bg-gray-900 px-1.5 py-0.5 text-white">상품별 보기</span>
              <span class="rounded bg-gray-100 px-1.5 py-0.5 text-gray-600">날짜별 보기</span>
            </Flex>
          </Flex>

          <div class="overflow-hidden rounded border border-gray-200 bg-white text-[0.72rem]">
            <Grid cols="1.9fr 0.65fr 0.65fr 0.65fr 0.75fr 0.95fr 1.05fr" gap="1" class="border-b border-gray-200 bg-gray-100 px-2 py-1 font-extrabold text-gray-700">
              <span>상품 · 옵션</span>
              <span class="text-right">입고</span>
              <span class="text-right">잔여</span>
              <span class="text-right">불량</span>
              <span class="text-right">08-11</span>
              <span class="text-right">세전 합계</span>
              <span class="text-right text-emerald-800">세후 (9.2%)</span>
            </Grid>
            <div class="divide-y divide-gray-100 font-mono">
              <Grid cols="1.9fr 0.65fr 0.65fr 0.65fr 0.75fr 0.95fr 1.05fr" gap="1" class="items-center px-2 py-1">
                <span class="truncate font-sans font-bold">Tour T-Shirt (M)</span>
                <span class="text-right">100</span>
                <span class="text-right">5</span>
                <span class="text-right text-red-600">2</span>
                <span class="text-right font-bold">93개</span>
                <span class="text-right">$4,185.00</span>
                <span class="text-right font-extrabold text-emerald-800">$4,570.02</span>
              </Grid>
              <Grid cols="1.9fr 0.65fr 0.65fr 0.65fr 0.75fr 0.95fr 1.05fr" gap="1" class="items-center px-2 py-1">
                <span class="truncate font-sans font-bold">Lightstick Ver.2</span>
                <span class="text-right">200</span>
                <span class="text-right">57</span>
                <span class="text-right text-red-600">3</span>
                <span class="text-right font-bold">140개</span>
                <span class="text-right">$9,815.00</span>
                <span class="text-right font-extrabold text-emerald-800">$10,717.98</span>
              </Grid>
              <Grid cols="1.9fr 0.65fr 0.65fr 0.65fr 0.75fr 0.95fr 1.05fr" gap="1" class="items-center bg-emerald-50/70 px-2 py-1 font-extrabold">
                <span class="font-sans text-emerald-950">합계 (세율 9.2%)</span>
                <span class="text-right">300</span>
                <span class="text-right">62</span>
                <span class="text-right text-red-600">5</span>
                <span class="text-right">233개</span>
                <span class="text-right">$14,000.00</span>
                <span class="text-right text-emerald-900">$15,288.00</span>
              </Grid>
            </div>
          </div>
        </Flex>

        <!-- 4. 정산 엑셀(.xlsx) 4색상 그룹 + 사은품 정산 시트 규격 -->
        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 text-[0.74rem] transition', boxClass('4', 'border-emerald-300 bg-emerald-50/40')]"
          @click="toggle('4')"
        >
          <Flex align="bwc" class="font-extrabold text-emerald-950">
            <Flex align="sc" gap="1">
              <StoryboardPin description="4" :inline="false" />
              <span>정산 엑셀 (.xlsx) 시트 &amp; 🎁 사은품 정산 규격</span>
            </Flex>
            <span class="rounded bg-emerald-600 px-1.5 py-0.5 text-[0.68rem] text-white">JumKi 호환</span>
          </Flex>
          <div class="space-y-1 text-[0.72rem]">
            <div class="rounded border border-gray-200 bg-white px-2 py-1">
              <strong class="text-gray-800">① 상품·재고</strong>: 상품명 · 옵션 · 입고 · 잔여(`판매+보류`) · 불량 · 예외출고(비매출) 분리
            </div>
            <div class="rounded border border-blue-200 bg-blue-50/50 px-2 py-1">
              <strong class="text-blue-900">②·③ 일별 판매</strong>: 일자별 판매 수량(`MM-DD Q'ty`) · 세전 금액 · <strong>현장 카드/현금 구분</strong>
            </div>
            <div class="rounded border border-emerald-200 bg-white px-2 py-1">
              <strong class="text-emerald-900">④ 세금 정산</strong>: 총 수량 · 세전 총액 · <strong>`Sales Tax Rate`</strong> · <strong>`Include Sales Tax`</strong>
            </div>
            <div class="rounded border border-sky-200 bg-sky-50 px-2 py-1 font-bold text-sky-950">
              🎁 별도 시트 [사은품 정산]: 구간별 준비 200개 · 지급 142개 · 환불 회수 2개 · 잔여 60개
            </div>
          </div>
        </Flex>
      </Grid>
    </Flex>
  </AdminShell>
</template>

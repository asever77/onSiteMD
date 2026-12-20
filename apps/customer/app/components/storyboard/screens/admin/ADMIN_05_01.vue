<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import AdminShell from '../../chrome/AdminShell.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass } = useScreenPin()
</script>

<template>
  <AdminShell active-menu="ADMIN-05">
  <Flex dir="col" gap="2" class="flex-1">
    <!-- 1. 3개 하위 탭 -->
    <Flex
      align="bwc"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border px-2.5 py-1.5 text-[0.9rem] font-bold transition', boxClass('1')]"
      @click="toggle('1')"
    >
      <Flex align="sc" gap="1.5">
        <StoryboardPin description="1" :inline="false" />
        <span class="rounded bg-gray-900 px-2 py-0.5 text-white">① 전체 주문 · 환불/교환</span>
        <span class="rounded bg-gray-100 px-2 py-0.5 text-gray-600">② 미수령 일괄 마감</span>
        <span class="rounded bg-emerald-100 px-2 py-0.5 text-emerald-900">③ 상품·일자별 정산 엑셀</span>
      </Flex>
      <span class="rounded border border-gray-300 bg-white px-2 py-0.5 text-[0.82rem]">주문별 CSV</span>
    </Flex>

    <!-- 2. 요약 & 검색 바 -->
    <Flex
      align="bwc"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded border px-2.5 py-1.5 text-[0.88rem] transition', boxClass('2')]"
      @click="toggle('2')"
    >
      <Flex align="sc" gap="1.5">
        <StoryboardPin description="2" :inline="false" />
        <span>결제액 <strong>$15,288</strong> (세전 $14,000) · 환불 -$320 · 순매출 <strong>$14,968</strong></span>
      </Flex>
      <span class="text-gray-500">주문번호 / #순번 / 회원 검색 🔍</span>
    </Flex>

    <!-- 3. [환불] 탭 vs 4. [교환] 탭 (1:1 행 펼침 공통 UI) -->
    <Grid cols="2" gap="2" class="flex-1">
      <!-- 3. [환불] 탭 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.88rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="font-extrabold">
          <Flex align="sc" gap="1">
            <StoryboardPin description="3" :inline="false" />
            <span>주문 상세 — [환불] 탭 (1개=1행)</span>
          </Flex>
          <span class="text-[0.82rem] text-blue-700">[☑ 전체 선택]</span>
        </Flex>
        <div class="space-y-1">
          <Flex align="bwc" class="rounded bg-gray-50 px-2 py-1">
            <span>[☑] T-Shirt L #1</span>
            <span class="rounded-full bg-emerald-600 px-2 py-0.5 text-[0.78rem] font-bold text-white">회수품: 정상</span>
          </Flex>
          <Flex align="bwc" class="rounded bg-red-50 px-2 py-1">
            <span>[☑] T-Shirt L #2</span>
            <span class="rounded-full bg-red-600 px-2 py-0.5 text-[0.78rem] font-bold text-white">회수품: 불량</span>
          </Flex>
        </div>
        <div class="mt-auto rounded bg-gray-900 py-1 text-center text-[0.86rem] font-bold text-white">
          환불 확정 (PG 1회 취소 · 판매+1 / 불량+1)
        </div>
      </Flex>

      <!-- 4. [교환] 탭 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.88rem] transition', boxClass('4', 'border-blue-300 bg-blue-50/30')]"
        @click="toggle('4')"
      >
        <Flex align="bwc" class="font-extrabold text-blue-950">
          <Flex align="sc" gap="1">
            <StoryboardPin description="4" :inline="false" />
            <span>주문 상세 — [교환] 탭 (4케이스 통합)</span>
          </Flex>
          <span class="text-[0.8rem] text-gray-500">출고: 판매→보류</span>
        </Flex>
        <div class="space-y-1">
          <Flex align="bwc" class="rounded bg-white px-2 py-1 border border-gray-200">
            <span>[☑] L</span>
            <span class="rounded-full bg-emerald-600 px-1.5 py-0.5 text-[0.75rem] font-bold text-white">정상</span>
            <span class="rounded border border-gray-300 px-1.5 py-0.5 font-mono text-[0.78rem]">XL (가능 5 · 보류) ▾</span>
          </Flex>
          <Flex align="bwc" class="rounded bg-white px-2 py-1 border border-gray-200">
            <span>[☑] L</span>
            <span class="rounded-full bg-red-600 px-1.5 py-0.5 text-[0.75rem] font-bold text-white">불량</span>
            <span class="rounded border border-gray-300 px-1.5 py-0.5 font-mono text-[0.78rem]">L (동일 불량교환) ▾</span>
          </Flex>
        </div>
        <Flex
          align="cc"
          gap="1"
          role="button"
          tabindex="0"
          :class="['mt-auto cursor-pointer rounded border py-1 text-[0.84rem] font-bold transition', boxClass('4-1', 'bg-gray-100 text-gray-500')]"
          @click.stop="toggle('4-1')"
        >
          <StoryboardPin description="4-1" :inline="false" />
          <span>정상 + 동일 옵션 시 [교환 확정] 비활성화 (오조작 방지)</span>
        </Flex>
      </Flex>
    </Grid>

    <!-- 5. ③ 상품·일자별 매출 집계 & 정산 엑셀 (.xlsx) -->
    <Flex
      dir="col"
      gap="1"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border p-2.5 text-[0.85rem] transition', boxClass('5')]"
      @click="toggle('5')"
    >
      <Flex align="bwc" class="font-bold">
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="5" :inline="false" />
          <span>③ 상품·일자별 정산 엑셀 (.xlsx) — [Glendale] 2025 ATEEZ POPUP</span>
        </Flex>
        <span class="rounded bg-emerald-600 px-2 py-0.5 text-white">정산 엑셀 다운로드 (.xlsx)</span>
      </Flex>
      <Grid cols="4" gap="1" class="text-center font-bold">
        <div class="rounded bg-emerald-100 px-1.5 py-1 text-emerald-950">상품·옵션·입고·남은·불량</div>
        <div class="rounded bg-orange-100 px-1.5 py-1 text-orange-950">일일 판매 수량 (08-11~)</div>
        <div class="rounded bg-amber-100 px-1.5 py-1 text-amber-950">일일 판매 금액 (세전)</div>
        <div class="rounded bg-slate-200 px-1.5 py-1 text-slate-900">총수량 · 세전 · Tax 9.2% · 세후</div>
      </Grid>
    </Flex>
  </Flex>
  </AdminShell>
</template>

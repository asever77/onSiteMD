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
      <!-- 1. 3개 하위 탭 & 엑셀/CSV 다운로드 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-2.5 py-1.5 text-[0.86rem] font-bold transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="2.5">
          <StoryboardPin description="1" :inline="false" />
          <span class="border-b-2 border-gray-900 pb-0.5 font-extrabold text-gray-900">① 전체 주문 목록</span>
          <span class="pb-0.5 text-gray-500">② 미수령 일괄 마감</span>
          <span class="pb-0.5 text-emerald-800">③ 상품·일자별 정산 엑셀</span>
        </Flex>
        <Flex align="sc" gap="1.5" class="text-[0.76rem]">
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5 text-gray-700">주문별 CSV</span>
          <span class="rounded bg-emerald-600 px-2 py-0.5 font-bold text-white">정산 엑셀 (.xlsx)</span>
        </Flex>
      </Flex>

      <!-- 2. 매출 요약 · 필터 · 검색 & [카드형 | 테이블형] 전환 토글 -->
      <Flex
        align="bwc"
        wrap
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-2.5 py-1.5 text-[0.78rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="sc" gap="1.5" wrap>
          <StoryboardPin description="2" :inline="false" />
          <span>결제 <strong>$15,288</strong> · 환불 -$320 · 순매출 <strong>$14,968</strong></span>
          <span class="rounded bg-gray-100 px-2 py-0.5 font-bold text-gray-700">상태: 전체 ▾</span>
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5 text-gray-400">주문번호 / #순번 / 회원 검색 🔍</span>
        </Flex>
        <Flex align="sc" gap="0.5" class="rounded border border-gray-300 bg-gray-100 p-0.5 text-[0.74rem] font-bold">
          <span class="rounded bg-gray-900 px-2 py-0.5 text-white">▦ 카드형</span>
          <span class="rounded px-2 py-0.5 text-gray-600">☰ 테이블형</span>
        </Flex>
      </Flex>

      <!-- 3. [▦ 카드형] 전체 주문 리스트 (APP_09_01 스타일 박스 나열) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2 text-[0.74rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="font-extrabold text-gray-900">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span>[▦ 카드형 보기] — APP_09_01 스타일 박스 나열 (클릭 → 상세 팝업)</span>
          </Flex>
          <span class="rounded bg-blue-50 px-2 py-0.5 text-[0.7rem] text-blue-700">총 486건 · 최신순 ↕</span>
        </Flex>

        <Grid cols="3" gap="1.5">
          <Flex dir="col" gap="0.5" class="rounded-lg border border-gray-300 bg-white p-2">
            <Flex align="bwc">
              <span class="font-mono text-[1rem] font-black text-gray-900">1615</span>
              <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.68rem] font-bold text-emerald-800">온라인 · 결제완료</span>
            </Flex>
            <div class="truncate font-bold text-gray-800">Lightstick Ver.2 외 3개 · <strong>$154.00</strong></div>
            <Flex align="bwc" class="text-[0.68rem]">
              <span class="text-gray-500">#15 · 1타임 · 홍길동</span>
              <span class="font-bold text-sky-800">🎁 사은품</span>
            </Flex>
          </Flex>

          <Flex dir="col" gap="0.5" class="rounded-lg border-2 border-orange-500 bg-orange-50/40 p-2">
            <Flex align="bwc">
              <span class="font-mono text-[1rem] font-black text-gray-900">A-042</span>
              <span class="rounded bg-orange-600 px-1.5 py-0.5 text-[0.68rem] font-bold text-white">현장결제 대기</span>
            </Flex>
            <div class="truncate font-bold text-gray-800">Tour T-Shirt 외 1개 · <strong>$98.28</strong></div>
            <Flex align="bwc" class="text-[0.68rem]">
              <span class="font-bold text-red-600">⏰ 11:00 자동취소</span>
              <span class="font-bold text-sky-800">🎁 사은품</span>
            </Flex>
          </Flex>

          <Flex dir="col" gap="0.5" class="rounded-lg border border-gray-200 bg-gray-50 p-2">
            <Flex align="bwc">
              <span class="font-mono text-[1rem] font-black text-gray-700">A-019</span>
              <span class="rounded bg-gray-700 px-1.5 py-0.5 text-[0.68rem] font-bold text-white">수령완료</span>
            </Flex>
            <div class="truncate font-bold text-gray-700">Tour T-Shirt (L→XL) · <strong>$54.60</strong></div>
            <Flex align="bwc" class="text-[0.68rem]">
              <span class="text-gray-500">#08 · 박지민</span>
              <span class="text-emerald-700">✓ 사은품 완료</span>
            </Flex>
          </Flex>
        </Grid>
      </Flex>

      <!-- 4. [☰ 테이블형] 전체 주문 리스트 (정렬 · 클릭 시 상세 팝업) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2 text-[0.74rem] transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="bwc" class="font-extrabold text-gray-900">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="4" :inline="false" />
            <span>[☰ 테이블형 보기] — 정렬 가능 주문 목록 테이블 (행 클릭 → ADMIN_05_02 상세 팝업)</span>
          </Flex>
          <span class="text-[0.7rem] text-gray-500">컬럼 헤더 클릭 시 정렬 ↕</span>
        </Flex>

        <div class="overflow-hidden rounded border border-gray-200 bg-white">
          <Grid cols="0.9fr 0.7fr 0.85fr 0.9fr 2fr 0.95fr 1fr" gap="1" class="border-b border-gray-200 bg-gray-100 px-2 py-1 text-[0.7rem] font-extrabold text-gray-700">
            <span>주문번호 ↕</span>
            <span>순번 ↕</span>
            <span>결제수단</span>
            <span>구매자</span>
            <span>상품 요약</span>
            <span class="text-right">결제금액 ↕</span>
            <span class="text-right">상태</span>
          </Grid>
          <div class="divide-y divide-gray-100 text-[0.73rem]">
            <Grid cols="0.9fr 0.7fr 0.85fr 0.9fr 2fr 0.95fr 1fr" gap="1" class="items-center px-2 py-1">
              <span class="font-mono font-extrabold text-blue-700 underline">1615</span>
              <span class="font-mono">#15 (1타임)</span>
              <span>온라인 PG</span>
              <span>홍길동</span>
              <span class="truncate font-bold">Lightstick Ver.2 외 3개 🎁</span>
              <span class="text-right font-mono font-bold">$154.00</span>
              <span class="ml-auto rounded bg-emerald-100 px-1.5 py-0.5 text-[0.68rem] font-bold text-emerald-800">결제완료</span>
            </Grid>
            <Grid cols="0.9fr 0.7fr 0.85fr 0.9fr 2fr 0.95fr 1fr" gap="1" class="items-center bg-orange-50/50 px-2 py-1">
              <span class="font-mono font-extrabold text-orange-800 underline">A-042</span>
              <span class="font-mono">#42 (1타임)</span>
              <span class="font-bold text-orange-700">현장결제</span>
              <span>김민수</span>
              <span class="truncate font-bold">Tour T-Shirt (M) 외 1개 🎁</span>
              <span class="text-right font-mono font-bold">$98.28</span>
              <span class="ml-auto rounded bg-orange-600 px-1.5 py-0.5 text-[0.68rem] font-bold text-white">현장대기</span>
            </Grid>
            <Grid cols="0.9fr 0.7fr 0.85fr 0.9fr 2fr 0.95fr 1fr" gap="1" class="items-center px-2 py-1">
              <span class="font-mono font-bold text-blue-700 underline">A-019</span>
              <span class="font-mono">#08 (1타임)</span>
              <span>온라인 PG</span>
              <span>박지민</span>
              <span class="truncate">Tour T-Shirt (L→XL) 외 1개</span>
              <span class="text-right font-mono font-bold">$54.60</span>
              <span class="ml-auto rounded bg-gray-700 px-1.5 py-0.5 text-[0.68rem] font-bold text-white">수령완료</span>
            </Grid>
            <Grid cols="0.9fr 0.7fr 0.85fr 0.9fr 2fr 0.95fr 1fr" gap="1" class="items-center bg-red-50/40 px-2 py-1">
              <span class="font-mono text-gray-500 underline">A-031</span>
              <span class="font-mono text-gray-500">#24 (1타임)</span>
              <span class="text-gray-500">현장결제</span>
              <span class="text-gray-500">이서연</span>
              <span class="truncate text-gray-400 line-through">Photo Card Set × 2</span>
              <span class="text-right font-mono text-gray-500">$0.00</span>
              <span class="ml-auto rounded bg-red-600 px-1.5 py-0.5 text-[0.68rem] font-bold text-white">자동취소</span>
            </Grid>
          </div>
        </div>
      </Flex>
    </Flex>
  </AdminShell>
</template>

<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import AdminShell from '../../chrome/AdminShell.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, dangerBoxClass } = useScreenPin()
</script>

<template>
  <AdminShell active-menu="ADMIN-04">
  <Flex dir="col" gap="2.5" class="flex-1">
    <!-- 1. 5종 재고 KPI 스트립 -->
    <Grid
      cols="5"
      gap="1.5"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border p-2 text-center transition', boxClass('1')]"
      @click="toggle('1')"
    >
      <div class="rounded bg-gray-100 p-1.5">
        <Flex align="cc" gap="1">
          <StoryboardPin description="1" :inline="false" />
          <span class="text-[0.82rem] font-bold text-gray-600">총 입고</span>
        </Flex>
        <div class="text-[1.25rem] font-extrabold">1,340</div>
      </div>
      <div class="rounded bg-blue-50 p-1.5 text-blue-900">
        <div class="text-[0.82rem] font-bold">판매 가능 (Sale)</div>
        <div class="text-[1.25rem] font-extrabold">592</div>
      </div>
      <div class="rounded bg-amber-50 p-1.5 text-amber-900">
        <div class="text-[0.82rem] font-bold">보류 (Hold)</div>
        <div class="text-[1.25rem] font-extrabold">50</div>
      </div>
      <div class="rounded bg-emerald-50 p-1.5 text-emerald-900">
        <div class="text-[0.82rem] font-bold">결제완료 (Sold)</div>
        <div class="text-[1.25rem] font-extrabold">693</div>
      </div>
      <div class="rounded bg-red-50 p-1.5 text-red-900">
        <div class="text-[0.82rem] font-bold">불량/분실</div>
        <div class="text-[1.25rem] font-extrabold">5</div>
      </div>
    </Grid>

    <!-- 2. SKU 3분할 실시간 재고 테이블 (정렬 · LIVE 새로고침) -->
    <Flex
      dir="col"
      gap="1.5"
      role="button"
      tabindex="0"
      :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.82rem] transition', boxClass('2')]"
      @click="toggle('2')"
    >
      <Flex align="bwc" class="font-bold">
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="2" :inline="false" />
          <span>SKU별 실시간 3분할 재고 테이블</span>
          <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.72rem] font-extrabold text-emerald-800">● LIVE</span>
        </Flex>
        <Flex align="sc" gap="1.5">
          <span class="rounded border border-orange-300 bg-orange-50 px-2 py-0.5 text-[0.74rem] font-bold text-orange-800">⏰ 타임슬롯 자동취소 → 판매재고 원복</span>
          <span class="rounded bg-amber-100 px-2 py-0.5 text-[0.74rem] text-amber-900">[☑ 판매재고 ≤10]</span>
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5 text-[0.74rem] text-gray-700">↻ 새로고침</span>
        </Flex>
      </Flex>

      <div class="overflow-hidden rounded border border-gray-200 bg-white">
        <Grid cols="2.2fr 0.8fr 0.85fr 0.8fr 0.8fr 0.7fr 1.1fr" gap="1" class="border-b border-gray-200 bg-gray-100 px-2.5 py-1 text-[0.74rem] font-extrabold text-gray-700">
          <span>상품 · 옵션 ↕</span>
          <span class="text-right">입고 ↕</span>
          <span class="text-right text-blue-700">판매 ▲</span>
          <span class="text-right">보류 ↕</span>
          <span class="text-right">판매됨 ↕</span>
          <span class="text-right">불량 ↕</span>
          <span class="text-right">강제 품절</span>
        </Grid>
        <div class="divide-y divide-gray-100 text-[0.78rem]">
          <Grid cols="2.2fr 0.8fr 0.85fr 0.8fr 0.8fr 0.7fr 1.1fr" gap="1" class="items-center bg-red-50/60 px-2.5 py-1.5">
            <span class="font-bold text-blue-800 underline">Tour T-Shirt (Black / M) ↗</span>
            <span class="text-right font-mono">100</span>
            <span class="text-right font-mono font-extrabold text-red-700">0</span>
            <span class="text-right font-mono font-bold text-amber-700">5</span>
            <span class="text-right font-mono">93</span>
            <span class="text-right font-mono font-bold text-red-600">2</span>
            <span class="ml-auto rounded bg-red-600 px-2 py-0.5 text-[0.72rem] font-bold text-white">SOLD OUT ON</span>
          </Grid>
          <Grid cols="2.2fr 0.8fr 0.85fr 0.8fr 0.8fr 0.7fr 1.1fr" gap="1" class="items-center bg-amber-50/50 px-2.5 py-1.5">
            <span class="font-bold text-blue-800 underline">Official Hoodie (L) ↗</span>
            <span class="text-right font-mono">100</span>
            <span class="text-right font-mono font-extrabold text-amber-800">6</span>
            <span class="text-right font-mono font-bold text-amber-700">10</span>
            <span class="text-right font-mono">83</span>
            <span class="text-right font-mono font-bold text-red-600">1</span>
            <span class="ml-auto rounded border border-gray-400 bg-white px-2 py-0.5 text-[0.72rem] font-bold">SOLD OUT OFF</span>
          </Grid>
          <Grid cols="2.2fr 0.8fr 0.85fr 0.8fr 0.8fr 0.7fr 1.1fr" gap="1" class="items-center px-2.5 py-1.5">
            <span class="font-bold text-blue-800 underline">Tour T-Shirt (Black / L) ↗</span>
            <span class="text-right font-mono">150</span>
            <span class="text-right font-mono font-extrabold text-blue-700">42</span>
            <span class="text-right font-mono font-bold text-amber-700">15</span>
            <span class="text-right font-mono">92</span>
            <span class="text-right font-mono text-gray-600">1</span>
            <span class="ml-auto rounded border border-gray-400 bg-white px-2 py-0.5 text-[0.72rem] font-bold">SOLD OUT OFF</span>
          </Grid>
        </div>
      </div>
    </Flex>

    <!-- 3·4. 상품명 클릭 시 재고 수정 팝업 & 이전→변경 증감 히스토리 로그 -->
    <Grid cols="1.05fr 1.15fr" gap="2">
      <!-- 3. 상품명 클릭 팝업: 재고·보류 추가 + 수동 판매완료/불량 수정 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border-2 p-2.5 text-[0.77rem] transition', boxClass('3', 'border-blue-400 bg-blue-50/30')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="font-extrabold text-blue-950">
          <Flex align="sc" gap="1">
            <StoryboardPin description="3" :inline="false" />
            <span>[팝업] SKU 재고·보류·수동 판매완료/불량 수정</span>
          </Flex>
          <span class="rounded bg-blue-600 px-1.5 py-0.5 text-[0.7rem] text-white">상품명 클릭 시</span>
        </Flex>
        <div class="space-y-1 text-[0.73rem]">
          <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2 py-1">
            <span class="font-bold text-gray-800">판매 재고 <span class="font-mono text-gray-500">(기존 0)</span></span>
            <Flex align="sc" gap="1" class="font-mono">
              <span class="rounded border border-blue-300 bg-blue-50 px-1.5 py-0.5 font-sans font-bold text-blue-800">+ 추가 ▾</span>
              <span class="w-10 rounded border border-gray-400 bg-white px-1.5 py-0.5 text-right font-bold">20</span>
              <span class="font-bold text-blue-700">→ 20</span>
            </Flex>
          </Flex>
          <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2 py-1">
            <span class="font-bold text-gray-800">보류 수량 <span class="font-mono text-gray-500">(기존 5)</span></span>
            <Flex align="sc" gap="1" class="font-mono">
              <span class="rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 font-sans font-bold text-amber-800">+ 추가 ▾</span>
              <span class="w-10 rounded border border-gray-400 bg-white px-1.5 py-0.5 text-right font-bold">5</span>
              <span class="font-bold text-amber-700">→ 10</span>
            </Flex>
          </Flex>
          <Flex align="bwc" class="rounded border border-emerald-200 bg-emerald-50/40 px-2 py-1">
            <span class="font-bold text-emerald-950">수동 판매완료 <span class="font-mono text-gray-500">(기존 93)</span></span>
            <Flex align="sc" gap="1" class="font-mono">
              <span class="rounded border border-emerald-300 bg-white px-1.5 py-0.5 font-sans font-bold text-emerald-800">+ 추가 ▾</span>
              <span class="w-10 rounded border border-gray-400 bg-white px-1.5 py-0.5 text-right font-bold">1</span>
              <span class="font-bold text-emerald-700">→ 94</span>
            </Flex>
          </Flex>
          <Flex align="bwc" class="rounded border border-red-200 bg-red-50/40 px-2 py-1">
            <span class="font-bold text-red-950">수동 불량 수정 <span class="font-mono text-gray-500">(기존 2)</span></span>
            <Flex align="sc" gap="1" class="font-mono">
              <span class="rounded border border-red-300 bg-white px-1.5 py-0.5 font-sans font-bold text-red-700">+ 추가 ▾</span>
              <span class="w-10 rounded border border-gray-400 bg-white px-1.5 py-0.5 text-right font-bold">1</span>
              <span class="font-bold text-red-700">→ 3</span>
            </Flex>
          </Flex>
        </div>
        <Flex align="bwc" class="text-[0.73rem]">
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5 text-gray-600">변경 사유 *: 2차 추가 입고 / 현장 검수</span>
          <span class="rounded bg-gray-900 px-2.5 py-0.5 font-bold text-white">수정 반영</span>
        </Flex>
      </Flex>

      <!-- 4. 이전 수량 대비 증감 히스토리 로그 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.75rem] transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="bwc" class="font-extrabold text-gray-900">
          <Flex align="sc" gap="1">
            <StoryboardPin description="4" :inline="false" />
            <span>변동 히스토리 (이전 수량 → 변경 · 증감량 자동 기록)</span>
          </Flex>
          <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5 text-[0.7rem] font-bold">CSV 추출</span>
        </Flex>
        <div class="space-y-0.5 font-mono text-[0.71rem]">
          <Flex align="bwc" class="rounded bg-blue-50/70 px-2 py-0.5">
            <span>11:20 · <strong>판매추가</strong> · 0→20 (<strong class="text-blue-700">+20</strong>)</span>
            <span class="font-sans text-gray-600">2차 입고 · 홍길동</span>
          </Flex>
          <Flex align="bwc" class="rounded bg-amber-50/70 px-2 py-0.5">
            <span>11:05 · <strong>보류추가</strong> · 5→10 (<strong class="text-amber-700">+5</strong>)</span>
            <span class="font-sans text-gray-600">교환 예비 · 홍길동</span>
          </Flex>
          <Flex align="bwc" class="rounded bg-red-50/70 px-2 py-0.5">
            <span>10:42 · <strong>수동불량</strong> · 1→2 (<strong class="text-red-700">+1</strong>)</span>
            <span class="font-sans text-gray-600">오염 검수 · 박지민</span>
          </Flex>
          <Flex align="bwc" class="rounded bg-emerald-50/70 px-2 py-0.5">
            <span>10:18 · <strong>수동판매</strong> · 92→93 (<strong class="text-emerald-700">+1</strong>)</span>
            <span class="font-sans text-gray-600">현장 예외 · 홍길동</span>
          </Flex>
        </div>
      </Flex>
    </Grid>
  </Flex>
  </AdminShell>
</template>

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

      <!-- 사은품(Gift) 실시간 재고 제어 바 -->
      <Flex align="bwc" wrap gap="1.5" class="rounded border border-sky-300 bg-sky-50/70 px-2.5 py-1.5 text-[0.74rem]">
        <Flex align="sc" gap="1.5" wrap>
          <span class="font-extrabold text-sky-950">🎁 사은품 실시간 재고:</span>
          <span class="rounded border border-sky-200 bg-white px-2 py-0.5 font-mono text-sky-950">
            포토카드($50+) 준비 200 · 지급 142 · 불량 2 · <strong>잔여 56</strong>
          </span>
          <span class="rounded border border-sky-200 bg-white px-2 py-0.5 font-mono text-sky-950">
            에코백($100+) 준비 50 · 지급 31 · <strong>잔여 19</strong>
          </span>
        </Flex>
        <Flex align="sc" gap="1" class="text-[0.7rem] font-bold">
          <span class="rounded bg-sky-700 px-1.5 py-0.5 text-white">+ 추가입고/불량</span>
          <span class="rounded border border-red-300 bg-white px-1.5 py-0.5 text-red-700">조기 소진 종료</span>
        </Flex>
      </Flex>
    </Flex>

    <!-- 3·4. 상품명 클릭 시 재고 수정 팝업(3모드 정합성 보장) & 이전→변경 증감 히스토리 로그 -->
    <Grid cols="1.15fr 1.05fr" gap="2">
      <!-- 3. 상품명 클릭 팝업: ① 추가입고 ② 풀 이동(Hold↔Sale·불량출처) ③ 예외출고(매출제외) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border-2 p-2.5 text-[0.76rem] transition', boxClass('3', 'border-blue-400 bg-blue-50/30')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="font-extrabold text-blue-950">
          <Flex align="sc" gap="1">
            <StoryboardPin description="3" :inline="false" />
            <span>[팝업] SKU 재고 제어 (입고 = 판매+보류+판매됨+불량 정합성)</span>
          </Flex>
          <span class="rounded bg-blue-600 px-1.5 py-0.5 text-[0.68rem] text-white">상품명 클릭 시</span>
        </Flex>
        <div class="space-y-1 text-[0.72rem]">
          <Flex align="bwc" class="rounded border border-blue-200 bg-white px-2 py-1">
            <span class="font-bold text-blue-900">① 추가 입고 <span class="font-normal text-gray-500">(총 입고 증가)</span></span>
            <Flex align="sc" gap="1" class="font-mono">
              <span class="rounded bg-blue-50 px-1.5 py-0.5 font-sans font-bold text-blue-800">판매(Sale) ▾</span>
              <span class="rounded border border-gray-400 bg-white px-1.5 py-0.5 font-bold">+20</span>
              <span class="font-bold text-blue-700">입고 100→120</span>
            </Flex>
          </Flex>
          <Flex align="bwc" class="rounded border border-amber-300 bg-amber-50/50 px-2 py-1">
            <span class="font-bold text-amber-950">②-A 풀 이동 <span class="font-normal text-gray-600">(총 입고 불변)</span></span>
            <Flex align="sc" gap="1" class="font-mono">
              <span class="rounded border border-amber-400 bg-white px-1.5 py-0.5 font-sans font-bold text-amber-900">보류 → 판매 (Hold↔Sale) ▾</span>
              <span class="rounded border border-gray-400 bg-white px-1.5 py-0.5 font-bold">5</span>
            </Flex>
          </Flex>
          <Flex align="bwc" class="rounded border border-red-200 bg-red-50/40 px-2 py-1">
            <span class="font-bold text-red-950">②-B 불량 등록 <span class="font-normal text-gray-600">(차감 출처 필수)</span></span>
            <Flex align="sc" gap="1" class="font-mono">
              <span class="rounded border border-red-300 bg-white px-1.5 py-0.5 font-sans font-bold text-red-700">판매(Sale)에서 차감 ▾</span>
              <span class="rounded border border-gray-400 bg-white px-1.5 py-0.5 font-bold">1</span>
              <span class="font-bold text-red-700">불량 +1</span>
            </Flex>
          </Flex>
          <Flex align="bwc" class="rounded border border-purple-200 bg-purple-50/40 px-2 py-1">
            <span class="font-bold text-purple-950">③ 예외 출고 <span class="font-normal text-gray-600">(VIP·스태프 · 매출 제외)</span></span>
            <Flex align="sc" gap="1" class="font-mono">
              <span class="rounded border border-purple-300 bg-white px-1.5 py-0.5 font-sans font-bold text-purple-800">보류에서 차감 ▾</span>
              <span class="rounded border border-gray-400 bg-white px-1.5 py-0.5 font-bold">1</span>
            </Flex>
          </Flex>
        </div>
        <Flex align="bwc" class="text-[0.72rem]">
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5 text-gray-600">변경 사유 *: 2차 추가 입고 / 보류 해제 / VIP 증정</span>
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
            <span>변동 히스토리 (이전 → 변경 · 작업자 기록)</span>
          </Flex>
          <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5 text-[0.7rem] font-bold">CSV 추출</span>
        </Flex>
        <div class="space-y-0.5 font-mono text-[0.7rem]">
          <Flex align="bwc" class="rounded bg-blue-50/70 px-2 py-0.5">
            <span>11:20 · <strong>추가입고</strong> · 입고100→120 (<strong class="text-blue-700">판매+20</strong>)</span>
            <span class="font-sans text-gray-600">2차입고 · 홍길동</span>
          </Flex>
          <Flex align="bwc" class="rounded bg-amber-50/70 px-2 py-0.5">
            <span>11:05 · <strong>Hold→Sale</strong> · 보류5→0 / 판매0→5</span>
            <span class="font-sans text-gray-600">잔여방출 · 홍길동</span>
          </Flex>
          <Flex align="bwc" class="rounded bg-red-50/70 px-2 py-0.5">
            <span>10:42 · <strong>불량(판매차감)</strong> · 판매-1 / 불량+1</span>
            <span class="font-sans text-gray-600">오염검수 · 박지민</span>
          </Flex>
          <Flex align="bwc" class="rounded bg-purple-50/70 px-2 py-0.5">
            <span>10:18 · <strong>예외출고(비매출)</strong> · 보류-1</span>
            <span class="font-sans text-gray-600">VIP증정 · 홍길동</span>
          </Flex>
          <Flex align="bwc" class="rounded bg-sky-50/70 px-2 py-0.5">
            <span>10:05 · <strong>🎁사은품입고</strong> · 포토카드 +100</span>
            <span class="font-sans text-gray-600">추가박스 · 홍길동</span>
          </Flex>
        </div>
      </Flex>
    </Grid>
  </Flex>
  </AdminShell>
</template>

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

    <!-- 2. SKU 3분할 재고 테이블 -->
    <Flex
      dir="col"
      gap="1.5"
      role="button"
      tabindex="0"
      :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.9rem] transition', boxClass('2')]"
      @click="toggle('2')"
    >
      <Flex align="bwc" class="font-bold">
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="2" :inline="false" />
          <span>SKU별 실시간 3분할 재고 테이블</span>
        </Flex>
        <Flex align="sc" gap="1.5">
          <span class="rounded border border-orange-300 bg-orange-50 px-2 py-0.5 text-[0.8rem] font-bold text-orange-800">⏰ 타임슬롯 미결제 자동취소 → 판매재고 자동 원복</span>
          <span class="rounded bg-amber-100 px-2 py-0.5 text-[0.82rem] text-amber-900">[☑ 판매재고 ≤10만 보기]</span>
        </Flex>
      </Flex>
      <div class="space-y-1">
        <Flex align="bwc" class="rounded border border-red-200 bg-red-50/50 px-2.5 py-1.5">
          <span class="font-bold">Tour T-Shirt (Black / M)</span>
          <span class="font-mono">입고 100 | <strong class="text-red-700">판매 0</strong> | <strong class="text-amber-700">보류 5</strong> | 판매됨 93 | 불량 2</span>
          <span class="rounded bg-red-600 px-2 py-0.5 text-[0.82rem] font-bold text-white">SOLD OUT ON</span>
        </Flex>
        <Flex align="bwc" class="rounded border border-gray-200 bg-gray-50 px-2.5 py-1.5">
          <span class="font-bold">Tour T-Shirt (Black / L)</span>
          <span class="font-mono">입고 150 | <strong class="text-blue-700">판매 42</strong> | <strong class="text-amber-700">보류 15</strong> | 판매됨 92 | 불량 1</span>
          <span class="rounded border border-gray-400 bg-white px-2 py-0.5 text-[0.82rem] font-bold">SOLD OUT OFF</span>
        </Flex>
      </div>
    </Flex>

    <!-- 3·4·5. 3대 재고 제어 모달 프리뷰 -->
    <Grid cols="3" gap="2">
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.86rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="sc" gap="1" class="font-extrabold">
          <StoryboardPin description="3" :inline="false" />
          <span>[입고 / 입고 취소]</span>
        </Flex>
        <div>◉ 추가 입고 / ○ 입고 취소</div>
        <div class="text-gray-500">대상(판매/보류) · Tag · 수량 · 사유 필수</div>
      </Flex>

      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.86rem] transition', boxClass('4', 'border-amber-300 bg-amber-50/50')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1" class="font-extrabold text-amber-950">
          <StoryboardPin description="4" :inline="false" />
          <span>[수량 전환 Hold ↔ Sale]</span>
        </Flex>
        <div>◉ 보류 → 판매 / ○ 판매 → 보류</div>
        <div class="text-amber-800">회차별 한정 오픈 · 교환 여유분 확보</div>
      </Flex>

      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.86rem] transition', dangerBoxClass('5')]"
        @click="toggle('5')"
      >
        <Flex align="sc" gap="1" class="font-extrabold">
          <StoryboardPin description="5" :inline="false" />
          <span>[불량/분실 등록] &amp; 로그</span>
        </Flex>
        <div>판매/보류 차감 → 불량 +N 적립</div>
        <div>유형별 변동 이력 CSV 추출</div>
      </Flex>
    </Grid>
  </Flex>
  </AdminShell>
</template>

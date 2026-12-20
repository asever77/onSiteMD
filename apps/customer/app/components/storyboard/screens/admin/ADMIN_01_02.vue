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
  <AdminShell active-menu="ADMIN-01">
  <Flex dir="col" gap="2.5" class="flex-1">
    <!-- 1. 글로벌 컨텍스트 바 -->
    <Flex
      align="bwc"
      wrap
      gap="2"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border px-3 py-2 text-[0.92rem] transition', boxClass('1')]"
      @click="toggle('1')"
    >
      <Flex align="sc" gap="1.5" wrap>
        <StoryboardPin description="1" :inline="false" />
        <span class="rounded border border-gray-300 bg-gray-50 px-2 py-0.5 font-extrabold">2025 ATEEZ GLENDALE · 08.11 ▾</span>
        <span class="rounded bg-gray-900 px-1.5 py-0.5 text-[0.85rem] font-bold text-white">USD $ 🔒 · Tax 9.2%</span>
        <span class="rounded bg-blue-50 px-1.5 py-0.5 text-[0.85rem] font-bold text-blue-700">America/Phoenix</span>
        <span class="rounded bg-emerald-50 px-1.5 py-0.5 text-[0.85rem] font-bold text-emerald-700">결제 GPS ON (공통) · 예외 2명</span>
      </Flex>
      <span class="text-[0.85rem] text-gray-500">30초 자동갱신 ↻</span>
    </Flex>

    <!-- 2. 핵심 KPI 카드 4종 -->
    <Grid
      cols="4"
      gap="2"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('2')]"
      @click="toggle('2')"
    >
      <div class="rounded border border-gray-200 bg-gray-50 p-2">
        <Flex align="sc" gap="1">
          <StoryboardPin description="2" :inline="false" />
          <span class="text-[0.85rem] font-bold text-gray-500">총 판매 금액 (세후)</span>
        </Flex>
        <div class="mt-0.5 text-[1.35rem] font-extrabold text-gray-900">$15,288.00</div>
        <div class="text-[0.8rem] text-gray-500">세전 $14,000 · 온라인 68% / 현장 32%</div>
      </div>
      <div class="rounded border border-gray-200 bg-gray-50 p-2">
        <div class="text-[0.85rem] font-bold text-gray-500">주문 / 픽업 완료</div>
        <div class="mt-0.5 text-[1.35rem] font-extrabold text-gray-900">486 / 342건</div>
        <div class="text-[0.8rem] font-semibold text-orange-600">현장결제 대기 18건 → ADMIN-06</div>
      </div>
      <div class="rounded border border-gray-200 bg-gray-50 p-2">
        <div class="text-[0.85rem] font-bold text-gray-500">이용 회원 수</div>
        <div class="mt-0.5 text-[1.35rem] font-extrabold text-gray-900">412명</div>
        <div class="text-[0.8rem] text-blue-700">GPS 예외 2명 → ADMIN-08</div>
      </div>
      <div class="rounded border border-amber-200 bg-amber-50 p-2">
        <div class="text-[0.85rem] font-bold text-amber-800">현지 픽업 마감 (20:00)</div>
        <div class="mt-0.5 font-mono text-[1.35rem] font-extrabold text-amber-900">02:14:35</div>
        <div class="text-[0.8rem] text-amber-700">미수령 마감 → ADMIN-05 ②</div>
      </div>
    </Grid>

    <!-- 3. 시간별 추이 + 4. 3분할 재고 임박 + 5. 순번푸시/공지 -->
    <Grid cols="1.2fr 1fr" gap="2.5" class="flex-1">
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-3 transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="text-[0.95rem] font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span>시간별 운영 추이 (America/Phoenix 현지시)</span>
          </Flex>
          <span class="text-[0.82rem] text-gray-400">주문 · 매출 · 픽업</span>
        </Flex>
        <div class="flex flex-1 items-end gap-2 rounded border border-dashed border-gray-200 bg-gray-50 px-3 pt-6 pb-2">
          <div v-for="(h, idx) in [35, 65, 90, 75, 55, 80, 45]" :key="idx" class="flex flex-1 flex-col items-center gap-1">
            <div class="w-full rounded-t bg-blue-500/80" :style="{ height: `${h}%` }" />
            <span class="text-[0.8rem] text-gray-500">{{ 10 + idx }}시</span>
          </div>
        </div>
      </Flex>

      <Flex dir="col" gap="2">
        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.9rem] transition', boxClass('4')]"
          @click="toggle('4')"
        >
          <Flex align="bwc" class="font-bold">
            <Flex align="sc" gap="1">
              <StoryboardPin description="4" :inline="false" />
              <span>3분할 재고 임박 경보</span>
            </Flex>
            <span class="text-[0.82rem] text-blue-600">ADMIN-04 →</span>
          </Flex>
          <Flex align="bwc" class="rounded bg-red-50 px-2 py-1 text-red-800">
            <span class="font-bold">T-Shirt Black/M</span>
            <span>판매 <strong>0</strong> · 보류 5 · 불량 2</span>
          </Flex>
          <Flex align="bwc" class="rounded bg-amber-50 px-2 py-1 text-amber-900">
            <span class="font-bold">Hoodie L</span>
            <span>판매 <strong>6</strong> · 보류 10 · 불량 1</span>
          </Flex>
        </Flex>

        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 text-[0.9rem] transition', boxClass('5')]"
          @click="toggle('5')"
        >
          <Flex align="bwc" class="font-bold">
            <Flex align="sc" gap="1">
              <StoryboardPin description="5" :inline="false" />
              <span>타임슬롯 · 순번 푸시 · 공지</span>
            </Flex>
            <span class="text-[0.82rem] text-blue-600">ADMIN-07 →</span>
          </Flex>
          <div>진행 중 <strong>2타임(11~12시 · #101~#200)</strong> · 1타임 현장 자동취소 <strong>4건</strong></div>
          <div class="text-[0.85rem] text-red-600">긴급 배너 ON: B게이트 픽업 대기열 안내</div>
        </Flex>
      </Flex>
    </Grid>
  </Flex>
  </AdminShell>
</template>

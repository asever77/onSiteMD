<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass } = useScreenPin()
</script>

<template>
  <Grid cols="1.25fr 1fr" gap="3" class="flex-1">
    <!-- 모바일 행사 홈 -->
    <Flex dir="col" gap="2" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <!-- 1. 상단 헤더 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border px-2.5 py-1.5 transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="1" :inline="false" />
          <span class="text-[1.15rem] font-extrabold text-gray-900">ON-SITE MD</span>
        </Flex>
        <Flex align="sc" gap="2" class="text-[0.95rem] font-bold">
          <span class="rounded bg-gray-100 px-1.5 py-0.5">KO / EN</span>
          <span class="relative">🔔<span class="ml-0.5 rounded-full bg-red-500 px-1 text-[0.8rem] text-white">2</span></span>
        </Flex>
      </Flex>

      <!-- 2. 진행 중 내 주문 퀵 배너 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-2.5 py-2 transition', boxClass('2', 'border-orange-300 bg-orange-50')]"
        @click="toggle('2')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="2" :inline="false" />
          <div class="text-[0.95rem]">
            <div class="font-extrabold text-orange-900">현장결제 대기 A-042 · 결제 데스크 방문</div>
            <div class="text-[0.85rem] text-orange-700">또는 결제순번 #15 픽업 준비 완료</div>
          </div>
        </Flex>
        <span class="text-[0.95rem] font-bold text-orange-800">QR →</span>
      </Flex>

      <!-- 3. 오늘 오픈 행사 카드 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span class="rounded bg-emerald-600 px-1.5 py-0.5 text-[0.85rem] font-bold text-white">오늘 오픈 OPEN</span>
          </Flex>
          <span class="rounded bg-gray-900 px-1.5 py-0.5 text-[0.85rem] font-bold text-white">USD $ 🔒</span>
        </Flex>
        <div class="flex h-[5.5rem] items-center justify-center rounded bg-gradient-to-r from-gray-800 to-gray-700 text-[1rem] font-bold text-white">
          [16:9 행사 대표 배너] 2025 ATEEZ GLENDALE
        </div>
        <div class="text-[0.95rem]">
          <div class="font-bold text-gray-900">[Glendale] 2025 WORLD TOUR POPUP</div>
          <div class="text-[0.85rem] text-gray-500">2025.08.11 · 10:00~20:00 (America/Phoenix)</div>
        </div>
      </Flex>

      <!-- 4. 오픈 예정 행사 카드 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 opacity-85 transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="4" :inline="false" />
            <span class="rounded bg-gray-200 px-1.5 py-0.5 text-[0.85rem] font-bold text-gray-700">D-2 오픈 예정</span>
          </Flex>
          <span class="rounded bg-gray-200 px-1.5 py-0.5 text-[0.85rem] font-bold text-gray-700">KRW ₩ 🔒</span>
        </Flex>
        <div class="text-[0.95rem] font-bold text-gray-700">2026 WINTER MD SEOUL DAY-2 (KSPO DOME)</div>
      </Flex>

      <!-- 5. 하단 고정 4탭 -->
      <Grid
        cols="4"
        gap="1"
        role="button"
        tabindex="0"
        :class="['mt-auto cursor-pointer rounded-lg border p-1.5 text-center text-[0.9rem] font-bold transition', boxClass('5')]"
        @click="toggle('5')"
      >
        <Flex align="cc" gap="0.5" class="rounded bg-gray-900 py-1 text-white">
          <StoryboardPin description="5" :inline="false" />
          <span>홈</span>
        </Flex>
        <div class="py-1 text-gray-500">상품</div>
        <div class="py-1 text-gray-500">주문</div>
        <div class="py-1 text-gray-500">마이</div>
      </Grid>
    </Flex>

    <!-- 우측: 예정 행사 클릭 시 안내 모달 -->
    <Flex dir="col" gap="2.5">
      <Flex
        dir="col"
        gap="2"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border p-4 transition', boxClass('4-1')]"
        @click="toggle('4-1')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="4-1" :inline="false" />
            <span class="text-[1.1rem] font-extrabold text-gray-900">행사 미오픈 안내 모달</span>
          </Flex>
          <span class="rounded bg-gray-100 px-1.5 py-0.5 text-[0.9rem] text-gray-500">Modal</span>
        </Flex>
        <p class="rounded border border-gray-200 bg-gray-50 p-3 text-[1rem] text-gray-700">
          행사 당일(<strong>2026.12.21, Asia/Seoul</strong>) <strong>10:00</strong>에 MD 상품이 오픈됩니다.
        </p>
        <div class="rounded bg-gray-900 py-1.5 text-center text-[1rem] font-bold text-white">확인</div>
      </Flex>

      <div class="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-3.5 text-[0.95rem] text-gray-600">
        <div class="font-bold text-gray-800">노출 제어 규칙 (ADMIN-02 연동)</div>
        <ul class="mt-1.5 list-disc space-y-1 pl-4">
          <li><code>isVisibleToUser: true</code> 행사만 표시</li>
          <li><code>event.timezone</code> 기준 오늘 날짜가 <code>eventDate</code>일 때만 클릭 오픈</li>
          <li>구 <code>Purchase Pass</code> 배지 완전 제거</li>
        </ul>
      </div>
    </Flex>
  </Grid>
</template>

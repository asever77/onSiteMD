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
    <Flex dir="col" gap="1.5" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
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
        <div class="mx-auto flex aspect-square w-36 items-center justify-center rounded bg-gradient-to-r from-gray-800 to-gray-700 text-center text-[0.9rem] font-bold text-white">
          [1:1 행사 대표 이미지]<br>2025 ATEEZ GLENDALE
        </div>
        <div class="text-[0.92rem]">
          <div class="font-bold text-gray-900">[Glendale] 2025 WORLD TOUR POPUP</div>
          <div class="text-[0.84rem] text-gray-500">2025.08.11 · 10:00~20:00 (America/Phoenix)</div>
        </div>
      </Flex>

      <!-- 4. 오픈 예정 행사 카드 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2 opacity-85 transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="4" :inline="false" />
            <span class="rounded bg-gray-200 px-1.5 py-0.5 text-[0.82rem] font-bold text-gray-700">D-2 오픈 예정</span>
          </Flex>
          <span class="rounded bg-gray-200 px-1.5 py-0.5 text-[0.82rem] font-bold text-gray-700">KRW ₩ 🔒</span>
        </Flex>
        <div class="text-[0.92rem] font-bold text-gray-700">2026 WINTER MD SEOUL DAY-2 (KSPO DOME)</div>
      </Flex>

      <!-- 5. 하단 고정 4탭 (홈 · 장바구니 · 픽업 QR[결제완료 시 활성] · 마이) -->
      <Grid
        cols="4"
        gap="1"
        role="button"
        tabindex="0"
        :class="['mt-auto cursor-pointer rounded-lg border p-1.5 text-center text-[0.86rem] font-bold transition', boxClass('5')]"
        @click="toggle('5')"
      >
        <Flex align="cc" gap="0.5" class="rounded bg-gray-900 py-1 text-white">
          <StoryboardPin description="5" :inline="false" />
          <span>홈</span>
        </Flex>
        <Flex align="cc" gap="0.5" class="rounded bg-white py-1 text-gray-700">
          <span>장바구니</span>
          <span class="rounded-full bg-blue-600 px-1 text-[0.74rem] text-white">2</span>
        </Flex>
        <Flex align="cc" gap="0.5" class="rounded border border-emerald-500 bg-emerald-50 py-1 text-emerald-800">
          <span>픽업 QR</span>
          <span class="rounded-full bg-emerald-600 px-1 text-[0.74rem] text-white">1</span>
        </Flex>
        <div class="py-1 text-gray-500">마이</div>
      </Grid>

      <!-- 2. 전역 최하단 내 교환타임 고정 바 (교환타임 배정 시 APP-01/10 제외 전 페이지 최하단 고정) -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border-2 px-2.5 py-2 shadow-sm transition', boxClass('2', 'border-blue-500 bg-blue-50')]"
        @click="toggle('2')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="2" :inline="false" />
          <div class="text-[0.83rem] leading-tight">
            <div class="font-extrabold text-blue-950">🎫 내 교환타임 1타임 (10:00~11:00) · #15 (A-042) 외 1건</div>
            <div class="text-[0.75rem] font-semibold text-blue-800">교환타임 배정 시 상시 고정 · 온라인 미취소 / 현장 미결제 11:00 자동취소</div>
          </div>
        </Flex>
        <span class="shrink-0 rounded bg-blue-600 px-2 py-0.5 text-[0.78rem] font-bold text-white">QR/목록 →</span>
      </Flex>
    </Flex>

    <!-- 우측: 예정 행사 클릭 시 안내 모달 + 전역 바 / 픽업 QR 분리 규칙 -->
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
        <p class="rounded border border-gray-200 bg-gray-50 p-3 text-[0.98rem] text-gray-700">
          행사 당일(<strong>2026.12.21, Asia/Seoul</strong>) <strong>10:00</strong>에 MD 상품이 오픈됩니다.
        </p>
        <div class="rounded bg-gray-900 py-1.5 text-center text-[0.98rem] font-bold text-white">확인</div>
      </Flex>

      <div class="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-3 text-[0.85rem] text-gray-700">
        <div class="font-extrabold text-gray-900">전역 교환타임 고정 바 · 예외/빈 상태 규칙</div>
        <ul class="mt-1.5 space-y-1.5">
          <li><strong>🎫 배정 완료 바</strong>: 온라인·현장 구분 없이 교환타임 배정 시 <code>APP-01/08/10</code> 제외 전 페이지 최하단 고정 (수령완료·취소 시 소멸).</li>
          <li><strong>⏳ 타임 미배정 대기 바 (#351~ · ADMIN-07 연동)</strong>: 슬롯 초과 주문은 <strong>"교환 타임 배정 대기 중 (자동취소 미작동)"</strong> 오렌지/앰버 바 노출 → 추가 타임 오픈 시 자동 배정 &amp; 푸시.</li>
          <li><strong>🟢 하단 [픽업 QR] 탭</strong>: 진행 중 주문 1건 → <code>APP-10</code> 직행 / 2건+ → <code>APP-09</code> 목록 오픈.</li>
          <li><strong>📭 행사 0건 (투어 휴식기 Empty)</strong>: "현재 예정된 현장 MD 행사가 없습니다" 안내 + 기존 주문내역(`APP-09`) 조회 바로가기 유지.</li>
        </ul>
      </div>
    </Flex>
  </Grid>
</template>

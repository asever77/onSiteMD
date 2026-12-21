<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" gap="2" class="flex-1">
    <Flex align="bwc" class="rounded-lg border border-gray-300 bg-gray-50 px-3 py-1.5 text-[0.9rem]">
      <Flex align="sc" gap="1.5">
        <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5 text-[0.8rem] font-extrabold text-gray-700">← 목록</span>
        <span class="font-extrabold text-gray-900">주문 · 결제 상세 (A-042)</span>
      </Flex>
      <Flex align="sc" gap="1.5">
        <span class="rounded bg-emerald-50 px-2 py-0.5 text-[0.78rem] font-bold text-emerald-800">
          하단 [픽업 QR] · 전역 교환타임 바 1건 직행 (본 화면 진입 시 전역 바 숨김)
        </span>
        <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5 text-[0.8rem] font-bold text-gray-700">🏠 홈</span>
      </Flex>
    </Flex>

    <!-- 상단: 결제 전(블러 더미 QR + 오버레이) → 결제 후(실제 1회성 교환 QR) 2단 비교 -->
    <Grid cols="2" gap="3" class="flex-1">
      <!-- 1. 현장결제 대기 (PAYMENT_PENDING) -->
      <Flex
        dir="col"
        gap="2"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border-2 p-3 transition', boxClass('1', 'border-orange-400 bg-orange-50/40')]"
        @click="toggle('1')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="1" :inline="false" />
            <span class="rounded bg-orange-500 px-2 py-0.5 text-[0.9rem] font-extrabold text-white">결제 전 · 현장결제 대기</span>
          </Flex>
          <Flex align="sc" gap="1.5">
            <span class="font-mono text-[0.8rem] text-gray-500">pickupQrToken: null</span>
            <span
              role="button"
              tabindex="0"
              :class="['cursor-pointer rounded border px-1.5 py-0.5 text-[0.8rem] font-bold transition', boxClass('1-1')]"
              @click.stop="toggle('1-1')"
            >
              <StoryboardPin description="1-1" :inline="false" class="mr-0.5" />↻
            </span>
          </Flex>
        </Flex>

        <!-- 블러 더미 QR 배경 + 전면 고대비 코드 + 조회 전용 1D 바코드 (ADMIN-06-01 스캔용) -->
        <div class="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-lg border border-orange-200 bg-white p-3">
          <div class="pointer-events-none grid grid-cols-5 gap-1.5 opacity-20 blur-[3px] select-none">
            <div v-for="n in 25" :key="n" :class="['h-4 w-4 rounded-xs', n % 2 === 0 ? 'bg-gray-900' : 'bg-gray-300']" />
          </div>
          <div class="absolute inset-x-3 rounded-xl border-2 border-gray-900 bg-white/95 px-3 py-2 text-center shadow-lg">
            <div class="text-[0.8rem] font-bold text-orange-700">현장결제 코드 · 순번 #42 (1타임 10:00~11:00)</div>
            <div class="mt-0.5 font-mono text-[2rem] leading-tight font-black tracking-wider text-gray-900">A-042</div>
            <!-- ADMIN-06-01 빠른 조회 전용 1D 바코드 (픽업 토큰 미포함) -->
            <div class="mx-auto mt-1 flex w-4/5 flex-col items-center rounded border border-gray-300 bg-gray-50 px-2 py-1">
              <div class="font-mono text-[0.75rem] leading-none font-black tracking-[0.18em] text-gray-900">|| ||| | || ||| | ||</div>
              <div class="text-[0.68rem] font-semibold text-gray-500">조회 전용 바코드 (ADMIN-06-01 · 픽업 토큰 없음)</div>
            </div>
            <div class="mt-1 text-[0.78rem] font-bold text-emerald-700">재고 확보 완료 ✓ · 미배정(#351~)은 배정 시 타이머 시작</div>
            <div class="mt-0.5 rounded bg-red-50 px-2 py-0.5 text-[0.74rem] font-extrabold text-red-700">
              ⏰ 11:00까지 미결제 시 자동 취소 &amp; 재고 반환
            </div>
          </div>
        </div>

        <Flex align="ec" class="rounded border border-gray-200 bg-white px-2.5 py-1.5 text-[0.86rem] font-bold">
          <span class="rounded border border-red-300 px-2.5 py-0.5 text-red-600">주문 취소</span>
        </Flex>
      </Flex>

      <!-- 2. 결제완료 (PAID) — 실제 교환 QR 즉시 전환 -->
      <Flex
        dir="col"
        gap="2"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border-2 p-3 transition', boxClass('2', 'border-emerald-500 bg-emerald-50/40')]"
        @click="toggle('2')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="rounded bg-emerald-600 px-2 py-0.5 text-[0.9rem] font-extrabold text-white">결제 후 · 결제순번 #15</span>
          </Flex>
          <Flex align="sc" gap="1">
            <span class="rounded bg-violet-100 px-1.5 py-0.5 text-[0.74rem] font-bold text-violet-900">☀ 밝기최대·WakeLock</span>
            <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.78rem] font-bold text-emerald-800">오프라인 저장 ✓</span>
          </Flex>
        </Flex>

        <Flex dir="col" align="cc" gap="1.5" class="flex-1 rounded-lg border border-emerald-200 bg-white p-3">
          <div class="flex h-[13rem] w-[13rem] items-center justify-center rounded-lg border-4 border-gray-900 bg-white font-mono text-[1rem] font-black text-gray-900">
            [실제 1회성 QR]
          </div>
          <div class="text-[0.92rem] font-bold text-gray-900">주문번호 A-042 · 1타임(10:00~11:00) · B게이트</div>
          <div class="text-[0.78rem] font-semibold text-emerald-700">※ 온라인 결제는 미방문 유지 · 타임 미배정(#351~)은 배정 대기 안내</div>
          <Flex align="bwc" class="w-full rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-[0.78rem] font-bold text-sky-950">
            <span>🎁 사은품 대상 (포토카드 1종 · 읽기 전용)</span>
            <span class="rounded bg-sky-100 px-2 py-0.5 text-sky-800">스태프 체크 시 완료 전환</span>
          </Flex>
        </Flex>

        <!-- 3. 2단계 픽업 상태 트래커 (즉석 픽업 · 스캔 취소 시 복귀) -->
        <Flex
          align="bwc"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded border px-2 py-1.5 text-[0.82rem] font-bold transition', boxClass('3')]"
          @click.stop="toggle('3')"
        >
          <StoryboardPin description="3" :inline="false" />
          <span class="text-emerald-700">● 결제완료 (취소가능)</span>
          <span class="text-gray-400">⇄ 스태프 스캔/취소</span>
          <span class="text-gray-400">→ 수령완료</span>
        </Flex>
      </Flex>
    </Grid>

    <!-- 하단: 품목(현장 교환/환불 반영) + 하단 액션 -->
    <Grid cols="1.4fr 1fr" gap="2.5">
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.92rem] transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="4" :inline="false" />
          <span>품목 대조 · 현장 교환/환불 실시간 반영</span>
        </Flex>
        <Flex align="bwc">
          <span>Tour T-Shirt <strong class="text-blue-700">L → XL (현장 교환 완료)</strong></span>
          <span>1개</span>
        </Flex>
        <Flex align="bwc" class="text-gray-400">
          <span class="line-through">Photo Card Pack (부분 환불 완료)</span>
          <span class="text-red-600">환불됨</span>
        </Flex>
      </Flex>

      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.84rem] transition', boxClass('5')]"
        @click="toggle('5')"
      >
        <Flex align="bwc" class="font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="5" :inline="false" />
            <span>결제·판매세 명세 (구 APP-11 통합 · 앱 언어)</span>
          </Flex>
          <span class="rounded border border-red-300 px-1.5 py-0.5 text-[0.78rem] text-red-600">주문 취소(스캔 전)</span>
        </Flex>
        <Flex align="bwc" class="text-gray-600">
          <span>세전 $90.00 + 판매세(9.2%) $8.28</span>
          <span class="font-extrabold text-gray-900">최종 $98.28 (잔여 $49.14)</span>
        </Flex>
        <Flex align="bwc" class="rounded bg-gray-50 px-2 py-1 text-[0.78rem]">
          <span><strong>온라인:</strong> Visa ****1234 · <span class="font-bold text-blue-700 underline">PG 매출전표 ↗</span></span>
          <span class="text-gray-500"><strong>현장:</strong> 데스크 POS 발급</span>
        </Flex>
      </Flex>
    </Grid>
  </Flex>
</template>

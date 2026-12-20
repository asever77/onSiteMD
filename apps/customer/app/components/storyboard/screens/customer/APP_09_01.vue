<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import CustomerBottomDock from '../../chrome/CustomerBottomDock.vue'
import CustomerTopBar from '../../chrome/CustomerTopBar.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass } = useScreenPin()
</script>

<template>
  <Grid cols="1.35fr 1fr" gap="3" class="flex-1">
    <!-- 좌측: 간결한 단일 주문 내역 리스트 (탭 없음 · 4번 삭제 · 취소는 상세 진입 시) -->
    <Flex dir="col" gap="1.5" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <CustomerTopBar title="주문 내역" :show-back="false" :show-home="true" :show-bell="true" />

      <!-- 1. 온라인 결제 카드 (대형 주문번호 + [교환 QR] + 대표상품 외 N개 + 사은품 대상 배지) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border border-gray-300 bg-white p-2.5 shadow-xs transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="bwc" class="text-[0.75rem] text-gray-500">
          <Flex align="sc" gap="1">
            <StoryboardPin description="1" :inline="false" />
            <span>08.11 · 1타임(10:00~11:00) · #15</span>
          </Flex>
          <span class="rounded bg-emerald-50 px-1.5 py-0.5 font-bold text-emerald-700">온라인 · 결제완료</span>
        </Flex>

        <Flex align="bwc">
          <span class="font-mono text-[1.6rem] leading-none font-black tracking-tight text-gray-900">1615</span>
          <span class="rounded-lg bg-gray-900 px-3 py-1.5 text-[0.82rem] font-extrabold text-white">교환 QR 보기</span>
        </Flex>

        <Flex align="sc" gap="2" class="rounded-lg bg-gray-50 p-2">
          <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-gray-300 text-[0.7rem] font-bold text-gray-600">IMG</div>
          <div class="flex-1 leading-snug">
            <div class="text-[0.86rem] font-extrabold text-gray-900">OFFICIAL LIGHTSTICK 외 3개</div>
            <div class="text-[0.84rem] font-bold text-gray-700">결제금액 <strong>USD $154.00</strong></div>
          </div>
          <span class="text-gray-400">›</span>
        </Flex>

        <Flex align="bwc" class="rounded bg-sky-50 px-2 py-1 text-[0.76rem] font-bold text-sky-900">
          <span>🎁 사은품 대상 (포토카드 1종)</span>
          <span class="text-sky-700">픽업 QR 스캔 시 스태프 지급</span>
        </Flex>
      </Flex>

      <!-- 2. 현장결제 대기 카드 (오렌지 테두리 강조 · [현장결제 코드] 버튼 · 나머지 동일) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border-2 p-2.5 shadow-xs transition', boxClass('2', 'border-orange-500 bg-orange-50/40')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="text-[0.75rem]">
          <Flex align="sc" gap="1">
            <StoryboardPin description="2" :inline="false" />
            <span class="font-bold text-orange-900">08.11 · 1타임(10:00~11:00) · #42</span>
          </Flex>
          <span class="rounded bg-red-100 px-1.5 py-0.5 font-extrabold text-red-700">⏰ 11:00 미결제 자동취소</span>
        </Flex>

        <Flex align="bwc">
          <span class="font-mono text-[1.6rem] leading-none font-black tracking-tight text-gray-900">A-042</span>
          <span class="rounded-lg bg-orange-600 px-3 py-1.5 text-[0.82rem] font-extrabold text-white">현장결제 코드</span>
        </Flex>

        <Flex align="sc" gap="2" class="rounded-lg bg-white/90 p-2">
          <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-orange-200 text-[0.7rem] font-bold text-orange-900">IMG</div>
          <div class="flex-1 leading-snug">
            <div class="text-[0.86rem] font-extrabold text-gray-900">Tour T-Shirt 외 1개</div>
            <div class="text-[0.84rem] font-bold text-gray-700">결제금액 <strong>USD $98.28</strong></div>
          </div>
          <span class="text-gray-400">›</span>
        </Flex>

        <Flex align="bwc" class="rounded bg-sky-50 px-2 py-1 text-[0.76rem] font-bold text-sky-900">
          <span>🎁 사은품 대상 (포토카드 1종)</span>
          <span class="text-sky-700">픽업 QR 스캔 시 스태프 지급</span>
        </Flex>
      </Flex>

      <!-- 3. 수령완료 / 종료 카드 (동일 단일 리스트 내 간결 표시) -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border border-gray-200 bg-white px-2.5 py-2 text-[0.8rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="3" :inline="false" />
          <span class="font-mono text-[1rem] font-black text-gray-700">A-019</span>
          <div>
            <div class="font-bold text-gray-700">Tour T-Shirt 외 1개 · $54.60</div>
            <div class="text-[0.73rem] text-gray-500">✓ 수령완료 · ✓ 사은품 지급 완료</div>
          </div>
        </Flex>
        <span class="font-bold text-gray-400">상세 ›</span>
      </Flex>

      <CustomerBottomDock active-tab="qr" :show-tabs="true" :show-pending-bar="true" />
    </Flex>

    <!-- 우측: 리스트 구성 및 사은품·취소 정책 메모 (별도 핀 없음) -->
    <Flex dir="col" gap="2.5">
      <div class="rounded-xl border border-gray-200 bg-white p-3.5 text-[0.86rem] text-gray-700 shadow-xs">
        <div class="text-[0.98rem] font-extrabold text-gray-900">주문 내역 리스트 핵심 UX 규칙</div>
        <ul class="mt-2 space-y-2">
          <li><strong>① 탭 없는 단일 리스트</strong>: 당일 주문은 보통 1~2건이므로 탭 없이 온라인(`1`) · 현장결제(`2`, 오렌지 테두리 강조) · 수령완료(`3`)를 한 화면에 간결히 표시.</li>
          <li><strong>② 최소 정보 + 대형 주문번호</strong>: 주문번호 · 대표 상품 이미지 1개(`상품명 외 N개`) · 결제금액 · 사은품 대상 여부 + 우측 핵심 버튼(`교환 QR 보기` vs `현장결제 코드`).</li>
          <li><strong>③ 주문 취소는 상세(`APP-10`)에서만</strong>: 리스트에서는 실수 클릭 방지를 위해 취소 버튼을 숨기고, 카드 클릭 후 상세 페이지 진입 시에만 취소 버튼 제공.</li>
        </ul>
      </div>

      <div class="rounded-xl border-2 border-dashed border-sky-300 bg-sky-50/50 p-3.5 text-[0.86rem] text-sky-950">
        <div class="text-[0.96rem] font-extrabold">🎁 사은품 지급 프로세스 (QR 스캔 → 고객 화면 버튼 생성)</div>
        <ul class="mt-2 space-y-1.5 text-[0.83rem]">
          <li>• <strong>QR 스캔 전(`APP-09`)</strong>: 오클릭 방지를 위해 버튼 없이 <strong>`🎁 사은품 대상` 안내 배지만 표시</strong>.</li>
          <li>• <strong>스태프 QR 스캔 시(`APP-10`)</strong>: 스태프가 교환 QR을 찍는 순간 <strong>고객 화면에 `[🎁 사은품 교환]` 버튼이 자동 생성</strong> → 스태프가 고객 화면의 버튼을 직접 클릭하고 사은품 전달 완료(`✓ 사은품 전달 완료` 전환).</li>
        </ul>
      </div>
    </Flex>
  </Grid>
</template>

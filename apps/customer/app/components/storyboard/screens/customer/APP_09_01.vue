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
  <Grid cols="1.2fr 1fr" gap="3" class="flex-1">
    <!-- 좌측: 픽업 QR 리스트 (결제완료 · 수령완료) & 마이 전체 주문내역 -->
    <Flex dir="col" gap="2" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <CustomerTopBar title="픽업 QR · 주문 목록" :show-back="false" :show-home="true" :show-bell="true" />

      <!-- 1. 진입별 필터 탭 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border p-1.5 transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1" wrap class="text-[0.84rem] font-bold">
          <StoryboardPin description="1" :inline="false" />
          <span class="rounded bg-emerald-600 px-2 py-0.5 text-white">픽업 대기 (결제완료 · 1)</span>
          <span class="rounded bg-gray-200 px-2 py-0.5 text-gray-700">수령완료 (1)</span>
        </Flex>
        <div class="pl-6 text-[0.76rem] text-gray-500">
          ※ [픽업 QR] 탭: <strong>픽업 대기 · 수령완료</strong>만 표시 / [마이 → 전체 주문]: 취소·환불·현장대기 포함 전체
        </div>
      </Flex>

      <!-- 2. 결제완료 / 픽업 대기 카드 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="rounded bg-blue-600 px-1.5 py-0.5 text-[0.82rem] font-bold text-white">결제순번 #15</span>
            <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.82rem] font-bold text-emerald-800">결제완료 · 온라인</span>
          </Flex>
          <span class="rounded bg-amber-50 px-1.5 py-0.5 text-[0.78rem] font-bold text-amber-800">취소가능 (스캔 전)</span>
        </Flex>
        <div class="text-[0.92rem] font-bold">Official Hoodie (XL) · $71.00</div>
        <Flex align="ec" gap="1.5" class="text-[0.86rem] font-bold">
          <span class="rounded border border-red-300 px-2 py-0.5 text-red-600">주문 취소</span>
          <span class="rounded bg-gray-900 px-2.5 py-0.5 text-white">교환 QR 보기</span>
        </Flex>
      </Flex>

      <!-- 3. 수령완료 / 교환 반영 카드 -->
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
            <span class="rounded bg-gray-700 px-1.5 py-0.5 text-[0.82rem] font-bold text-white">수령완료 · 교환반영</span>
            <span class="font-mono text-[0.9rem] font-bold">#08 · A-019</span>
          </Flex>
          <span class="text-[0.92rem] font-extrabold">$54.60</span>
        </Flex>
        <div class="text-[0.86rem] text-gray-600">Tour T-Shirt (L → XL 현장 교환 완료)</div>
        <Flex align="ec" gap="1.5" class="text-[0.86rem] font-bold">
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5">주문·결제 상세</span>
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5">1:1 문의</span>
        </Flex>
      </Flex>

      <CustomerBottomDock active-tab="qr" :show-tabs="true" :show-pending-bar="true" />
    </Flex>

    <!-- 우측: 현장결제 대기 개별 목록 (전역 하단 주황색 리마인드 바 클릭 시 2건+ 오픈) -->
    <Flex
      dir="col"
      gap="2"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-xl border-2 p-3 shadow-sm transition', boxClass('4', 'border-orange-400 bg-orange-50/40')]"
      @click="toggle('4')"
    >
      <Flex align="bwc">
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="4" :inline="false" />
          <span class="text-[1.02rem] font-extrabold text-orange-950">현장결제 대기 개별 목록</span>
        </Flex>
        <span class="rounded bg-orange-500 px-1.5 py-0.5 text-[0.78rem] font-bold text-white">전역 바 클릭 시</span>
      </Flex>

      <div class="rounded border border-orange-300 bg-orange-100/70 px-2.5 py-1.5 text-[0.82rem] font-semibold text-orange-950">
        ⚠️ 결제 완료 전까지 재고가 확보되지 않습니다. 결제 데스크에 코드를 제시해 주세요.
      </div>

      <Flex dir="col" gap="1.5" class="rounded-lg border border-orange-300 bg-white p-2.5">
        <Flex align="bwc">
          <span class="font-mono text-[1rem] font-black text-gray-900">A-042</span>
          <span class="text-[0.8rem] text-gray-500">08.11 10:12 (Phoenix)</span>
        </Flex>
        <div class="text-[0.88rem] font-bold">Tour T-Shirt (M) × 2 · $98.28</div>
        <Flex align="ec" gap="1.5" class="text-[0.84rem] font-bold">
          <span class="rounded border border-gray-300 px-2 py-0.5 text-gray-700">취소</span>
          <span class="rounded bg-orange-600 px-2.5 py-0.5 text-white">현장결제 코드 보기</span>
        </Flex>
      </Flex>

      <Flex dir="col" gap="1.5" class="rounded-lg border border-orange-300 bg-white p-2.5">
        <Flex align="bwc">
          <span class="font-mono text-[1rem] font-black text-gray-900">A-057</span>
          <span class="text-[0.8rem] text-gray-500">08.11 10:25 (Phoenix)</span>
        </Flex>
        <div class="text-[0.88rem] font-bold">Photo Card Set × 1 · $16.38</div>
        <Flex align="ec" gap="1.5" class="text-[0.84rem] font-bold">
          <span class="rounded border border-gray-300 px-2 py-0.5 text-gray-700">취소</span>
          <span class="rounded bg-orange-600 px-2.5 py-0.5 text-white">현장결제 코드 보기</span>
        </Flex>
      </Flex>

      <div class="mt-auto rounded bg-white/90 px-2.5 py-1.5 text-[0.8rem] text-gray-600">
        • 대기 1건이면 전역 주황 바 클릭 시 <strong>APP-10 코드 화면 바로 직행</strong><br>
        • 데스크 결제 완료 즉시 본 목록에서 제거되고 <strong>하단 [픽업 QR] 탭</strong>으로 이동
      </div>
    </Flex>
  </Grid>
</template>

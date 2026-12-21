<script setup lang="ts">
import { Flex } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import CustomerBottomDock from '../../chrome/CustomerBottomDock.vue'
import CustomerTopBar from '../../chrome/CustomerTopBar.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, dangerBoxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" align="cc" class="flex-1 rounded border border-gray-200 bg-gray-100/70 p-3">
    <Flex dir="col" gap="1.5" class="w-full max-w-[38rem] flex-1 rounded-xl border-2 border-gray-800 bg-white p-3.5 shadow-sm">
      <CustomerTopBar title="주문 취소 신청" :show-back="true" :show-home="true" />
      <!-- 1. 상태 검증 헤더 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border px-2.5 py-2 transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="1" :inline="false" />
          <span class="text-[1rem] font-extrabold">주문 취소 신청 · A-042 (#15)</span>
        </Flex>
        <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.85rem] font-bold text-emerald-800">결제완료 (취소가능)</span>
      </Flex>

      <!-- 2. 전체/품목별 선택 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border p-2.5 text-[0.95rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="2" :inline="false" />
          <span>[☑] 전체 선택 (부분 취소 가능 — 온라인 PG)</span>
        </Flex>
        <div class="rounded bg-gray-50 p-2">[☑] Tour T-Shirt (Black / L) × 1 — $49.14</div>
        <div class="rounded bg-gray-50 p-2">[ ] Official Cap × 1 — $32.76</div>
        <div class="rounded border border-amber-300 bg-amber-50 px-2 py-1 text-[0.8rem] font-bold text-amber-950">
          ⚠️ 부분 취소 시 잔여 세전 금액($30.00)이 사은품 기준($50.00) 미만으로 변경되어 <strong>포토카드 사은품 대상에서 제외</strong>됩니다.
        </div>
      </Flex>

      <!-- 3. 사유 & 환불 안내 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded border p-2.5 text-[0.92rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="3" :inline="false" />
          <span>취소 사유 선택 &amp; 환불 안내</span>
        </Flex>
        <div class="flex flex-wrap gap-2 text-[0.9rem]">
          <span>◉ 오주문</span><span>○ 단순 변심</span><span>○ 중복 결제</span><span>○ 기타</span>
        </div>
        <div class="rounded bg-blue-50 p-2 text-[0.84rem] text-blue-900">
          • 온라인 PG: 원승인 통화 PG 자동 취소 (국내 즉시 / 해외 3~7영업일)<br>
          • 현장결제 완료 / 수령 완료 건: 현장 부스 스태프(ADMIN-06 ③)에게 주문번호 제시<br>
          • 스태프 QR 스캔 시 취소 잠금(409) · 스태프 <strong>[↩ 스캔 취소]</strong> 시 즉시 취소 가능 복귀
        </div>
      </Flex>

      <!-- 4. 취소 확정 CTA -->
      <Flex
        align="cc"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border py-2 text-[1.05rem] font-bold transition', dangerBoxClass('4')]"
        @click="toggle('4')"
      >
        <StoryboardPin description="4" :inline="false" />
        <span>선택 상품 취소 확정 ($49.14 환불 · 판매재고 원복)</span>
      </Flex>

      <CustomerBottomDock :show-tabs="false" :show-pending-bar="true" />
    </Flex>
  </Flex>
</template>

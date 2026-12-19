<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" align="cc" class="flex-1 rounded border border-gray-200 bg-gray-100/70 p-3">
    <Flex dir="col" gap="2" class="w-full max-w-[40rem] flex-1 rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <div class="border-b border-gray-200 pb-1 text-[1.1rem] font-extrabold text-gray-900">
        주문서 · 듀얼 결제 (APP-08)
      </div>

      <!-- 1. 주문자 & GPS 배지 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-2.5 py-2 text-[0.92rem] transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="1" :inline="false" />
          <span>홍길동 · fan@example.com · 010-****-5678</span>
        </Flex>
        <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.85rem] font-bold text-emerald-800">GPS 통과 ✓</span>
      </Flex>

      <!-- 2. 세전 / 판매세 / 최종 금액 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.95rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span>결제 금액 상세 (USD $ 🔒)</span>
          </Flex>
          <span class="text-[0.85rem] text-gray-500">Tour T-Shirt L × 2</span>
        </Flex>
        <Flex align="bwc" class="text-gray-600"><span>상품 금액 (세전)</span><span>$90.00</span></Flex>
        <Flex align="bwc" class="text-gray-600"><span>현지 판매세 (Sales Tax 9.2%)</span><span>+$8.28</span></Flex>
        <Flex align="bwc" class="border-t border-gray-200 pt-1 text-[1.1rem] font-extrabold text-gray-900">
          <span>최종 결제 금액</span><span>$98.28</span>
        </Flex>
      </Flex>

      <!-- 3. 듀얼 결제 방법 선택 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2.5 transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="sc" gap="1.5" class="text-[0.95rem] font-bold">
          <StoryboardPin description="3" :inline="false" />
          <span>결제 방법 선택 (행사 설정 연동)</span>
        </Flex>
        <Grid cols="2" gap="2">
          <div class="rounded-lg border-2 border-blue-600 bg-blue-50/70 p-2 text-[0.9rem]">
            <div class="font-extrabold text-blue-900">◉ ① 온라인 카드결제 (PG)</div>
            <div class="mt-0.5 text-[0.82rem] text-blue-800">승인 즉시 재고 확보 · 교환 QR &amp; #N 바로 발급 (간편결제 제외)</div>
          </div>
          <div
            role="button"
            tabindex="0"
            :class="['cursor-pointer rounded-lg border p-2 text-[0.9rem] transition', boxClass('3-1', 'border-orange-300 bg-orange-50/70')]"
            @click.stop="toggle('3-1')"
          >
            <Flex align="sc" gap="1">
              <StoryboardPin description="3-1" :inline="false" />
              <span class="font-extrabold text-orange-900">○ ② 현장결제</span>
            </Flex>
            <div class="mt-0.5 text-[0.82rem] font-semibold text-red-700">A게이트 결제 데스크 방문 · 결제 완료 전 재고 미확보</div>
          </div>
        </Grid>
      </Flex>

      <!-- 4. 필수 약관 동의 -->
      <Flex
        align="sc"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border px-2.5 py-1.5 text-[0.9rem] transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <StoryboardPin description="4" :inline="false" />
        <span>[☑] 당일 20:00(현지시간) 미수령 자동 마감 및 약관 동의</span>
      </Flex>

      <!-- 5. 결제 / 주문 확정 CTA -->
      <Flex
        align="cc"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border py-2 text-[1.05rem] font-bold transition', darkBoxClass('5')]"
        @click="toggle('5')"
      >
        <StoryboardPin description="5" :inline="false" />
        <span>$98.28 카드 결제하기 / 현장결제 주문번호 받기</span>
      </Flex>
    </Flex>
  </Flex>
</template>

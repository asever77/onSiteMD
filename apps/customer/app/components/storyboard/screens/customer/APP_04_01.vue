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
    <Flex dir="col" gap="2" class="w-full max-w-[38rem] flex-1 rounded-xl border-2 border-gray-800 bg-white p-3 shadow-sm">
      <!-- 1. 이미지 캐러셀 -->
      <Flex
        align="cc"
        role="button"
        tabindex="0"
        :class="['relative h-[10rem] cursor-pointer rounded-lg border bg-gray-100 transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <StoryboardPin description="1" :inline="false" class="absolute top-2 left-2" />
        <span class="text-[1rem] font-bold text-gray-500">[상품 다중 이미지 캐러셀 1 / 5]</span>
        <span class="absolute right-2 bottom-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[0.8rem] text-white">1 / 5</span>
      </Flex>

      <!-- 2. 가격 · 세금 · 마감 고지 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="text-[1.1rem] font-extrabold text-gray-900">Tour Short Sleeve T-Shirt</span>
          </Flex>
          <span class="text-[1.2rem] font-extrabold text-gray-900">$45.00</span>
        </Flex>
        <Flex align="bwc" class="text-[0.88rem] text-gray-600">
          <span>판매세 9.2% 결제 시 별도 합산</span>
          <span class="font-bold text-red-600">당일 20:00 (현지시간) 수령 마감 · 배송 불가</span>
        </Flex>
      </Flex>

      <!-- 3. 옵션 선택 & 4. 수량 스테퍼 -->
      <Grid cols="1.3fr 1fr" gap="2">
        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('3')]"
          @click="toggle('3')"
        >
          <Flex align="sc" gap="1">
            <StoryboardPin description="3" :inline="false" />
            <span class="text-[0.95rem] font-bold">옵션 선택 (판매 재고 기준)</span>
          </Flex>
          <div class="rounded border border-gray-300 bg-gray-50 px-2 py-1 text-[0.95rem]">Black / L (구매 가능) ▾</div>
          <div class="text-[0.82rem] text-gray-400">Black / M — SOLD OUT (비활성)</div>
        </Flex>

        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('4')]"
          @click="toggle('4')"
        >
          <Flex align="sc" gap="1">
            <StoryboardPin description="4" :inline="false" />
            <span class="text-[0.95rem] font-bold">수량 (최대 2개)</span>
          </Flex>
          <Flex align="bwc" class="rounded border border-gray-300 px-2 py-1 text-[1rem] font-bold">
            <span>−</span><span>2</span><span class="text-gray-300">+ (잠금)</span>
          </Flex>
          <div class="text-[0.8rem] text-gray-500">담기 시 재고 미차감</div>
        </Flex>
      </Grid>

      <!-- 5. 상세 / 규정 탭 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2.5 transition', boxClass('5')]"
        @click="toggle('5')"
      >
        <Flex align="sc" gap="2" class="border-b border-gray-200 pb-1 text-[0.95rem] font-bold">
          <StoryboardPin description="5" :inline="false" />
          <span class="border-b-2 border-gray-900 pb-0.5 text-gray-900">상품 상세</span>
          <span class="text-gray-400">수령·교환·환불 규정 (ADMIN-11)</span>
        </Flex>
        <div class="text-[0.9rem] text-gray-500">국문/영문 상세 이미지 또는 HTML 영역...</div>
      </Flex>

      <!-- 6. 장바구니 담기 CTA -->
      <Flex
        align="cc"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border py-2 text-[1.05rem] font-bold transition', darkBoxClass('6')]"
        @click="toggle('6')"
      >
        <StoryboardPin description="6" :inline="false" />
        <span>장바구니 담기 ($90.00)</span>
      </Flex>
    </Flex>
  </Flex>
</template>

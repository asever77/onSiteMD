<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import CustomerBottomDock from '../../chrome/CustomerBottomDock.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" align="cc" class="flex-1 rounded border border-gray-200 bg-gray-100/70 p-3">
    <Flex dir="col" gap="2" class="w-full max-w-[38rem] flex-1 rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <!-- 1. 상단 컨텍스트 바 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border px-2.5 py-1.5 transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="1" :inline="false" />
          <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5 text-[0.8rem] font-extrabold text-gray-700">←</span>
          <span class="text-[1rem] font-extrabold">ATEEZ GLENDALE</span>
          <span class="rounded bg-gray-900 px-1.5 py-0.5 text-[0.82rem] font-bold text-white">USD $ 🔒</span>
          <span class="rounded bg-blue-50 px-1.5 py-0.5 text-[0.82rem] font-semibold text-blue-700">Tax 9.2% 별도</span>
        </Flex>
        <Flex align="sc" gap="1.5" class="text-[0.88rem] font-bold">
          <span>🛒<span class="ml-0.5 rounded-full bg-blue-600 px-1.5 text-[0.78rem] text-white">2</span></span>
          <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5 text-[0.78rem] text-gray-700">🏠 홈</span>
        </Flex>
      </Flex>

      <!-- 2. 긴급 공지 배너 + 사은품 프로모션 배너 (ADMIN-02 연동 · 세전 합계 기준) -->
      <Flex dir="col" gap="1">
        <Flex
          align="bwc"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded border px-2.5 py-1 transition', boxClass('2', 'border-red-300 bg-red-50 text-red-800')]"
          @click="toggle('2')"
        >
          <Flex align="sc" gap="1.5" class="text-[0.88rem] font-bold">
            <StoryboardPin description="2" :inline="false" />
            <span>[긴급] 후디 Black M 품절 · B게이트 픽업 안내</span>
          </Flex>
          <span class="text-[0.84rem]">보기 &gt;</span>
        </Flex>
        <Flex
          align="bwc"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded border px-2.5 py-1 text-[0.82rem] font-bold transition', boxClass('2-1', 'border-sky-300 bg-sky-50 text-sky-900')]"
          @click="toggle('2-1')"
        >
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2-1" :inline="false" />
            <span>🎁 사은품(세전 기준): $50+ 포토카드 1종 · $100+ 에코백</span>
          </Flex>
          <span class="rounded bg-sky-200 px-1.5 py-0.5 text-[0.74rem] text-sky-950">소진 시 자동종료</span>
        </Flex>
      </Flex>

      <!-- 3. 2단 카테고리 필터 (단독 1팀 숨김 / 합동 2팀+ 자동 노출 · 공용 굿즈 분류) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border p-2 transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1">
            <StoryboardPin description="3" :inline="false" />
            <span class="rounded bg-gray-900 px-2 py-0.5 text-[0.86rem] font-bold text-white">전체</span>
            <span class="rounded bg-gray-100 px-2 py-0.5 text-[0.86rem] font-semibold text-gray-700">ATEEZ</span>
            <span class="rounded bg-gray-100 px-2 py-0.5 text-[0.86rem] font-semibold text-gray-700">xikers</span>
            <span class="rounded bg-gray-100 px-2 py-0.5 text-[0.86rem] text-gray-500">공통 MD</span>
          </Flex>
          <span class="rounded bg-violet-50 px-1.5 py-0.5 text-[0.76rem] font-bold text-violet-700">합동(2팀+)만 노출</span>
        </Flex>
        <Flex gap="1" class="text-[0.88rem] font-semibold">
          <span class="rounded-full bg-blue-600 px-2 py-0.5 text-white">전체</span>
          <span class="rounded-full border border-gray-300 bg-white px-2 py-0.5">응원봉</span>
          <span class="rounded-full border border-gray-300 bg-white px-2 py-0.5">의류</span>
          <span class="rounded-full border border-gray-300 bg-white px-2 py-0.5">포토카드</span>
        </Flex>
      </Flex>

      <!-- 4. 상품 2열 그리드 -->
      <Grid cols="2" gap="2" class="flex-1 content-start">
        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('4')]"
          @click="toggle('4')"
        >
          <div class="relative flex h-[7.5rem] items-center justify-center rounded bg-gray-200 text-[0.9rem] text-gray-500">
            <StoryboardPin description="4" :inline="false" class="absolute top-1.5 left-1.5" />
            <span>[1번 대표 썸네일]</span>
          </div>
          <div class="text-[0.95rem] font-bold text-gray-900">Tour Short Sleeve T-Shirt</div>
          <Flex align="bwc">
            <span class="text-[1rem] font-extrabold text-gray-900">$45.00</span>
            <span class="rounded bg-gray-100 px-1 text-[0.8rem] text-gray-600">1인 최대 2개</span>
          </Flex>
        </Flex>

        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('4-1')]"
          @click="toggle('4-1')"
        >
          <div class="relative flex h-[7.5rem] items-center justify-center rounded bg-gray-300 text-[0.9rem]">
            <StoryboardPin description="4-1" :inline="false" class="absolute top-1.5 left-1.5 z-10" />
            <span class="rounded bg-black/80 px-2.5 py-1 text-[1rem] font-extrabold text-white">SOLD OUT</span>
          </div>
          <div class="text-[0.95rem] font-bold text-gray-400">Official Light Stick Ver.2</div>
          <div class="text-[0.85rem] text-red-600">판매 재고(saleStock) 0 → 즉시 품절</div>
        </Flex>

        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2 transition']"
        >
          <div class="relative flex h-[7rem] items-center justify-center rounded bg-gray-200 text-[0.86rem] text-gray-500">
            <span>[1번 대표 썸네일]</span>
          </div>
          <div class="text-[0.92rem] font-bold text-gray-900">Tour Zip-Up Hoodie (Black)</div>
          <Flex align="bwc">
            <span class="text-[0.96rem] font-extrabold text-gray-900">$75.00</span>
            <span class="rounded bg-gray-100 px-1 text-[0.78rem] text-gray-600">1인 최대 2개</span>
          </Flex>
        </Flex>

        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2 transition']"
        >
          <div class="relative flex h-[7rem] items-center justify-center rounded bg-gray-200 text-[0.86rem] text-gray-500">
            <span>[1번 대표 썸네일]</span>
          </div>
          <div class="text-[0.92rem] font-bold text-gray-900">Photo Card Pack (Random 3ea)</div>
          <Flex align="bwc">
            <span class="text-[0.96rem] font-extrabold text-gray-900">$15.00</span>
            <span class="rounded bg-gray-100 px-1 text-[0.78rem] text-gray-600">1인 최대 5개</span>
          </Flex>
        </Flex>
      </Grid>

      <!-- 5. 플로팅 장바구니 바 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-3 py-2 text-[1rem] font-bold transition', darkBoxClass('5')]"
        @click="toggle('5')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="5" :inline="false" />
          <span>2개 담김 · $90.00</span>
        </Flex>
        <span>장바구니 보기 →</span>
      </Flex>

      <CustomerBottomDock :show-tabs="false" :show-pending-bar="true" />
    </Flex>
  </Flex>
</template>

<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass, dangerBoxClass } = useScreenPin()
</script>

<template>
  <Grid cols="1.1fr 1fr" gap="3" class="flex-1">
    <!-- 좌측: 장바구니 화면 -->
    <Flex dir="col" gap="2" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <div class="border-b border-gray-200 pb-1.5 text-[1.1rem] font-extrabold text-gray-900">
        장바구니 (APP-07)
      </div>

      <!-- 1. 품목 리스트 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2.5 transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="bwc" class="text-[0.95rem] font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="1" :inline="false" />
            <span>[☑] 전체 선택 (2)</span>
          </Flex>
          <span class="text-gray-400">선택 삭제</span>
        </Flex>
        <div class="rounded border border-gray-200 bg-gray-50 p-2 text-[0.95rem]">
          <div class="font-bold">[☑] Tour T-Shirt (Black / L) × 2</div>
          <div class="text-gray-600">$90.00</div>
        </div>
        <div class="rounded border border-red-200 bg-red-50/70 p-2 text-[0.9rem] text-red-700">
          <span class="font-bold">[ ] Light Stick Ver.2</span> · 품절됨 — 결제 자동 제외
        </div>
      </Flex>

      <!-- 2. 금액 요약 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.95rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="2" :inline="false" />
          <span>예상 결제 금액</span>
        </Flex>
        <Flex align="bwc" class="text-gray-600"><span>상품 소계</span><span>$90.00</span></Flex>
        <Flex align="bwc" class="text-gray-600"><span>예상 판매세 (9.2%)</span><span>+$8.28</span></Flex>
        <Flex align="bwc" class="border-t border-gray-200 pt-1 text-[1.05rem] font-extrabold"><span>최종 예정액</span><span>$98.28</span></Flex>
      </Flex>

      <!-- 3. 단일 결제하기 CTA -->
      <Flex
        align="cc"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border py-2 text-[1.05rem] font-bold transition', darkBoxClass('3')]"
        @click="toggle('3')"
      >
        <StoryboardPin description="3" :inline="false" />
        <span>결제하기 ($98.28 · GPS 위치 확인)</span>
      </Flex>
    </Flex>

    <!-- 우측: GPS 실패 모달 & 예외 요청 QR (확정 UX ②) -->
    <Flex dir="col" gap="2.5">
      <!-- 4. GPS 실패 모달 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border p-3 transition', dangerBoxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="4" :inline="false" />
            <span class="text-[1.05rem] font-extrabold">GPS 위치 확인 실패 모달</span>
          </Flex>
          <span class="rounded bg-white/70 px-1.5 py-0.5 text-[0.85rem] font-bold">반경 300m 외</span>
        </Flex>
        <p class="text-[0.9rem]">
          행사장 반경 내에서만 결제할 수 있습니다. 실내 GPS 오류 시 스태프에게 예외 승인을 요청하세요.
        </p>
        <Grid cols="2" gap="1.5" class="text-center text-[0.95rem] font-bold">
          <div class="rounded border border-red-300 bg-white py-1 text-red-700">위치 다시 확인</div>
          <div class="rounded bg-red-700 py-1 text-white">현장 GPS 예외 요청</div>
        </Grid>
      </Flex>

      <!-- 5. 예외 요청 QR 시트 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-xl border p-3 transition', boxClass('5')]"
        @click="toggle('5')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="5" :inline="false" />
            <span class="text-[1.05rem] font-extrabold text-gray-900">현장 GPS 예외 요청 QR</span>
          </Flex>
          <span class="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[0.85rem] font-bold text-amber-800">유효 14:52</span>
        </Flex>

        <Flex dir="col" align="cc" gap="1" class="rounded-lg border border-gray-200 bg-gray-50 py-3">
          <div class="flex h-[6rem] w-[6rem] items-center justify-center rounded border-2 border-gray-900 bg-white font-mono text-[0.85rem] font-extrabold">
            [예외 QR]
          </div>
          <div class="font-mono text-[1.4rem] font-black tracking-widest text-gray-900">G-014</div>
          <div class="text-[0.88rem] text-gray-500">가까운 스태프에게 이 화면을 보여주세요</div>
        </Flex>

        <Flex
          align="bwc"
          role="button"
          tabindex="0"
          :class="['mt-auto cursor-pointer rounded border px-2.5 py-1.5 text-[0.9rem] font-bold transition', boxClass('5-1', 'border-emerald-300 bg-emerald-50 text-emerald-800')]"
          @click.stop="toggle('5-1')"
        >
          <Flex align="sc" gap="1">
            <StoryboardPin description="5-1" :inline="false" />
            <span>승인 시: 1인 결제 계속하기 활성화</span>
          </Flex>
          <span class="underline">새로고침</span>
        </Flex>
      </Flex>
    </Flex>
  </Grid>
</template>

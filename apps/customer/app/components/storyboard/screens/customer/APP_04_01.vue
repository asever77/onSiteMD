<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import CustomerBottomDock from '../../chrome/CustomerBottomDock.vue'
import CustomerTopBar from '../../chrome/CustomerTopBar.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass, dangerBoxClass } = useScreenPin()
</script>

<template>
  <Grid cols="1.25fr 1fr" gap="3" class="flex-1">
    <!-- 좌측: 모바일 상품 상세 & 다중 옵션 선택 -->
    <Flex dir="col" gap="1.5" class="rounded-xl border-2 border-gray-800 bg-white p-3 shadow-sm">
      <CustomerTopBar title="상품 상세" :show-back="true" :show-home="true" :show-cart="true" />
      <!-- 1. 이미지 캐러셀 -->
      <Flex
        align="cc"
        role="button"
        tabindex="0"
        :class="['relative h-[16rem] cursor-pointer rounded-lg border bg-gray-100 transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <StoryboardPin description="1" :inline="false" class="absolute top-2 left-2" />
        <span class="text-[0.98rem] font-bold text-gray-500">[1:1 대표 이미지 · 핀치 확대 지원]</span>
        <span class="absolute right-2 bottom-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[0.78rem] text-white">1:1 대표</span>
      </Flex>

      <!-- 2. 가격 · 세금 · 현장 픽업 마감 고지 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="text-[1.05rem] font-extrabold text-gray-900">Tour Short Sleeve T-Shirt</span>
          </Flex>
          <span class="text-[1.12rem] font-extrabold text-gray-900">$45.00</span>
        </Flex>
        <Flex align="bwc" class="text-[0.84rem] text-gray-600">
          <span>판매세 9.2% 결제 시 별도 합산</span>
          <span class="font-bold text-red-600">당일 20:00 (현지시간) 현장 픽업 마감</span>
        </Flex>
      </Flex>

      <!-- 3. 다중 옵션 추가 드롭다운 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span class="text-[0.9rem] font-bold text-gray-800">옵션 선택 (다중 누적 · 판매 재고 기준)</span>
          </Flex>
          <span class="text-[0.78rem] text-gray-400">XL — SOLD OUT</span>
        </Flex>
        <Flex align="bwc" class="rounded border border-gray-300 bg-gray-50 px-2.5 py-1 text-[0.88rem] text-gray-700">
          <span>옵션을 선택해 추가하세요 (M / L / XL 품절)</span>
          <span>▾</span>
        </Flex>
      </Flex>

      <!-- 4. 선택된 다중 옵션 리스트 & 개별 수량 스테퍼 (1인 한도 합산) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('4', 'border-blue-300 bg-blue-50/40')]"
        @click="toggle('4')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="4" :inline="false" />
            <span class="text-[0.9rem] font-bold text-blue-950">선택한 옵션 목록 (합산 한도 3개)</span>
          </Flex>
          <span class="rounded bg-blue-100 px-1.5 py-0.5 text-[0.76rem] font-bold text-blue-800">합계 3 / 3개</span>
        </Flex>
        <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2 py-1 text-[0.86rem]">
          <span class="font-bold text-gray-900">Black / M</span>
          <Flex align="sc" gap="1.5">
            <Flex align="sc" gap="1.5" class="rounded border border-gray-300 px-1.5 py-0.5 font-bold">
              <span>−</span><span>2</span><span class="text-gray-300">+</span>
            </Flex>
            <span class="w-[3.9rem] text-right font-extrabold">$90.00</span>
            <span class="text-gray-400">✕</span>
          </Flex>
        </Flex>
        <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2 py-1 text-[0.86rem]">
          <span class="font-bold text-gray-900">Black / L</span>
          <Flex align="sc" gap="1.5">
            <Flex align="sc" gap="1.5" class="rounded border border-gray-300 px-1.5 py-0.5 font-bold">
              <span>−</span><span>1</span><span class="text-gray-300">+</span>
            </Flex>
            <span class="w-[3.9rem] text-right font-extrabold">$45.00</span>
            <span class="text-gray-400">✕</span>
          </Flex>
        </Flex>
        <div class="text-[0.76rem] text-gray-500">
          ※ 옵션 합산이 한도/판매재고 도달 시 [+] 잠금 · 담기 시 재고 미차감
        </div>
      </Flex>

      <!-- 5. 상세 / 규정 탭 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2 transition', boxClass('5')]"
        @click="toggle('5')"
      >
        <Flex align="sc" gap="2" class="border-b border-gray-200 pb-1 text-[0.88rem] font-bold">
          <StoryboardPin description="5" :inline="false" />
          <span class="border-b-2 border-gray-900 pb-0.5 text-gray-900">상품 상세</span>
          <span class="text-gray-400">수령·교환·환불 규정</span>
        </Flex>
        <div class="text-[0.85rem] text-gray-500">KO·EN 공통 상세 이미지 여러 장(ADMIN-03 ③ 연동) + 공통 고시 정보...</div>
      </Flex>

      <!-- 6. 다중 옵션 일괄 장바구니 담기 CTA -->
      <Flex
        align="cc"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border py-2 text-[0.98rem] font-bold transition', darkBoxClass('6')]"
        @click="toggle('6')"
      >
        <StoryboardPin description="6" :inline="false" />
        <span>총 3개 장바구니 담기 ($135.00)</span>
      </Flex>

      <CustomerBottomDock :show-tabs="false" :show-pending-bar="true" />
    </Flex>

    <!-- 우측: [장바구니 담기] 클릭 시 실시간 재고 · 수량 · 한도 검증 알림 모달 -->
    <Flex dir="col" gap="2">
      <!-- 7. 품절 알림 모달 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border-2 p-3 transition', dangerBoxClass('7')]"
        @click="toggle('7')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="7" :inline="false" />
            <span class="text-[1rem] font-extrabold">알림 ① — 방금 품절된 옵션 발생</span>
          </Flex>
          <span class="rounded bg-red-100 px-1.5 py-0.5 text-[0.78rem] font-bold text-red-700">SOLD_OUT</span>
        </Flex>
        <div class="rounded border border-red-200 bg-white p-2.5 text-[0.88rem] text-gray-800">
          <div class="font-bold text-red-700">선택하신 옵션 중 품절된 상품이 있습니다.</div>
          <div class="mt-1 rounded bg-red-50 px-2 py-1 text-[0.84rem]">
            • <strong>Black / M</strong> — <span class="font-bold text-red-600">품절 (재고 0개)</span>
          </div>
          <div class="mt-1 text-[0.82rem] text-gray-500">품절된 옵션을 제외하고 남은 옵션(Black / L 1개)만 담을까요?</div>
        </div>
        <Grid cols="2" gap="1.5" class="text-center text-[0.88rem] font-bold">
          <div class="rounded border border-gray-300 bg-white py-1 text-gray-700">취소</div>
          <div class="rounded bg-gray-900 py-1 text-white">품절 제외 후 담기</div>
        </Grid>
      </Flex>

      <!-- 7-1. 수량 부족 알림 모달 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border-2 p-3 transition', boxClass('7-1', 'border-amber-400 bg-amber-50/50')]"
        @click="toggle('7-1')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="7-1" :inline="false" />
            <span class="text-[1rem] font-extrabold text-amber-950">알림 ② — 재고 수량 부족</span>
          </Flex>
          <span class="rounded bg-amber-200 px-1.5 py-0.5 text-[0.78rem] font-bold text-amber-900">INSUFFICIENT_STOCK</span>
        </Flex>
        <div class="rounded border border-amber-200 bg-white p-2.5 text-[0.88rem] text-gray-800">
          <div class="font-bold text-amber-900">남은 판매 재고보다 선택한 수량이 많습니다.</div>
          <div class="mt-1 rounded bg-amber-50 px-2 py-1 text-[0.84rem]">
            • <strong>Black / M</strong>: 요청 2개 → <strong class="text-amber-800">구매 가능 1개</strong>
          </div>
          <div class="mt-1 text-[0.82rem] text-gray-500">구매 가능한 최대 수량(1개)으로 자동 조정해 담을까요?</div>
        </div>
        <Grid cols="2" gap="1.5" class="text-center text-[0.88rem] font-bold">
          <div class="rounded border border-gray-300 bg-white py-1 text-gray-700">취소</div>
          <div class="rounded bg-amber-600 py-1 text-white">가능 수량으로 담기</div>
        </Grid>
      </Flex>

      <!-- 7-2. 장바구니 합산 1인 한도 초과 & 다른 행사 장바구니 충돌 알림 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['mt-auto cursor-pointer rounded-xl border p-2.5 transition', boxClass('7-2', 'border-blue-300 bg-blue-50/50')]"
        @click="toggle('7-2')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="7-2" :inline="false" />
            <span class="text-[0.92rem] font-extrabold text-blue-950">알림 ③ — 1인 한도 초과 · 다른 행사 장바구니 충돌</span>
          </Flex>
          <span class="rounded bg-blue-100 px-1.5 py-0.5 text-[0.74rem] font-bold text-blue-800">Modal</span>
        </Flex>
        <div class="text-[0.82rem] text-blue-900">
          • <strong>한도 초과</strong>: 장바구니 포함 <strong>1인 최대 3개</strong> 제한 안내 (추가 가능: 2개)<br>
          • <strong>다중 행사 충돌 (1주문=1행사)</strong>: 다른 행사 상품 담기 시 <em>"기존 장바구니를 비우고 담을까요?"</em> 확인 모달
        </div>
      </Flex>
    </Flex>
  </Grid>
</template>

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
  <Grid cols="1.2fr 1fr" gap="3" class="flex-1">
    <!-- 좌측: 장바구니 & 바로 결제 통합 화면 (구 APP-08 주문서 통합) -->
    <Flex dir="col" gap="1.5" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <CustomerTopBar title="장바구니 & 바로 결제" :show-back="true" :show-home="true" badge-text="USD $ 🔒" />

      <!-- 1. 주문자 요약 + 품목 리스트 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2.5 transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="bwc" class="rounded bg-gray-100 px-2 py-1 text-[0.82rem] text-gray-700">
          <span>주문자: <strong>홍길동</strong> · fan@example.com · 010-****-5678</span>
          <span class="font-bold text-blue-700">자동 채움</span>
        </Flex>
        <Flex align="bwc" class="text-[0.9rem] font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="1" :inline="false" />
            <span>[☑] 전체 선택 (2)</span>
          </Flex>
          <span class="text-gray-400">선택 삭제</span>
        </Flex>
        <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2.5 py-1.5 text-[0.9rem]">
          <div>
            <div class="font-bold">[☑] Tour T-Shirt (Black / M) × 2</div>
            <div class="text-[0.82rem] text-gray-500">1인 한도 3개 · 판매 재고 확인됨</div>
          </div>
          <span class="font-extrabold">$90.00</span>
        </Flex>
        <div class="rounded border border-red-200 bg-red-50/70 px-2.5 py-1.5 text-[0.85rem] text-red-700">
          <span class="font-bold">[ ] Light Stick Ver.2</span> · 품절됨 — 결제 자동 제외
        </div>
      </Flex>

      <!-- 2. 최종 결제 금액 & 판매세 명세 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.9rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="2" :inline="false" />
          <span>최종 결제 금액 (현지 판매세 반영)</span>
        </Flex>
        <Flex align="bwc" class="text-gray-600"><span>상품 금액 (세전)</span><span>$90.00</span></Flex>
        <Flex align="bwc" class="text-gray-600"><span>현지 판매세 (Sales Tax 9.2%)</span><span>+$8.28</span></Flex>
        <Flex align="bwc" class="border-t border-gray-200 pt-1 text-[1.04rem] font-extrabold text-gray-900">
          <span>최종 결제 금액</span><span>$98.28</span>
        </Flex>
      </Flex>

      <!-- 3. 필수 약관 & 픽업 마감 동의 (구 APP-08에서 통합) -->
      <Flex
        align="bwc"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded border px-2.5 py-1.5 text-[0.86rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="3" :inline="false" />
          <span>[☑] 20:00 마감 · 수령 후 단순 변심 불가 및 약관 동의</span>
        </Flex>
        <span class="shrink-0 font-bold text-blue-700 underline">전문보기 &gt;</span>
      </Flex>

      <!-- 4. 듀얼 바로 결제 CTA 2종: ① 온라인결제(GPS→PG→재고차감→APP-10) / ② 현장결제(GPS→재고차감→APP-10) -->
      <Grid cols="2" gap="1.5">
        <Flex
          dir="col"
          align="cc"
          gap="0.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border px-2 py-2 text-center transition', darkBoxClass('4')]"
          @click="toggle('4')"
        >
          <Flex align="cc" gap="1" class="text-[0.95rem] font-extrabold">
            <StoryboardPin description="4" :inline="false" />
            <span>$98.28 온라인 결제</span>
          </Flex>
          <span class="text-[0.78rem] text-blue-200">GPS 체크 → PG 승인 · 미방문 시 유지</span>
        </Flex>

        <Flex
          dir="col"
          align="cc"
          gap="0.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border px-2 py-2 text-center transition', boxClass('4-1', 'border-orange-400 bg-orange-50 text-orange-950')]"
          @click="toggle('4-1')"
        >
          <Flex align="cc" gap="1" class="text-[0.95rem] font-extrabold">
            <StoryboardPin description="4-1" :inline="false" />
            <span>현장 결제</span>
          </Flex>
          <span class="text-[0.78rem] font-semibold text-red-700">GPS 체크 · 재고 선차감 · 타임 내 미결제 자동취소</span>
        </Flex>
      </Grid>

      <CustomerBottomDock active-tab="cart" :show-tabs="true" :show-pending-bar="true" />
    </Flex>

    <!-- 우측: 온라인결제 시 GPS 실패 모달 & GPS 예외 요청(방식 미정 · 논의 필요) -->
    <Flex dir="col" gap="2.5">
      <!-- 5. 온라인결제 GPS 실패 모달 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border p-3 transition', dangerBoxClass('5')]"
        @click="toggle('5')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="5" :inline="false" />
            <span class="text-[1.02rem] font-extrabold">결제 시 GPS 실패 모달 (온라인 · 현장 공통)</span>
          </Flex>
          <span class="rounded bg-white/70 px-1.5 py-0.5 text-[0.82rem] font-bold">공통 체크</span>
        </Flex>
        <p class="text-[0.88rem]">
          온라인·현장결제 모두 행사장 반경(300m) 내에서만 주문 가능합니다. GPS 인식이 안 될 경우 다시 확인하거나 예외를 요청해 주세요.
        </p>
        <Grid cols="2" gap="1.5" class="text-center text-[0.9rem] font-bold">
          <div class="rounded border border-red-300 bg-white py-1 text-red-700">위치 다시 확인</div>
          <div class="rounded bg-red-700 py-1 text-white">GPS 예외 요청</div>
        </Grid>
      </Flex>

      <!-- 6. GPS 예외 요청 (방법 미정 · 논의 필요) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-xl border-2 border-dashed p-3.5 transition', boxClass('6', 'border-amber-400 bg-amber-50/60')]"
        @click="toggle('6')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="6" :inline="false" />
            <span class="text-[1.02rem] font-extrabold text-amber-950">GPS 예외 요청 플로우</span>
          </Flex>
          <span class="rounded bg-amber-200 px-2 py-0.5 text-[0.8rem] font-extrabold text-amber-900">미정 · 논의 필요</span>
        </Flex>
        <div class="flex flex-1 flex-col justify-center gap-1.5 rounded-lg border border-amber-200 bg-white/80 p-3 text-[0.9rem] text-gray-700">
          <div class="font-bold text-amber-900">요청 · 승인 방식 검토 후보 (추후 확정)</div>
          <ul class="list-disc space-y-1 pl-4 text-[0.86rem]">
            <li>안 ①: 고객 예외 요청 QR/코드 → 스태프 카메라 1인 승인</li>
            <li>안 ②: 현장 스태프에게 이메일 전달 → 관리자 수동 예외 등록</li>
            <li>안 ③: 현장결제 전환 유도 / 안내 데스크 승인 코드 입력</li>
          </ul>
        </div>
        <div class="rounded bg-amber-100 px-2.5 py-1.5 text-[0.84rem] font-semibold text-amber-900">
          ※ 온라인·현장 모두 주문 시 재고 차감 &amp; 순번(#N)·교환 타임 배정 → <strong>APP-10</strong> 직행
        </div>
      </Flex>
    </Flex>
  </Grid>
</template>

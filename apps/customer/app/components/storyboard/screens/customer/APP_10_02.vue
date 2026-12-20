<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass, dangerBoxClass } = useScreenPin()
</script>

<template>
  <Grid cols="1.15fr 1fr" gap="3" class="flex-1">
    <!-- 좌측: 현장결제 대기 상품 편집 (장바구니형) -->
    <Flex dir="col" gap="1.5" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <Flex align="bwc" class="border-b border-gray-200 pb-1.5">
        <Flex align="sc" gap="1.5">
          <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5 text-[0.8rem] font-extrabold text-gray-700">← 취소</span>
          <span class="text-[1.02rem] font-extrabold text-gray-900">현장결제 대기 수정 (A-042)</span>
        </Flex>
        <span class="rounded bg-orange-500 px-1.5 py-0.5 text-[0.78rem] font-bold text-white">재주문 모드</span>
      </Flex>

      <!-- 1. 스태프 재주문 요청 알림 배너 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border-2 p-2 transition', dangerBoxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="1" :inline="false" />
            <span class="text-[0.92rem] font-extrabold">⚠️ 스태프 재주문 요청 수신 (ONSITE_REORDER_REQUESTED)</span>
          </Flex>
          <span class="rounded bg-white/80 px-1.5 py-0.5 text-[0.76rem] font-bold">카운터 대면 확인</span>
        </Flex>
        <div class="text-[0.82rem]">
          품절·수량 부족 상품이 있어 수정이 필요합니다. 수정 후 완료를 누르면 <strong>코드 A-042 그대로</strong> 스태프 화면에 즉시 갱신됩니다.
        </div>
      </Flex>

      <!-- 2. 기존 결제 예정 상품 편집 리스트 (장바구니형) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2.5 transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="text-[0.92rem] font-extrabold text-gray-900">결제할 상품 목록 (실시간 품절 · 수량 편집)</span>
          </Flex>
          <span class="text-[0.78rem] text-gray-500">대기 중 상시 표시</span>
        </Flex>

        <!-- 품절 발생 품목 -->
        <Flex align="bwc" class="rounded border border-red-300 bg-red-50/70 px-2 py-1.5 text-[0.85rem]">
          <div>
            <div class="font-bold text-red-800 line-through">Tour T-Shirt (Black / M) × 2</div>
            <div class="text-[0.76rem] font-bold text-red-600">품절됨 (재고 0개) — 삭제 필요</div>
          </div>
          <span class="rounded bg-red-600 px-2 py-0.5 text-[0.78rem] font-bold text-white">삭제 ✕</span>
        </Flex>

        <!-- 수량 부족 자동 조정 품목 -->
        <Flex align="bwc" class="rounded border border-amber-300 bg-amber-50/60 px-2 py-1.5 text-[0.85rem]">
          <div>
            <div class="font-bold text-gray-900">Tour T-Shirt (Black / L)</div>
            <div class="text-[0.76rem] font-semibold text-amber-800">잔여 1개 — 수량 조정됨</div>
          </div>
          <Flex align="sc" gap="1.5">
            <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5 font-bold">− 1 +</span>
            <span class="font-extrabold">$45.00</span>
          </Flex>
        </Flex>

        <!-- 퀵 상품 고르기로 추가된 대체 품목 -->
        <Flex align="bwc" class="rounded border border-emerald-300 bg-emerald-50/60 px-2 py-1.5 text-[0.85rem]">
          <div>
            <div class="font-bold text-emerald-950">+ Official Ball Cap (Free) <span class="rounded bg-emerald-600 px-1 text-[0.72rem] text-white">추가됨</span></div>
            <div class="text-[0.76rem] text-emerald-700">판매재고 충분 ✓</div>
          </div>
          <Flex align="sc" gap="1.5">
            <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5 font-bold">− 1 +</span>
            <span class="font-extrabold">$35.00</span>
          </Flex>
        </Flex>
      </Flex>

      <!-- 3. 변경 결제금액 & 수정 완료 CTA (카운터 5분 재고 홀드 발동) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="text-[0.88rem]">
          <Flex align="sc" gap="1.5" class="font-bold">
            <StoryboardPin description="3" :inline="false" />
            <span>변경 결제 금액 (세전 $80.00 + 판매세 $7.36)</span>
          </Flex>
          <span class="font-mono text-[1.08rem] font-black text-gray-900">$87.36</span>
        </Flex>
        <div :class="['rounded-lg border py-2 text-center text-[0.96rem] font-extrabold', darkBoxClass('3')]">
          수정 완료 · 현장결제 다시 요청 (코드 A-042 실시간 갱신)
        </div>
      </Flex>
    </Flex>

    <!-- 우측: 화면 내 [퀵 상품 고르기] + 안전 홀드·어뷰징 방지 규칙 -->
    <Flex dir="col" gap="2">
      <!-- 4. 화면 내 퀵 상품 고르기 (이탈 없이 10초 대체 담기) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-xl border-2 p-3 shadow-sm transition', boxClass('4', 'border-blue-400 bg-blue-50/30')]"
        @click="toggle('4')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="4" :inline="false" />
            <span class="text-[1rem] font-extrabold text-blue-950">화면 내 [퀵 상품 고르기]</span>
          </Flex>
          <span class="rounded bg-blue-100 px-1.5 py-0.5 text-[0.76rem] font-bold text-blue-800">재고 보유 상품만</span>
        </Flex>

        <Flex gap="1" class="text-[0.8rem] font-bold">
          <span class="rounded-full bg-gray-900 px-2 py-0.5 text-white">전체</span>
          <span class="rounded-full border border-gray-300 bg-white px-2 py-0.5 text-gray-700">의류</span>
          <span class="rounded-full border border-gray-300 bg-white px-2 py-0.5 text-gray-700">응원봉</span>
          <span class="rounded-full border border-gray-300 bg-white px-2 py-0.5 text-gray-700">잡화</span>
        </Flex>

        <!-- 간단 상품 리스트 1 -->
        <Flex dir="col" gap="1" class="rounded-lg border border-gray-200 bg-white p-2 text-[0.85rem]">
          <Flex align="bwc">
            <span class="font-bold text-gray-900">Official Ball Cap</span>
            <span class="font-extrabold text-gray-900">$35.00</span>
          </Flex>
          <Flex gap="1.5">
            <div class="flex-1 rounded border border-gray-300 bg-gray-50 px-2 py-1 text-[0.8rem]">Black / Free (구매가능) ▾</div>
            <div class="rounded bg-blue-600 px-3 py-1 text-[0.8rem] font-bold text-white">+ 담기</div>
          </Flex>
        </Flex>

        <!-- 간단 상품 리스트 2 -->
        <Flex dir="col" gap="1" class="rounded-lg border border-gray-200 bg-white p-2 text-[0.85rem]">
          <Flex align="bwc">
            <span class="font-bold text-gray-900">Tour Hoodie</span>
            <span class="font-extrabold text-gray-900">$71.00</span>
          </Flex>
          <Flex gap="1.5">
            <div class="flex-1 rounded border border-gray-300 bg-gray-50 px-2 py-1 text-[0.8rem]">Black / XL (구매가능) ▾</div>
            <div class="rounded bg-blue-600 px-3 py-1 text-[0.8rem] font-bold text-white">+ 담기</div>
          </Flex>
        </Flex>

        <!-- 간단 상품 리스트 3 -->
        <Flex dir="col" gap="1" class="rounded-lg border border-gray-200 bg-white p-2 text-[0.85rem]">
          <Flex align="bwc">
            <span class="font-bold text-gray-900">Photo Card Set</span>
            <span class="font-extrabold text-gray-900">$15.00</span>
          </Flex>
          <Flex gap="1.5">
            <div class="flex-1 rounded border border-gray-300 bg-gray-50 px-2 py-1 text-[0.8rem]">Ver.A (구매가능) ▾</div>
            <div class="rounded bg-blue-600 px-3 py-1 text-[0.8rem] font-bold text-white">+ 담기</div>
          </Flex>
        </Flex>
      </Flex>

      <!-- 5. 카운터 안전 홀드 & 어뷰징 방지 규칙 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border border-dashed p-3 text-[0.84rem] transition', boxClass('5', 'border-amber-400 bg-amber-50/60')]"
        @click="toggle('5')"
      >
        <Flex align="sc" gap="1.5" class="font-extrabold text-amber-950">
          <StoryboardPin description="5" :inline="false" />
          <span>재주문 · 스태프 수동 안전 홀드 규칙</span>
        </Flex>
        <ul class="list-disc space-y-0.5 pl-4 text-amber-950">
          <li><strong>기존 코드 A-042 유지</strong>: 수정 완료 즉시 스태프 화면에 새 결제금액 실시간 갱신</li>
          <li><strong>자동 홀드 없음 (스태프 수동 선택)</strong>: 재고 부족 우려 시 스태프가 <code>[🔒 재고 홀드 ON]</code> 직접 선택</li>
          <li>홀드 ON 시 <strong>30분 방치 자동 해제 안전망</strong> 적용 (연장·즉시 해제 가능, 가품절 악용 원천 차단)</li>
        </ul>
      </Flex>
    </Flex>
  </Grid>
</template>

<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass, dangerBoxClass } = useScreenPin()
</script>

<template>
  <Grid cols="1.25fr 1fr" gap="3" class="flex-1">
    <!-- 좌측: Step 1~3 현장결제 코드 입력 → 5분 카운터 안전 홀드 & 금액 확인 → 완료 클릭 -->
    <Flex dir="col" gap="1.5" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <Flex align="bwc" class="border-b border-gray-200 pb-1.5">
        <span class="text-[1.04rem] font-extrabold text-gray-900">ADMIN-06 ① 현장결제 확인 (결제 데스크)</span>
        <span class="rounded bg-blue-100 px-1.5 py-0.5 text-[0.78rem] font-bold text-blue-800">수동 안전 홀드 (최대 30분)</span>
      </Flex>

      <!-- 1. 현장결제 코드 입력 & 실시간 수정 수신 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="1" :inline="false" />
            <span class="text-[0.92rem] font-extrabold text-gray-900">Step 1. 현장결제 코드 입력 · 조회</span>
          </Flex>
          <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.76rem] font-bold text-emerald-800">수정 시 자동 갱신</span>
        </Flex>
        <Flex gap="1.5">
          <Flex align="bwc" class="flex-1 rounded border-2 border-gray-900 bg-white px-2.5 py-1">
            <span class="font-mono text-[1.18rem] font-black tracking-wider text-gray-900">A-042</span>
            <span class="rounded bg-blue-600 px-1.5 py-0.5 text-[0.74rem] font-bold text-white">수정됨 · 실시간 갱신</span>
          </Flex>
          <div class="flex items-center rounded bg-gray-900 px-3.5 text-[0.9rem] font-bold text-white">조회</div>
        </Flex>
      </Flex>

      <!-- 2. 재고 통과 즉시 5분 안전 홀드 & POS 수납 총 결제금액 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2.5 transition', boxClass('2', 'border-blue-300 bg-white')]"
        @click="toggle('2')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="text-[0.92rem] font-extrabold text-gray-900">Step 2. 재고 확인 · 스태프 수동 홀드 &amp; 결제금액</span>
          </Flex>
          <span class="rounded bg-blue-600 px-1.5 py-0.5 text-[0.76rem] font-bold text-white">🔒 재고 홀드 ON (29:45)</span>
        </Flex>

        <Flex align="bwc" class="rounded bg-blue-50 px-2 py-1 text-[0.8rem] text-blue-950">
          <span><strong>수동 선택:</strong> 품절 임박·지연 시 스태프가 홀드 ON/OFF 선택</span>
          <Flex align="sc" gap="1">
            <span class="rounded border border-blue-400 bg-white px-1.5 py-0.5 text-[0.74rem] font-bold text-blue-800">+30분 연장</span>
            <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5 text-[0.74rem] font-bold text-gray-700">홀드 해제</span>
          </Flex>
        </Flex>

        <div class="space-y-0.5 rounded border border-gray-200 px-2.5 py-1.5 text-[0.84rem]">
          <Flex align="bwc"><span>Tour T-Shirt (Black / L) × 1</span><span class="font-bold">$45.00</span></Flex>
          <Flex align="bwc"><span>Official Ball Cap (Free) × 1</span><span class="font-bold">$35.00</span></Flex>
        </div>

        <!-- 대형 결제 금액 박스 -->
        <div class="rounded-lg border-2 border-blue-600 bg-blue-50/70 p-2">
          <Flex align="bwc" class="text-[0.82rem] text-gray-600">
            <span>세전 $80.00 + 현지 판매세(9.2%) $7.36</span>
            <span class="text-[0.76rem] text-blue-800">POS $0.01 차이 시 낮은 세액</span>
          </Flex>
          <Flex align="bwc" class="mt-1 border-t border-blue-200 pt-1">
            <span class="text-[0.95rem] font-extrabold text-blue-950">현장 수납 총 결제금액</span>
            <span class="font-mono text-[1.45rem] font-black text-blue-700">$87.36</span>
          </Flex>
        </div>
      </Flex>

      <!-- 3. POS 수납 완료 후 결제 확정 · 교환 QR 생성 CTA -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="sc" gap="1.5" class="text-[0.82rem] font-bold text-gray-700">
          <StoryboardPin description="3" :inline="false" />
          <span>Step 3. POS 수납 완료 → 재고 정식 확정 · 교환 QR 생성</span>
        </Flex>
        <div :class="['rounded-lg border py-2 text-center text-[0.98rem] font-extrabold', darkBoxClass('3')]">
          ✓ 현장결제 완료 · 재고확정 &amp; 교환 QR 생성
        </div>
      </Flex>
    </Flex>

    <!-- 우측: 분기 A (품절·수량부족 시 재주문 요청) + 분기 B (완료 & 고객 앱 실시간 전환) -->
    <Flex dir="col" gap="2">
      <!-- 4. 예외 분기: 품절/수량부족 감지 → [재주문 요청] -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border-2 p-3 transition', dangerBoxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="4" :inline="false" />
            <span class="text-[0.98rem] font-extrabold">분기 A — 품절 · 수량 부족 감지 시</span>
          </Flex>
          <span class="rounded bg-red-600 px-1.5 py-0.5 text-[0.76rem] font-bold text-white">결제 차단</span>
        </Flex>
        <div class="rounded border border-red-200 bg-white p-2 text-[0.83rem] text-gray-800">
          <div>• <strong>Tour T-Shirt (Black / M)</strong>: 요청 2개 → <span class="font-bold text-red-600">잔여 0개 (품절)</span></div>
          <div>• <strong>Tour T-Shirt (Black / L)</strong>: 요청 2개 → <span class="font-bold text-amber-700">잔여 1개 (부족)</span></div>
        </div>
        <div class="rounded bg-red-700 py-1.5 text-center text-[0.9rem] font-extrabold text-white">
          🔄 고객에게 재주문 요청 (APP_10_02 퀵 고르기 오픈)
        </div>
        <div class="text-[0.78rem] font-semibold">
          ※ 고객 수정 완료 즉시 <strong>코드 A-042 그대로</strong> 좌측에 새 금액 실시간 갱신 (필요 시 스태프가 수동 홀드 ON)
        </div>
      </Flex>

      <!-- 5. 정상 완료 확정 & 고객 앱 실시간 동기화 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-xl border-2 p-3 transition', boxClass('5', 'border-emerald-500 bg-emerald-50/40')]"
        @click="toggle('5')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="5" :inline="false" />
            <span class="text-[0.98rem] font-extrabold text-emerald-950">분기 B — 결제완료 확정 &amp; 고객 실시간 연동</span>
          </Flex>
          <span class="rounded bg-emerald-600 px-1.5 py-0.5 text-[0.76rem] font-bold text-white">PAID · #15</span>
        </Flex>

        <div class="space-y-1 rounded-lg border border-emerald-200 bg-white p-2.5 text-[0.83rem] text-gray-700">
          <div><strong>① 스태프 확정</strong>: 임시 홀드 → 정식 <code>saleStock</code> 차감 + 결제순번 <strong>#15</strong> + 1회성 교환 QR 생성</div>
          <div><strong>② 고객 앱 (`ONSITE_PAYMENT_CONFIRMED`)</strong>: 전역 최하단 주황 바 소멸 → <code>APP-10</code> 블러 해제 &amp; 실제 QR 활성 → 하단 <code>[픽업 QR]</code> 탭 활성</div>
        </div>

        <div class="mt-auto rounded bg-gray-900 py-1.5 text-center text-[0.9rem] font-bold text-white">
          다음 현장결제 코드 입력하기
        </div>
      </Flex>
    </Flex>
  </Grid>
</template>

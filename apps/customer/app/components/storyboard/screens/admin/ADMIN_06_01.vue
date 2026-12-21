<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import AdminShell from '../../chrome/AdminShell.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass, dangerBoxClass } = useScreenPin()
</script>

<template>
  <AdminShell active-menu="ADMIN-06-ONSITE" :show-staff-switch="true">
  <Grid cols="1.25fr 1fr" gap="3" class="flex-1">
    <!-- 좌측: Step 1~3 현장결제 코드 입력 → 타임슬롯·선차감 재고 확인 → 완료 클릭 -->
    <Flex dir="col" gap="1.5" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <Flex align="bwc" class="border-b border-gray-200 pb-1.5">
        <span class="text-[0.98rem] font-extrabold text-gray-900">06-1 💳 현장결제 확인 (결제 데스크)</span>
        <Flex align="sc" gap="1" class="text-[0.72rem] font-bold">
          <span class="rounded border border-blue-300 bg-blue-50 px-1.5 py-0.5 text-blue-800">📦 재고 조회(읽기전용)</span>
          <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5 text-gray-700">🔍 주문·뒷4자리 조회</span>
        </Flex>
      </Flex>

      <!-- 1. 현장결제 코드 입력 & 타임슬롯 유효성 조회 -->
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
            <span class="text-[0.92rem] font-extrabold text-gray-900">Step 1. 현장결제 코드 입력 · 타임슬롯 확인</span>
          </Flex>
          <span class="rounded bg-blue-100 px-1.5 py-0.5 text-[0.76rem] font-bold text-blue-800">순번 #42 · 1타임 유효</span>
        </Flex>
        <Flex gap="1.5">
          <Flex align="bwc" class="flex-1 rounded border-2 border-gray-900 bg-white px-2.5 py-1">
            <Flex align="sc" gap="1">
              <span class="rounded bg-gray-200 px-1.5 py-0.5 font-mono text-[0.82rem] font-extrabold text-gray-700">A-</span>
              <span class="font-mono text-[1.18rem] font-black tracking-wider text-gray-900">042</span>
            </Flex>
            <span class="rounded bg-emerald-600 px-1.5 py-0.5 text-[0.72rem] font-bold text-white">1타임 10:00~11:00 유효 ✓</span>
          </Flex>
          <div class="flex items-center rounded border border-gray-400 bg-white px-2 text-[0.76rem] font-bold text-gray-800">📷 바코드</div>
          <div class="flex items-center rounded bg-gray-900 px-3 text-[0.86rem] font-bold text-white">조회</div>
        </Flex>
        <div class="text-[0.7rem] text-gray-500">※ 접두 `A-` 자동 고정 · 숫자패드 3자리 입력 또는 고객 대기화면 조회 바코드 스캔 지원</div>
      </Flex>

      <!-- 2. 선차감 품목 · 타임슬롯 잔여시간 & POS 수납 총 결제금액 -->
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
            <span class="text-[0.92rem] font-extrabold text-gray-900">Step 2. 선차감 품목 · 마감시간 &amp; 결제금액</span>
          </Flex>
          <span class="rounded bg-emerald-600 px-1.5 py-0.5 text-[0.76rem] font-bold text-white">✓ 재고 선차감 완료</span>
        </Flex>

        <Flex align="bwc" class="rounded bg-orange-50 px-2 py-1 text-[0.8rem] text-orange-950">
          <span><strong>구매순번 #42</strong> · 1타임(10:00~11:00) · 미결제 시 11:00 자동취소</span>
          <span class="font-mono font-bold text-red-600">남은 시간 18:24</span>
        </Flex>

        <div class="space-y-0.5 rounded border border-gray-200 px-2.5 py-1.5 text-[0.84rem]">
          <Flex align="bwc"><span>Tour T-Shirt (Black / M) × 1</span><span class="font-bold">$45.00</span></Flex>
          <Flex align="bwc"><span>Tour T-Shirt (Black / L) × 1</span><span class="font-bold">$45.00</span></Flex>
        </div>

        <!-- 대형 결제 금액 박스 + POS 결제수단(카드/현금) 구분 -->
        <div class="rounded-lg border-2 border-blue-600 bg-blue-50/70 p-2">
          <Flex align="bwc" class="text-[0.8rem] text-gray-600">
            <span>세전 $90.00 + 현지 판매세(9.2%) $8.28</span>
            <span class="text-[0.74rem] text-blue-800">POS $0.01 차이 시 낮은 세액</span>
          </Flex>
          <Flex align="bwc" class="mt-1 border-t border-blue-200 pt-1">
            <span class="text-[0.92rem] font-extrabold text-blue-950">현장 수납 총 결제금액</span>
            <span class="font-mono text-[1.4rem] font-black text-blue-700">$98.28</span>
          </Flex>
          <Flex align="bwc" class="mt-1.5 border-t border-blue-200 pt-1 text-[0.74rem]">
            <Flex align="sc" gap="1.5" class="font-bold">
              <span class="rounded bg-blue-700 px-2 py-0.5 text-white">◉ 카드 POS</span>
              <span class="rounded border border-blue-300 bg-white px-2 py-0.5 text-blue-900">○ 현금 (Cash)</span>
            </Flex>
            <span class="rounded border border-gray-300 bg-white px-2 py-0.5 font-mono text-[0.7rem] text-gray-500">POS 영수증 # (선택)</span>
          </Flex>
        </div>
      </Flex>

      <!-- 3. POS 수납 완료 후 결제 확정(메인) / 취소 분리 배치(오클릭 방지) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="text-[0.78rem] font-bold text-gray-700">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span>Step 3. POS 수납 완료 확정 (중복제출 방지 잠금)</span>
          </Flex>
          <span class="text-[0.68rem] text-red-600">오클릭 방지: 취소 분리</span>
        </Flex>
        <div :class="['rounded-lg border py-2 text-center text-[0.94rem] font-extrabold', darkBoxClass('3')]">
          ✓ 현장결제 완료 · 교환 QR 생성 (POS 승인 확인 후 클릭)
        </div>
        <Flex align="bwc" class="pt-0.5 text-[0.73rem]">
          <span class="text-gray-500">※ 클릭 즉시 로딩 잠금 · 멱등키 적용</span>
          <span class="rounded border border-red-300 bg-red-50 px-2 py-0.5 font-bold text-red-700">
            고객 요청 현장 취소 (2차 확인 · 재고 원복)
          </span>
        </Flex>
      </Flex>
    </Flex>

    <!-- 우측: 분기 A (배정 시간 초과 자동취소 차단) + 분기 B (완료 & 고객 앱 실시간 전환) -->
    <Flex dir="col" gap="2">
      <!-- 4. 예외 분기: 배정 시간 초과 자동취소(EXPIRED) 차단 -->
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
            <span class="text-[0.98rem] font-extrabold">분기 A — 배정 시간 초과 자동취소 (EXPIRED)</span>
          </Flex>
          <span class="rounded bg-red-600 px-1.5 py-0.5 text-[0.76rem] font-bold text-white">결제 차단</span>
        </Flex>
        <div class="rounded border border-red-200 bg-white p-2 text-[0.83rem] text-gray-800">
          <div>• <strong>주문 A-042 (#42)</strong>: 배정 1타임(10:00~11:00) 경과</div>
          <div>• <strong class="text-red-600">11:00 자동취소 완료</strong> · 선차감 재고(`saleStock`) 즉시 원복됨</div>
        </div>
        <div class="rounded bg-red-700 py-1.5 text-center text-[0.88rem] font-extrabold text-white">
          ⛔ 만료된 현장결제 주문 — 고객 앱에서 신규 주문 안내
        </div>
        <div class="text-[0.78rem] font-semibold">
          ※ 온라인 결제(`PAID`)는 배정 시간 경과 시에도 자동취소되지 않으며 마감 전 픽업 가능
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
          <span class="rounded bg-emerald-600 px-1.5 py-0.5 text-[0.76rem] font-bold text-white">PAID · #42</span>
        </Flex>

        <div class="space-y-1 rounded-lg border border-emerald-200 bg-white p-2 text-[0.8rem] text-gray-700">
          <div><strong>① 스태프 확정</strong>: 상태 `PAYMENT_PENDING` → `PAID` 전환(기존 순번 <strong>#42</strong> 유지) + 1회성 교환 QR 생성</div>
          <div><strong>② 고객 앱 (`ONSITE_PAYMENT_CONFIRMED`)</strong>: 전역 교환타임 바 갱신 &amp; <code>APP-10</code> 블러 해제·실제 교환 QR 활성화</div>
        </div>

        <div class="rounded-lg border border-orange-200 bg-orange-50/50 p-2 text-[0.76rem]">
          <Flex align="bwc" class="font-extrabold text-orange-950">
            <span>📋 현장결제 대기 목록 (18건 · 코드 분실 시 이름/뒷4자리 검색)</span>
            <span class="text-orange-700">↻</span>
          </Flex>
          <div class="mt-1 space-y-0.5 font-mono text-[0.73rem] text-gray-700">
            <Flex align="bwc" class="rounded bg-white px-2 py-0.5">
              <span><strong>A-042</strong> (#42 · 김*수 · 5678)</span>
              <span class="font-bold text-red-600">11:00 만료 · $98.28</span>
            </Flex>
            <Flex align="bwc" class="rounded bg-white px-2 py-0.5">
              <span><strong>A-045</strong> (#45 · 이*연 · 1234)</span>
              <span class="font-bold text-orange-700">11:00 만료 · $49.14</span>
            </Flex>
          </div>
        </div>

        <Grid cols="1.15fr 1fr" gap="1.5" class="mt-auto text-center text-[0.8rem] font-bold">
          <div class="rounded bg-gray-900 py-1.5 text-white">다음 현장결제 코드 입력</div>
          <div class="rounded border border-emerald-600 bg-emerald-600 py-1.5 text-white">바로 픽업 처리 → (06-2 겸임 시)</div>
        </Grid>
      </Flex>
    </Flex>
  </Grid>
  </AdminShell>
</template>

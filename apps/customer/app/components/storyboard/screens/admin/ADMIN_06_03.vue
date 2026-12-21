<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import AdminShell from '../../chrome/AdminShell.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass } = useScreenPin()
</script>

<template>
  <AdminShell active-menu="ADMIN-06-EXCHANGE" :show-staff-switch="true">
    <Flex dir="col" gap="2" class="flex-1">
      <!-- 1. 상단: 선택 권한 배지 + 주문 조회(수령 후 QR 만료 건 / 현장결제 PAID 건) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border-2 p-2.5 text-[0.8rem] transition', boxClass('1', 'border-amber-400 bg-amber-50/40')]"
        @click="toggle('1')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="1" :inline="false" />
            <span class="text-[0.94rem] font-extrabold text-amber-950">06-3 🔄 현장 사후 교환 · 현장결제 환불 (선임·CS 스태프 선택 권한)</span>
          </Flex>
          <Flex align="sc" gap="1" class="text-[0.72rem] font-bold">
            <span class="rounded border border-blue-300 bg-blue-50 px-1.5 py-0.5 text-blue-800">📦 재고 조회(읽기전용)</span>
            <span class="rounded bg-amber-500 px-1.5 py-0.5 text-white">ACL: 교환만 / 교환+환불 분리</span>
          </Flex>
        </Flex>

        <Grid cols="1.3fr 1fr" gap="1.5">
          <Flex align="bwc" class="rounded border-2 border-gray-900 bg-white px-2.5 py-1.5">
            <span class="font-mono text-[0.9rem] font-extrabold text-gray-900">A-019 · 박*민 (5678) — 수령완료(#08)</span>
            <Flex align="sc" gap="1" class="text-[0.72rem] font-bold">
              <span class="rounded bg-gray-100 px-1.5 py-0.5 text-gray-700">📷 QR 스캔</span>
              <span class="rounded bg-gray-900 px-2 py-0.5 text-white">주문번호·뒷4자리 조회</span>
            </Flex>
          </Flex>
          <div class="rounded border border-amber-300 bg-white px-2.5 py-1.5 text-[0.73rem] text-gray-700">
            <strong>대상 주문</strong>: ① <strong>수령완료(`PICKED_UP`)</strong> 후 재방문 교환·환불 · ② <strong>`06-2` 불량+재고 0개 1건 부분환불</strong> · ③ <strong>현장결제 `PAID`</strong> POS 취소
          </div>
        </Grid>
      </Flex>

      <!-- 중앙 2단: 2. [교환] 탭 vs 3. [환불] 탭 (ADMIN-05 공통 2탭 UI 반응형 적용) -->
      <Grid cols="2" gap="2.5" class="flex-1">
        <!-- 2. [교환] 탭 (수령 후 재방문 교환) -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-3 text-[0.82rem] transition', boxClass('2', 'border-blue-300 bg-blue-50/30')]"
          @click="toggle('2')"
        >
          <Flex align="bwc" class="border-b border-blue-200 pb-1 font-extrabold text-blue-950">
            <Flex align="sc" gap="1">
              <StoryboardPin description="2" :inline="false" />
              <span>[교환] 탭 — 수령 후 재방문 교환 (1개=1행)</span>
            </Flex>
            <span class="rounded bg-blue-600 px-1.5 py-0.5 text-[0.7rem] text-white">교환 권한 ON</span>
          </Flex>

          <div class="space-y-1.5">
            <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2.5 py-1.5">
              <span class="font-bold">[☑] Tour T-Shirt (L) #1</span>
              <span class="rounded-full bg-emerald-600 px-1.5 py-0.5 text-[0.72rem] font-bold text-white">정상(판매+1)</span>
              <span class="rounded border border-gray-300 px-1.5 py-0.5 font-mono text-[0.74rem]">XL (가능 5 · 보류) ▾</span>
            </Flex>
            <Flex align="bwc" class="rounded border border-red-200 bg-white px-2.5 py-1.5">
              <span class="font-bold">[☑] Lightstick #1</span>
              <span class="rounded-full bg-red-600 px-1.5 py-0.5 text-[0.72rem] font-bold text-white">불량(불량+1)</span>
              <span class="rounded border border-gray-300 px-1.5 py-0.5 font-mono text-[0.74rem]">동일 불량교환 ▾</span>
            </Flex>
          </div>

          <div class="rounded bg-white p-2 text-[0.73rem] text-gray-600">
            • 출고 차감: <strong>판매 → 보류(`Hold`) 순차 차감</strong> (보류 출처 명시)<br>
            • <strong>동일 단가 옵션 전용</strong> (타 상품·차액 발생 시 `[환불]` 후 재결제) · 정상+동일옵션 비활성화
          </div>

          <div :class="['mt-auto rounded-lg border py-1.5 text-center text-[0.82rem] font-extrabold', darkBoxClass('2')]">
            현장 교환 확정 (로딩 잠금 · 이중 확인)
          </div>
        </Flex>

        <!-- 3. [환불] 탭 (현장결제 PAID POS 취소 & 수령 후 불량 환불) -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-3 text-[0.82rem] transition', boxClass('3')]"
          @click="toggle('3')"
        >
          <Flex align="bwc" class="border-b border-gray-200 pb-1 font-extrabold text-gray-900">
            <Flex align="sc" gap="1">
              <StoryboardPin description="3" :inline="false" />
              <span>[환불] 탭 — 현장결제 POS 취소 · 불량 환불</span>
            </Flex>
            <span class="rounded bg-red-100 px-1.5 py-0.5 text-[0.7rem] font-bold text-red-700">환불 권한 별도 체크</span>
          </Flex>

          <div class="space-y-1.5">
            <Flex align="bwc" class="rounded border border-gray-200 bg-gray-50 px-2.5 py-1.5">
              <span class="font-bold">[☑] Tour T-Shirt (L) #1</span>
              <span class="rounded-full bg-emerald-600 px-2 py-0.5 text-[0.72rem] font-bold text-white">정상 (판매+1)</span>
            </Flex>
            <Flex align="bwc" class="rounded border border-red-200 bg-red-50 px-2.5 py-1.5">
              <span class="font-bold">[☑] Lightstick #1</span>
              <span class="rounded-full bg-red-600 px-2 py-0.5 text-[0.72rem] font-bold text-white">불량 (불량+1)</span>
            </Flex>
          </div>

          <div class="space-y-1 text-[0.73rem]">
            <div class="rounded border border-orange-300 bg-orange-50 px-2 py-1 font-bold text-orange-950">
              [☑] 현장결제 건: 오프라인 POS <strong>[◉ 카드 취소 / ○ 현금 환불]</strong> 완료 확인 *(필수)*
            </div>
            <div class="rounded border border-sky-300 bg-sky-50 px-2 py-1 font-bold text-sky-950">
              [☑] 사은품 회수 확인 *(환불 후 <strong>세전 금액 $50 미만</strong> 하락 시 필수)*
            </div>
          </div>

          <div class="mt-auto rounded-lg bg-red-700 py-1.5 text-center text-[0.82rem] font-extrabold text-white">
            현장 환불 확정 (로딩 잠금 · PG 1회 취소 / POS 기록)
          </div>
        </Flex>
      </Grid>

      <!-- 4. 하단: 권한 분기 · 실시간 재고/정산/고객 앱 동기화 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-3 py-1.5 text-[0.76rem] font-bold transition', boxClass('4', 'border-emerald-300 bg-emerald-50/40')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="4" :inline="false" />
          <span class="text-emerald-950">
            <strong>실시간 연동:</strong> 확정 즉시 `ADMIN-04` 3분할 재고 · `ADMIN-05` 주문/정산 엑셀 · 고객 `APP-10`(교환·환불 명세) 자동 반영 &amp; `audit_logs` 스태프 ID 기록
          </span>
        </Flex>
        <span class="shrink-0 rounded bg-white px-2 py-0.5 text-[0.72rem] text-gray-600">일반 스태프 미노출</span>
      </Flex>
    </Flex>
  </AdminShell>
</template>

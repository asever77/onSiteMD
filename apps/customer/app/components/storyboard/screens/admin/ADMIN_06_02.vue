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
  <AdminShell active-menu="ADMIN-06-PICKUP" :show-staff-switch="true">
    <Grid cols="1.3fr 1fr" gap="3" class="flex-1">
      <!-- 좌측: 독립 메뉴 [06-2 픽업 QR 스캔] — QR 스캔 → 상품 리스트(불량교환/옵션변경) → 전달 완료 -->
      <Flex dir="col" gap="1.5" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
        <Flex align="bwc" class="border-b border-gray-200 pb-1.5">
          <span class="text-[0.95rem] font-extrabold text-gray-900">06-2 📷 픽업 상품 QR 스캔</span>
          <Flex align="sc" gap="1" class="text-[0.7rem] font-bold">
            <span class="rounded border border-blue-300 bg-blue-50 px-1.5 py-0.5 text-blue-800">📦 재고 조회(읽기전용)</span>
            <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800">스캔 즉시 취소 잠금</span>
          </Flex>
        </Flex>

        <!-- 1. 카메라 QR 스캔 뷰파인더 -->
        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('1', 'border-gray-800 bg-gray-900 text-white')]"
          @click="toggle('1')"
        >
          <Flex align="bwc" class="text-[0.78rem] font-bold">
            <Flex align="sc" gap="1.5">
              <StoryboardPin description="1" :inline="false" />
              <span>Step 1. 구매자 교환 QR 카메라 스캔</span>
            </Flex>
            <Flex align="sc" gap="1" class="text-[0.7rem]">
              <span class="rounded bg-white/15 px-1.5 py-0.5">🔦 손전등</span>
              <span class="rounded bg-white/20 px-1.5 py-0.5">🔍 주문번호·뒷4자리 조회</span>
            </Flex>
          </Flex>
          <Flex align="cc" class="h-12 rounded border-2 border-dashed border-emerald-400 bg-black/40 text-center text-[0.78rem]">
            <div>
              <span class="font-extrabold text-emerald-300">📷 [QR 인식] 주문 1615 · #15 (홍길동)</span>
              <span class="ml-2 text-[0.72rem] text-sky-300">🎁 사은품 대상 ✓</span>
            </div>
          </Flex>
        </Flex>

        <!-- 2. 상품 리스트 + 즉석 [불량 교환] & [옵션 변경] (재고 실시간 반영) -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.78rem] transition', boxClass('2', 'border-emerald-300 bg-white')]"
          @click="toggle('2')"
        >
          <Flex align="bwc" class="font-extrabold text-gray-900">
            <Flex align="sc" gap="1">
              <StoryboardPin description="2" :inline="false" />
              <span>Step 2. 상품 대조 · 즉석 불량교환 / 옵션변경</span>
            </Flex>
            <span class="rounded bg-blue-50 px-1.5 py-0.5 text-[0.7rem] text-blue-700">변경 시 재고 즉시 반영</span>
          </Flex>

          <div class="space-y-1.5">
            <!-- 단품 + 불량교환 버튼 -->
            <Flex align="bwc" class="rounded border border-gray-200 bg-gray-50 px-2 py-1.5">
              <Flex align="sc" gap="1.5">
                <span class="font-extrabold text-emerald-700">☑</span>
                <div>
                  <div class="font-bold text-gray-900">OFFICIAL LIGHTSTICK (Ver.2) × 1</div>
                  <div class="text-[0.7rem] text-gray-500">단품 · 잔여 재고 42개</div>
                </div>
              </Flex>
              <span class="rounded border border-red-400 bg-red-50 px-2 py-0.5 text-[0.72rem] font-extrabold text-red-700">불량 교환</span>
            </Flex>

            <!-- 옵션 상품 + 재고 있는 옵션만 변경 가능 + 불량교환 -->
            <Flex dir="col" gap="1" class="rounded border border-blue-200 bg-blue-50/30 px-2 py-1.5">
              <Flex align="bwc">
                <Flex align="sc" gap="1.5">
                  <span class="font-extrabold text-emerald-700">☑</span>
                  <span class="font-bold text-gray-900">Tour T-Shirt (Black / L) × 1</span>
                </Flex>
                <span class="rounded border border-red-400 bg-red-50 px-2 py-0.5 text-[0.72rem] font-extrabold text-red-700">불량 교환</span>
              </Flex>
              <Flex align="bwc" class="pl-5 text-[0.72rem]">
                <span class="font-semibold text-blue-900">옵션 변경 (재고 있을 때만 선택):</span>
                <span class="rounded border border-blue-400 bg-white px-2 py-0.5 font-mono font-bold text-blue-900">
                  XL (재고 5) ▾ / M (품절·불가)
                </span>
              </Flex>
            </Flex>
          </div>

          <Flex align="bwc" class="rounded border border-sky-300 bg-sky-50 px-2 py-1 text-[0.73rem] font-bold text-sky-950">
            <span>🎁 사은품 대상 (포토카드 1종 · $50+) · 고객 폰 [사은품 교환] 터치</span>
            <span class="shrink-0 rounded bg-sky-700 px-1.5 py-0.5 text-[0.68rem] text-white">수동 지급 완료 (폴백)</span>
          </Flex>
        </Flex>

        <!-- 3. 전달 완료 확정 버튼 -->
        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('3')]"
          @click="toggle('3')"
        >
          <Flex align="sc" gap="1.5" class="text-[0.78rem] font-bold text-gray-700">
            <StoryboardPin description="3" :inline="false" />
            <span>Step 3. 구매자 전달 완료 → 최종 완료 &amp; 주문정산 자동 반영</span>
          </Flex>
          <div :class="['rounded-lg border py-2 text-center text-[0.94rem] font-extrabold', darkBoxClass('3')]">
            ✓ 상품 전달 완료 · 최종 픽업 확정 (PICKED_UP)
          </div>
        </Flex>
      </Flex>

      <!-- 우측: 4. 불량 재고없음 예외(부분취소 논의필요) & 중복 QR 차단 + 5. 완료 후 정산 반영 -->
      <Flex dir="col" gap="2">
        <!-- 4. 불량인데 대체 재고 없을 때 & 중복 QR 차단 -->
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
              <span class="text-[0.92rem] font-extrabold">예외 — 불량 시 재고 없음 / 중복 QR</span>
            </Flex>
            <span class="rounded bg-amber-500 px-1.5 py-0.5 text-[0.72rem] font-bold text-white">Q7 논의 필요</span>
          </Flex>
          <div class="space-y-1.5 rounded border border-red-200 bg-white p-2.5 text-[0.78rem] text-gray-800">
            <div>
              <strong class="text-red-700">① 불량 발생 + 대체 재고 0개 시:</strong><br>
              교환 불가 → <strong>전체 주문 취소 후 재결제 안내</strong><br>
              <span class="font-bold text-amber-800">※ 부분 취소 가능 여부는 PG·운영 정책 논의 필요 (Q7)</span>
            </div>
            <div class="border-t border-gray-100 pt-1">
              <strong>② 중복·취소·타 행사 QR</strong>: 경고음 및 적색 화면으로 즉시 차단.
            </div>
          </div>
        </Flex>

        <!-- 5. 전달 완료 → 주문·정산 자동 반영 -->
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
              <span class="text-[0.92rem] font-extrabold text-emerald-950">최종 완료 → 주문 · 정산 자동 반영</span>
            </Flex>
            <span class="rounded bg-emerald-600 px-1.5 py-0.5 text-[0.72rem] font-bold text-white">ADMIN-05 연동</span>
          </Flex>

          <div class="space-y-1.5 rounded-lg border border-emerald-200 bg-white p-2.5 text-[0.78rem] text-gray-700">
            <div><strong>① 주문·정산 반영 (`ADMIN-05`)</strong>: 최종 전달 완료 건(불량교환·옵션변경 반영)이 주문 목록 및 <strong>정산 엑셀(`.xlsx`)</strong>에 자동 집계</div>
            <div><strong>② 3분할 재고 자동 정산</strong>: `[불량 교환]` 시 불량+1·출고-1, `[옵션 변경]` 시 기존+1·신규-1 실시간 반영</div>
            <div><strong>③ 고객 앱 전환</strong>: `APP-10` 수령완료(1회성 QR 만료) &amp; 전역 교환타임 바 소멸</div>
          </div>

          <div class="mt-auto rounded bg-gray-900 py-1.5 text-center text-[0.86rem] font-bold text-white">
            다음 고객 QR 스캔하기
          </div>
        </Flex>
      </Flex>
    </Grid>
  </AdminShell>
</template>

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
          <Flex align="cc" class="h-28 rounded border-2 border-dashed border-emerald-400 bg-black/40 px-2 text-center text-[0.76rem]">
            <Flex dir="col" align="cc" gap="1">
              <div>
                <span class="font-extrabold text-emerald-300">📷 [QR 인식] 주문 1615 · #15 (홍길동)</span>
                <span class="ml-2 text-[0.7rem] text-sky-300">🎁 사은품 대상 ✓</span>
              </div>
              <span class="rounded border border-amber-400/80 bg-amber-950/70 px-2 py-0.5 text-[0.68rem] font-bold text-amber-200">
                ↩ 스캔 취소 (오스캔·수령 전 취소 시 잠금 해제)
              </span>
            </Flex>
          </Flex>
        </Flex>

        <!-- 2. 상품 썸네일 + 1개=1행 리스트(부분 불량/옵션변경) + 사은품 1기기 통합 체크 -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.76rem] transition', boxClass('2', 'border-emerald-300 bg-white')]"
          @click="toggle('2')"
        >
          <Flex align="bwc" class="font-extrabold text-gray-900">
            <Flex align="sc" gap="1">
              <StoryboardPin description="2" :inline="false" />
              <span>Step 2. 썸네일 대조 · 1개=1행 불량/옵션 · 사은품 1기기 체크</span>
            </Flex>
            <span class="rounded bg-blue-50 px-1.5 py-0.5 text-[0.68rem] text-blue-700">재고 실시간 반영</span>
          </Flex>

          <div class="space-y-1">
            <!-- 단품 + 1:1 썸네일 -->
            <Flex align="bwc" class="rounded border border-gray-200 bg-gray-50 px-2 py-1">
              <Flex align="sc" gap="1.5">
                <span class="font-extrabold text-emerald-700">☑</span>
                <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-gray-800 text-[0.6rem] font-bold text-white">IMG</span>
                <div>
                  <div class="font-bold text-gray-900">Official Lightstick Ver.2 <span class="rounded bg-gray-900 px-1 text-[0.68rem] text-white">×1</span></div>
                  <div class="text-[0.68rem] text-gray-500">단품 · 잔여 42개</div>
                </div>
              </Flex>
              <span class="rounded border border-red-400 bg-red-50 px-1.5 py-0.5 text-[0.7rem] font-extrabold text-red-700">불량 교환</span>
            </Flex>

            <!-- 다수량(×2) → 1개=1행 펼침 (#1, #2 개별 불량/옵션변경) -->
            <Flex dir="col" gap="1" class="rounded border border-blue-200 bg-blue-50/30 px-2 py-1">
              <Flex align="bwc">
                <Flex align="sc" gap="1.5">
                  <span class="font-extrabold text-emerald-700">☑</span>
                  <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-indigo-900 text-[0.6rem] font-bold text-white">IMG</span>
                  <div class="font-bold text-gray-900">
                    Tour T-Shirt <span class="rounded bg-blue-700 px-1 text-[0.68rem] text-white">L</span>
                    <span class="ml-1 rounded bg-red-600 px-1 text-[0.66rem] text-white">#1 / 2</span>
                  </div>
                </Flex>
                <Flex align="sc" gap="1">
                  <span class="rounded border border-blue-400 bg-white px-1.5 py-0.5 font-mono text-[0.68rem] font-bold text-blue-900">옵션: L ▾</span>
                  <span class="rounded border border-red-400 bg-red-50 px-1.5 py-0.5 text-[0.68rem] font-extrabold text-red-700">불량</span>
                </Flex>
              </Flex>
              <Flex align="bwc" class="border-t border-blue-100 pt-1">
                <Flex align="sc" gap="1.5" class="pl-8">
                  <span class="font-extrabold text-emerald-700">☑</span>
                  <span class="font-bold text-gray-900">Tour T-Shirt <span class="rounded bg-blue-700 px-1 text-[0.68rem] text-white">L → XL</span> <span class="rounded bg-red-600 px-1 text-[0.66rem] text-white">#2 / 2</span></span>
                </Flex>
                <Flex align="sc" gap="1">
                  <span class="rounded border border-blue-500 bg-blue-50 px-1.5 py-0.5 font-mono text-[0.68rem] font-bold text-blue-900">XL (재고5) ▾</span>
                  <span class="rounded border border-red-400 bg-red-50 px-1.5 py-0.5 text-[0.68rem] font-extrabold text-red-700">불량</span>
                </Flex>
              </Flex>
            </Flex>
          </div>

          <!-- 사은품 1기기 통합 필수 체크 (고객 폰 오프라인·터치 병목 제거) -->
          <Flex align="bwc" class="rounded border-2 border-sky-400 bg-sky-50 px-2 py-1 text-[0.72rem] font-extrabold text-sky-950">
            <span>[☑] 🎁 사은품 (포토카드 1종 · $50+ 세전) 전달 확인 — 스태프 1기기 완료</span>
            <span class="shrink-0 rounded bg-sky-700 px-1.5 py-0.5 text-[0.66rem] text-white">고객 앱 자동 반영</span>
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
          <Flex align="bwc" class="text-[0.75rem] font-bold text-gray-700">
            <Flex align="sc" gap="1.5">
              <StoryboardPin description="3" :inline="false" />
              <span>Step 3. 상품+사은품 전달 완료 (중복제출 방지 로딩 잠금)</span>
            </Flex>
            <span class="text-[0.68rem] text-emerald-700">모바일 시안 → p.18</span>
          </Flex>
          <div :class="['rounded-lg border py-1.5 text-center text-[0.92rem] font-extrabold', darkBoxClass('3')]">
            ✓ 상품 · 사은품 전달 완료 · 최종 픽업 확정 (PICKED_UP)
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
            <span class="rounded bg-blue-600 px-1.5 py-0.5 text-[0.7rem] font-bold text-white">부분환불 통일</span>
          </Flex>
          <div class="space-y-1.5 rounded border border-red-200 bg-white p-2.5 text-[0.76rem] text-gray-800">
            <div>
              <strong class="text-red-700">① 불량 발생 + 대체 재고 0개 시 (부분환불 통일):</strong><br>
              전체 취소 대신 <strong>해당 1건만 불량+1 &amp; 부분 환불 처리</strong>(`06-3` 선임 권한자 연동) 후 나머지 정상 상품 픽업 완료 (타 상품 품절·카드 이중결제 방지)
            </div>
            <div class="border-t border-gray-100 pt-1">
              <strong>② 오스캔 / 수령 전 취소</strong>: `[↩ 스캔 취소]`로 잠금 해제 · 중복/타 행사 QR은 경고음+적색 차단.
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

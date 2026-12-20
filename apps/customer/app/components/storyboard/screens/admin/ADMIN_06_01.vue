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
  <AdminShell active-menu="ADMIN-06" :show-staff-switch="true">
  <Flex dir="col" gap="2" class="flex-1">
    <!-- 1. 권한별 3탭 (방식 B: 패킹 주문판 제거) & 상단 GPS 예외 영역 -->
    <Flex
      align="bwc"
      wrap
      gap="1.5"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border px-2.5 py-1.5 text-[0.9rem] font-bold transition', boxClass('1')]"
      @click="toggle('1')"
    >
      <Flex align="sc" gap="1">
        <StoryboardPin description="1" :inline="false" />
        <span class="rounded bg-gray-900 px-2 py-0.5 text-white">① 현장결제 확인</span>
        <span class="rounded bg-emerald-100 px-2 py-0.5 text-emerald-900">② QR 카메라 즉석 픽업</span>
        <span class="rounded bg-blue-100 px-2 py-0.5 text-blue-900">③ 현장 교환·환불</span>
      </Flex>
      <span class="rounded-full border border-dashed border-amber-400 bg-amber-100 px-2 py-0.5 text-[0.84rem] font-extrabold text-amber-900">📍 GPS 예외 처리 (방식 논의중)</span>
    </Flex>

    <!-- 2·3·4·5: 현장 스태프 3대 탭 + GPS 예외 영역 -->
    <Grid cols="2" gap="2" class="flex-1">
      <!-- 2. ① 현장결제 확인 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.88rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="font-extrabold">
          <Flex align="sc" gap="1">
            <StoryboardPin description="2" :inline="false" />
            <span>① 현장결제 확인 (→ ADMIN_06_02 상세)</span>
          </Flex>
          <span class="font-mono text-orange-600">코드: A-042</span>
        </Flex>
        <div class="rounded border border-gray-200 bg-gray-50 px-2 py-1 text-gray-600">코드 입력 → 품목·판매세·총 결제금액($98.28) 확인 → POS 수납</div>
        <div class="text-[0.82rem] text-gray-500">※ 완료 클릭 시 재고 차감 · #N 부여 · 고객 교환 QR 생성</div>
        <div :class="['mt-auto rounded border py-1 text-center font-bold', darkBoxClass('2')]">
          ✓ 현장결제 완료 · 교환 QR 생성
        </div>
      </Flex>

      <!-- 3. ② QR 카메라 스캔 즉석 픽업 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.88rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="font-extrabold">
          <Flex align="sc" gap="1">
            <StoryboardPin description="3" :inline="false" />
            <span>② QR 카메라 스캔 즉석 픽업</span>
          </Flex>
          <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.8rem] text-emerald-800">스캔 즉시 취소잠금</span>
        </Flex>
        <Flex align="bwc" class="rounded bg-gray-900 px-2.5 py-1.5 text-white">
          <span>📷 [풀스크린 QR 스캔 → 품목 즉석 꺼내기]</span>
          <span class="text-[0.78rem] text-emerald-300">중복 비프음 차단</span>
        </Flex>
        <Flex align="bwc" class="rounded border border-sky-300 bg-sky-50 px-2 py-1 text-[0.78rem] font-bold text-sky-950">
          <span>🎁 사은품 대상 (포토카드 1종 · $50+)</span>
          <span class="rounded bg-sky-600 px-2 py-0.5 text-[0.74rem] text-white">고객 화면 [사은품 교환] 활성 → 스태프 클릭</span>
        </Flex>
        <Flex align="bwc" class="mt-auto text-[0.82rem] font-bold">
          <span class="rounded bg-gray-100 px-2 py-0.5 text-gray-700">[☑] 품목·수량 대조</span>
          <span class="rounded bg-emerald-600 px-2 py-0.5 text-white">수령 완료 확정</span>
          <span class="rounded border border-gray-300 px-1.5 py-0.5">바로 교환/환불</span>
        </Flex>
      </Flex>

      <!-- 4. ③ 현장 교환·환불 (2탭 공통 UI) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.88rem] transition', boxClass('4', 'border-blue-300 bg-blue-50/30')]"
        @click="toggle('4')"
      >
        <Flex align="bwc" class="font-extrabold text-blue-950">
          <Flex align="sc" gap="1">
            <StoryboardPin description="4" :inline="false" />
            <span>③ 현장 교환 · 환불 (2탭 터치 UI)</span>
          </Flex>
          <span class="text-[0.8rem] text-blue-700">권한 분리</span>
        </Flex>
        <div>주문 QR 스캔 / 뒷 4자리 검색 → [교환] / [환불] 1:1 행 체크</div>
        <div class="rounded border border-gray-200 bg-white px-2 py-1 text-[0.84rem]">
          [☑] L · <span class="font-bold text-red-600">불량</span> → <span class="font-mono font-bold">XL (가능 5·보류)</span>
        </div>
      </Flex>

      <!-- 5. 현장 GPS 예외 처리 (방식 미정 · 논의 필요) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border-2 border-dashed p-2.5 text-[0.88rem] transition', boxClass('5', 'border-amber-400 bg-amber-50/50')]"
        @click="toggle('5')"
      >
        <Flex align="bwc" class="font-extrabold text-amber-950">
          <Flex align="sc" gap="1">
            <StoryboardPin description="5" :inline="false" />
            <span>현장 GPS 예외 처리 (온라인·현장 공통)</span>
          </Flex>
          <span class="rounded bg-amber-200 px-1.5 py-0.5 text-[0.8rem] text-amber-900">방식 미정 · 논의 필요</span>
        </Flex>
        <div class="text-amber-950">결제 시(온라인·현장 공통) GPS 실패 예외 요청·승인 방식 추후 확정 (TBD)</div>
        <div class="mt-auto rounded border border-dashed border-amber-500 bg-white py-1 text-center font-bold text-amber-900">
          현장 예외 승인 플로우 확정 후 UI 반영 예정
        </div>
      </Flex>
    </Grid>
  </Flex>
  </AdminShell>
</template>

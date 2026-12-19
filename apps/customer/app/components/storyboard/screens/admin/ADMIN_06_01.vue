<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" gap="2" class="flex-1">
    <!-- 1. 권한별 4탭 & 상단 GPS 예외 요청 뱃지 -->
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
        <span class="rounded bg-gray-900 px-2 py-0.5 text-white">① 현장결제</span>
        <span class="rounded bg-gray-100 px-2 py-0.5 text-gray-700">② 패킹</span>
        <span class="rounded bg-gray-100 px-2 py-0.5 text-gray-700">③ QR 픽업</span>
        <span class="rounded bg-blue-100 px-2 py-0.5 text-blue-900">④ 교환·환불</span>
      </Flex>
      <span class="rounded-full bg-amber-500 px-2 py-0.5 text-[0.84rem] font-extrabold text-white">📍 GPS 예외 요청 2건</span>
    </Flex>

    <!-- 2·3·4·5: 현장 스태프 4대 핵심 뷰 -->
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
            <span>① 현장결제 확인 (모바일/태블릿)</span>
          </Flex>
          <span class="font-mono text-orange-600">코드: A-042</span>
        </Flex>
        <div class="rounded border border-gray-200 bg-gray-50 px-2 py-1 text-gray-600">주문번호 입력 / USB 스캐너 인식 → T-Shirt L × 2 · $98.28</div>
        <div class="text-[0.82rem] text-gray-500">※ POS 세액 $0.01 차이 시 낮은 세액 수납</div>
        <div :class="['mt-auto rounded border py-1 text-center font-bold', darkBoxClass('2')]">
          결제완료 확인 · 실제 교환 QR 생성
        </div>
      </Flex>

      <!-- 3. ② 패킹 & ③ QR 카메라 스캔 픽업 -->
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
            <span>② 패킹 주문판 · ③ QR 카메라 픽업</span>
          </Flex>
          <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.8rem] text-emerald-800">HTTPS 후면카메라</span>
        </Flex>
        <Flex align="bwc" class="rounded bg-gray-900 px-2.5 py-2 text-white">
          <span>📷 [풀스크린 QR 스캔 뷰파인더]</span>
          <span class="text-[0.8rem] text-emerald-300">중복 시 비프음 차단</span>
        </Flex>
        <Flex align="bwc" class="mt-auto text-[0.84rem] font-bold">
          <span class="rounded bg-blue-600 px-2 py-0.5 text-white">패킹 시작(취소잠금)</span>
          <span class="rounded bg-emerald-600 px-2 py-0.5 text-white">수령 완료 확정</span>
          <span class="rounded border border-gray-300 px-1.5 py-0.5">바로 교환/환불</span>
        </Flex>
      </Flex>

      <!-- 4. ④ 현장 교환·환불 (2탭 공통 UI) -->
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
            <span>④ 현장 교환 · 환불 (2탭 터치 UI)</span>
          </Flex>
          <span class="text-[0.8rem] text-blue-700">권한 분리</span>
        </Flex>
        <div>주문 QR 스캔 / 뒷 4자리 검색 → [교환] / [환불] 1:1 행 체크</div>
        <div class="rounded bg-white px-2 py-1 border border-gray-200 text-[0.84rem]">
          [☑] L · <span class="font-bold text-red-600">불량</span> → <span class="font-mono font-bold">XL (가능 5·보류)</span>
        </div>
      </Flex>

      <!-- 5. 현장 GPS 예외 1인 스캔 승인 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.88rem] transition', boxClass('5', 'border-amber-300 bg-amber-50/50')]"
        @click="toggle('5')"
      >
        <Flex align="bwc" class="font-extrabold text-amber-950">
          <Flex align="sc" gap="1">
            <StoryboardPin description="5" :inline="false" />
            <span>현장 GPS 예외 1인 스캔 승인</span>
          </Flex>
          <span class="font-mono text-[0.84rem] text-amber-800">코드 G-014</span>
        </Flex>
        <div>고객 예외 요청 QR 0.5초 스캔 → 육안 현장 확인</div>
        <div class="mt-auto rounded bg-amber-600 py-1 text-center font-bold text-white">
          현장 확인 · 1인 예외 승인 (GPS_EXEMPTION_APPROVED)
        </div>
      </Flex>
    </Grid>
  </Flex>
</template>

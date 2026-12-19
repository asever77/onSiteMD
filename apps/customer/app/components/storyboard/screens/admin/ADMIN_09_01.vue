<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" gap="2" class="flex-1">
    <!-- 1. 2개 계정 탭 & 보안 제어 -->
    <Flex
      align="bwc"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border px-3 py-2 text-[0.92rem] font-bold transition', boxClass('1')]"
      @click="toggle('1')"
    >
      <Flex align="sc" gap="1.5">
        <StoryboardPin description="1" :inline="false" />
        <span class="rounded bg-gray-900 px-2.5 py-0.5 text-white">관리자 계정 (마스터 전용)</span>
        <span class="rounded bg-blue-100 px-2.5 py-0.5 text-blue-900">현장 스태프 계정</span>
      </Flex>
      <Flex gap="1.5" class="text-[0.82rem]">
        <span class="rounded border border-gray-300 px-2 py-0.5">임시 PW/PIN 초기화</span>
        <span class="rounded border border-red-300 bg-red-50 px-2 py-0.5 text-red-700">강제 로그아웃</span>
      </Flex>
    </Flex>

    <!-- 2. 원클릭 프리셋 6종 -->
    <Flex
      dir="col"
      gap="1"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border p-2.5 text-[0.88rem] transition', boxClass('2')]"
      @click="toggle('2')"
    >
      <Flex align="sc" gap="1.5" class="font-bold">
        <StoryboardPin description="2" :inline="false" />
        <span>원클릭 권한 프리셋 (6종)</span>
      </Flex>
      <Flex wrap gap="1.5" class="font-semibold">
        <span class="rounded bg-gray-100 px-2 py-0.5">운영 관리자</span>
        <span class="rounded bg-gray-100 px-2 py-0.5">CS·정산 관리자</span>
        <span class="rounded bg-gray-100 px-2 py-0.5">조회 전용</span>
        <span class="rounded bg-orange-100 px-2 py-0.5 text-orange-900">현장 결제 스태프</span>
        <span class="rounded bg-emerald-100 px-2 py-0.5 text-emerald-900">현장 패킹·픽업 스태프</span>
        <span class="rounded bg-blue-600 px-2 py-0.5 text-white">현장 CS·교환 스태프</span>
      </Flex>
    </Flex>

    <!-- 3. 메뉴 · 현장 세부탭 ACL 매트릭스 -->
    <Flex
      dir="col"
      gap="1.5"
      role="button"
      tabindex="0"
      :class="['flex-1 cursor-pointer rounded-lg border p-3 text-[0.88rem] transition', boxClass('3')]"
      @click="toggle('3')"
    >
      <Flex align="bwc" class="font-extrabold">
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="3" :inline="false" />
          <span>메뉴 &amp; ADMIN-06 현장 세부탭 ACL 매트릭스</span>
        </Flex>
        <span class="rounded bg-gray-100 px-2 py-0.5 text-[0.82rem]">담당 행사 Scope: Glendale Day1~2</span>
      </Flex>
      <Grid cols="2" gap="2">
        <div class="space-y-1 rounded bg-gray-50 p-2">
          <div class="font-bold text-gray-700">백오피스 메뉴 (`ADMIN-01~11`)</div>
          <div>ADMIN-01 대시보드: <strong>미노출</strong> / 조회 / 편집</div>
          <div>ADMIN-04 3분할 재고: 미노출 / <strong>조회</strong> / 편집</div>
          <div>ADMIN-05 주문·정산: <strong>미노출</strong> / 조회 / 편집</div>
        </div>
        <div class="space-y-1 rounded border border-blue-200 bg-blue-50/50 p-2">
          <div class="font-bold text-blue-900">현장 작업 (`ADMIN-06` 세부 권한)</div>
          <div>[ ] ① 현장결제 · [☑] ② 패킹 · [☑] ③ QR 픽업</div>
          <div><strong>[☑] ④ 현장 교환 실행</strong> · <strong>[ ] ④ 현장 환불 실행</strong></div>
          <div><strong>[☑] 현장 GPS 예외 QR 스캔 승인</strong></div>
        </div>
      </Grid>
    </Flex>
  </Flex>
</template>

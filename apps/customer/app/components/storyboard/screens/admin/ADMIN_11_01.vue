<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" gap="2.5" class="flex-1">
    <!-- 1. 3대 문서 탭 -->
    <Flex
      align="bwc"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border px-3 py-2 text-[0.95rem] font-bold transition', boxClass('1')]"
      @click="toggle('1')"
    >
      <Flex align="sc" gap="1.5">
        <StoryboardPin description="1" :inline="false" />
        <span class="rounded bg-gray-100 px-2.5 py-0.5 text-gray-600">서비스 이용약관</span>
        <span class="rounded bg-gray-900 px-2.5 py-0.5 text-white">개인정보처리방침 (GPS·필수3종)</span>
        <span class="rounded bg-gray-100 px-2.5 py-0.5 text-gray-600">공통 수령·교환·환불 규정</span>
      </Flex>
      <span class="rounded bg-purple-100 px-2 py-0.5 text-[0.82rem] text-purple-800">MASTER 전용</span>
    </Flex>

    <!-- 2. 국/영 2단 편집기 -->
    <Flex
      dir="col"
      gap="2"
      role="button"
      tabindex="0"
      :class="['flex-1 cursor-pointer rounded-lg border p-3 text-[0.9rem] transition', boxClass('2')]"
      @click="toggle('2')"
    >
      <Flex align="bwc" class="font-extrabold">
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="2" :inline="false" />
          <span>국문(KO) · 영문(EN) 2단 동시 편집기</span>
        </Flex>
        <span :class="['rounded border px-3 py-1 text-[0.88rem] font-bold', darkBoxClass('2')]">저장 및 즉시 반영</span>
      </Flex>
      <Grid cols="2" gap="2" class="flex-1">
        <div class="rounded border border-gray-300 bg-gray-50 p-2.5">
          <div class="font-bold text-gray-700">[KO] 국문 전문</div>
          <p class="mt-1 text-[0.86rem] text-gray-500">제1조(수집 항목) 이름, 이메일, 휴대폰번호 및 결제 시 행사장 GPS 위치 정보(예외 승인 포함)...</p>
        </div>
        <div class="rounded border border-gray-300 bg-gray-50 p-2.5">
          <div class="font-bold text-gray-700">[EN] English Version</div>
          <p class="mt-1 text-[0.86rem] text-gray-500">Article 1 (Collection) Name, email, mobile number, and venue GPS verification on checkout...</p>
        </div>
      </Grid>
    </Flex>

    <!-- 3. 감사 로그 정책 안내 -->
    <Flex
      align="bwc"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border px-3 py-2 text-[0.88rem] transition', boxClass('3', 'border-slate-300 bg-slate-50')]"
      @click="toggle('3')"
    >
      <Flex align="sc" gap="1.5">
        <StoryboardPin description="3" :inline="false" />
        <span><strong>감사 로그(audit_logs):</strong> 로그인 · GPS 예외 · Hold↔Sale · 불량 · 현장결제 · QR수령 · 교환/환불 · 마스킹 해제 전 이력 1차부터 DB 필수 적재</span>
      </Flex>
      <span class="rounded bg-slate-200 px-2 py-0.5 text-[0.8rem] font-bold">조회 UI: 2차</span>
    </Flex>
  </Flex>
</template>

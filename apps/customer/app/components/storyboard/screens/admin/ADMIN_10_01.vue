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
  <AdminShell active-menu="ADMIN-10">
  <Grid cols="1fr 1.3fr" gap="2.5" class="flex-1">
    <!-- 1. 좌측: 미답변 우선 문의 목록 -->
    <Flex
      dir="col"
      gap="1.5"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border p-3 text-[0.9rem] transition', boxClass('1')]"
      @click="toggle('1')"
    >
      <Flex align="sc" gap="1.5" class="font-bold">
        <StoryboardPin description="1" :inline="false" />
        <span class="rounded bg-amber-500 px-2 py-0.5 text-white">미답변 우선 (3)</span>
        <span class="rounded bg-gray-100 px-2 py-0.5 text-gray-600">답변완료 (14)</span>
      </Flex>
      <Flex wrap gap="1" class="text-[0.76rem] font-bold">
        <span class="rounded bg-gray-900 px-1.5 py-0.5 text-white">전체</span>
        <span class="rounded bg-gray-100 px-1.5 py-0.5 text-gray-700">결제/환불</span>
        <span class="rounded bg-gray-100 px-1.5 py-0.5 text-gray-700">불량/누락</span>
        <span class="rounded bg-gray-100 px-1.5 py-0.5 text-gray-700">픽업/미수령</span>
        <span class="rounded bg-gray-100 px-1.5 py-0.5 text-gray-700">기타</span>
      </Flex>
      <div class="rounded border-2 border-blue-600 bg-blue-50/40 p-2">
        <Flex align="bwc" class="text-[0.82rem] font-bold">
          <span class="text-blue-700">[KO] 불량/누락 · 📎2 (필수)</span>
          <span class="font-mono text-gray-500">A-042</span>
        </Flex>
        <div class="mt-0.5 font-bold">수령한 티셔츠 프린팅 불량 문의드립니다</div>
      </div>
      <div class="rounded border border-gray-200 bg-gray-50 p-2">
        <Flex align="bwc" class="text-[0.82rem] font-bold">
          <span class="text-purple-700">[EN] Payment/Refund</span>
          <span class="font-mono text-gray-500">A-088</span>
        </Flex>
        <div class="mt-0.5 font-bold">When will my partial refund appear?</div>
      </div>
    </Flex>

    <!-- 우측: 2. 문의 원문/사진 + 3. 답변 작성 -->
    <Flex dir="col" gap="2">
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-3 text-[0.9rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span>문의 원문 &amp; 증빙 사진 확대</span>
          </Flex>
          <Flex gap="1.5" class="text-[0.82rem] text-blue-600 underline">
            <span>주문 A-042 →</span>
            <span>회원 홍길동 →</span>
          </Flex>
        </Flex>
        <p class="text-gray-600">부스 철수 후 개봉해 보니 등판 프린팅이 누락되어 있습니다. 증빙 사진 첨부합니다. 환불 검토 부탁드립니다.</p>
        <Flex gap="1.5">
          <span class="rounded bg-gray-200 px-2.5 py-1 text-[0.84rem] font-semibold">🔍 증빙사진 1</span>
          <span class="rounded bg-gray-200 px-2.5 py-1 text-[0.84rem] font-semibold">🔍 증빙사진 2</span>
        </Flex>
      </Flex>

      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-3 text-[0.9rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="3" :inline="false" />
          <span>운영팀 공식 답변 작성</span>
        </Flex>
        <div class="flex-1 rounded border border-gray-300 bg-gray-50 p-2 text-gray-400">
          답변 내용을 입력하세요 (수령 후 단순 변심·철수 후 교환 불가 / 중대 불량 환불 검토 안내 → 등록 시 APP-16 노출 · 푸시 발송)
        </div>
        <div :class="['rounded border py-1.5 text-center font-bold', darkBoxClass('3')]">
          답변 등록 &amp; 푸시 발송
        </div>
      </Flex>
    </Flex>
  </Grid>
  </AdminShell>
</template>

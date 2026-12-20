<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import AdminShell from '../../chrome/AdminShell.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass } = useScreenPin()
</script>

<template>
  <AdminShell active-menu="ADMIN-08" scope-mode="global">
  <Grid cols="1fr 1.25fr" gap="2.5" class="flex-1">
    <!-- 1. 좌측: 회원 목록 (마스킹 기본) -->
    <Flex
      dir="col"
      gap="1.5"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border p-3 text-[0.9rem] transition', boxClass('1')]"
      @click="toggle('1')"
    >
      <Flex align="bwc" class="font-extrabold">
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="1" :inline="false" />
          <span>회원 목록 (필수 3종 · 기본 마스킹)</span>
        </Flex>
        <span class="rounded border border-amber-400 bg-amber-50 px-2 py-0.5 text-[0.8rem] text-amber-900">마스킹 해제 (로그)</span>
      </Flex>
      <div class="rounded border border-gray-300 bg-gray-50 px-2 py-1 text-gray-400">이름 · 이메일 · 휴대폰 뒷4자리 · GPS예외 검색 🔍</div>
      <div class="space-y-1.5">
        <div class="rounded border-2 border-blue-600 bg-blue-50/40 p-2">
          <Flex align="bwc">
            <span class="font-bold">홍*동 <span class="rounded bg-blue-50 px-1 text-[0.74rem] text-blue-700">Google</span> (fan***@mail.com)</span>
            <span class="rounded bg-amber-100 px-1.5 py-0.5 text-[0.78rem] font-bold text-amber-800">GPS 예외</span>
          </Flex>
          <div class="text-[0.84rem] text-gray-500">010-****-5678 · 누적 3건 · $245.10</div>
        </div>
        <div class="rounded border border-gray-200 bg-gray-50 p-2">
          <Flex align="bwc">
            <span class="font-bold">Jane D** <span class="rounded bg-gray-200 px-1 text-[0.74rem] text-gray-700">이메일</span> (jane***@mail.com)</span>
            <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.78rem] font-bold text-emerald-800">정상</span>
          </Flex>
          <div class="text-[0.84rem] text-gray-500">+1 ***-***-9012 · 누적 1건 · $98.28</div>
        </div>
      </div>
    </Flex>

    <!-- 우측: 2. 회원 제어 & GPS 예외 + 3. 구매/교환/환불 이력 -->
    <Flex dir="col" gap="2">
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-3 text-[0.9rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="font-extrabold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span>회원 상세 제어 &amp; 행사별 GPS 예외</span>
          </Flex>
          <span class="rounded border border-red-300 bg-red-50 px-2 py-0.5 text-[0.82rem] text-red-700">이용 정지</span>
        </Flex>
        <Flex align="bwc" class="rounded border border-amber-300 bg-amber-50 px-2.5 py-1.5">
          <span class="font-bold text-amber-950">Glendale 행사 GPS 예외: 적용 중</span>
          <span class="rounded bg-gray-900 px-2 py-0.5 text-[0.82rem] font-bold text-white">GPS 재적용(해제)</span>
        </Flex>
      </Flex>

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
            <span>회원별 전체 구매 · 교환 · 환불 이력</span>
          </Flex>
          <span class="text-[0.82rem] text-blue-600">1:1 문의 이력(1)</span>
        </Flex>
        <div class="space-y-1.5">
          <Flex align="bwc" class="rounded bg-gray-50 px-2 py-1.5">
            <span><strong>08.11 Glendale</strong> · A-042 (#15 · 온라인)</span>
            <span class="font-bold text-blue-700">$98.28 · 교환완료 →</span>
          </Flex>
          <Flex align="bwc" class="rounded bg-gray-50 px-2 py-1.5">
            <span><strong>08.11 Glendale</strong> · A-019 (#08 · 현장)</span>
            <span class="font-bold text-red-600">$49.14 · 부분환불 →</span>
          </Flex>
        </div>
      </Flex>
    </Flex>
  </Grid>
  </AdminShell>
</template>

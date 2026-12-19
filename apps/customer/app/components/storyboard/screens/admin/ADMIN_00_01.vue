<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass, dangerBoxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" gap="2.5" class="flex-1">
    <Flex dir="col" align="cc" class="flex-1 rounded-lg border border-gray-200 bg-gray-50 p-4">
      <Flex dir="col" gap="2.5" class="w-full max-w-[36rem] rounded-xl border border-gray-300 bg-white p-4 shadow-sm">
        <Flex
          dir="col"
          align="cc"
          gap="0.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded border border-dashed px-3 py-2 text-center transition', boxClass('1')]"
          @click="toggle('1')"
        >
          <Flex align="cc" gap="1.5">
            <StoryboardPin description="1" :inline="false" />
            <span class="text-[1.35rem] font-extrabold text-gray-900">ON-SITE MD</span>
          </Flex>
          <span class="text-[0.95rem] font-semibold text-gray-500">Admin &amp; Staff 단일 통합 로그인 (PC·태블릿·모바일)</span>
        </Flex>

        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded border p-2.5 transition', boxClass('2')]"
          @click="toggle('2')"
        >
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="text-[1rem] font-bold">이메일 또는 스태프 사번 ID</span>
          </Flex>
          <div class="rounded border border-gray-300 bg-gray-50 px-2 py-1 text-[0.95rem] text-gray-400">admin@onsite-md.kr / STAFF-012</div>
        </Flex>

        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded border p-2.5 transition', boxClass('3')]"
          @click="toggle('3')"
        >
          <Flex align="bwc">
            <Flex align="sc" gap="1.5">
              <StoryboardPin description="3" :inline="false" />
              <span class="text-[1rem] font-bold">비밀번호</span>
            </Flex>
            <span class="text-[0.88rem] text-gray-400">👁 표시</span>
          </Flex>
          <div class="rounded border border-gray-300 bg-gray-50 px-2 py-1 text-[0.95rem] text-gray-400">••••••••••••</div>
          <Flex
            align="sc"
            gap="1.5"
            role="button"
            tabindex="0"
            :class="['cursor-pointer rounded border px-2 py-1 text-[0.9rem] font-bold transition', dangerBoxClass('3-1')]"
            @click.stop="toggle('3-1')"
          >
            <StoryboardPin description="3-1" :inline="false" />
            <span>5회 실패 15분 자동 잠금 (잔여 14:52 · 마스터 해제)</span>
          </Flex>
        </Flex>

        <Flex
          align="cc"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border py-2 text-[1.05rem] font-bold transition', darkBoxClass('4')]"
          @click="toggle('4')"
        >
          <StoryboardPin description="4" :inline="false" />
          <span>로그인 (8시간 세션 · 권한별 자동 랜딩)</span>
        </Flex>
      </Flex>
    </Flex>

    <Grid cols="2" gap="2.5">
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.92rem] transition', boxClass('5')]"
        @click="toggle('5')"
      >
        <Flex align="bwc" class="font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="5" :inline="false" />
            <span>공용기기 4자리 PIN 빠른 전환</span>
          </Flex>
          <span class="rounded bg-blue-50 px-1.5 py-0.5 text-[0.82rem] text-blue-700">STAFF → ADMIN-06</span>
        </Flex>
        <div class="text-gray-600">현장 태블릿 교대 시 상단 프로필에서 4자리 PIN 입력으로 즉시 작업자 전환</div>
      </Flex>

      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.92rem] transition', boxClass('6')]"
        @click="toggle('6')"
      >
        <Flex align="bwc" class="font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="6" :inline="false" />
            <span>최초/임시 PW 강제 변경 모달</span>
          </Flex>
          <span class="rounded bg-red-50 px-1.5 py-0.5 text-[0.82rem] text-red-700">닫기 불가</span>
        </Flex>
        <div class="text-gray-600">셀프 재설정 없음 — 마스터가 ADMIN-09에서 임시 PW 초기화 및 잠금 해제</div>
      </Flex>
    </Grid>
  </Flex>
</template>

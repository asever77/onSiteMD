<!--
  ADMIN_00_01 와이어프레임 화면 예시 (관리자 로그인)
  - 파일명(`ADMIN_00_01.vue`)이 sample.json의 `content.screenId`와 일치하므로
    screens/registry.ts에서 별도 등록 없이 자동으로 연결됩니다.
  - <StoryboardPin description="번호" /> 또는 useStoryboardContext()를 사용해
    우측 설명표(StoryboardDescription)와 양방향 하이라이트 연동이 동작합니다.
-->
<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import { useStoryboardContext, type DescriptionId } from '../context'
import StoryboardPin from '../StoryboardPin.vue'
import type { StoryboardSlideData } from '../types'

defineProps<{
  slide: StoryboardSlideData
}>()

// [사용자 정의 컴포저블] 상위 <StoryboardSlide>가 provide한 상태 구독
const ctx = useStoryboardContext()

function isActive(id: DescriptionId): boolean {
  return ctx?.isPinActive(id) ?? false
}

function toggle(id: DescriptionId) {
  ctx?.toggleDescription(id)
}

// 활성 상태에 따라 와이어프레임 영역에 강조 테두리를 부여하는 헬퍼
function highlightClass(id: DescriptionId) {
  return isActive(id)
    ? 'border-amber-500 bg-amber-50/80 ring-2 ring-amber-300/70'
    : 'border-gray-300 bg-white hover:border-blue-400'
}
</script>

<template>
  <Flex dir="col" gap="3" class="flex-1">
    <!-- 메인 화면 영역: 중앙 로그인 카드 -->
    <Flex
      dir="col"
      align="cc"
      class="flex-1 rounded border border-gray-200 bg-gray-50/80 p-5"
    >
      <Flex
        dir="col"
        gap="3"
        class="w-full max-w-[34rem] rounded-lg border border-gray-300 bg-white p-5 shadow-sm"
      >
        <!-- 1. 로고 / 타이틀 -->
        <Flex
          dir="col"
          align="cc"
          gap="1"
          role="button"
          tabindex="0"
          :class="[
            'cursor-pointer rounded border border-dashed px-3 py-2.5 text-center transition',
            highlightClass('1'),
          ]"
          @click="toggle('1')"
          @keydown.enter.prevent="toggle('1')"
        >
          <Flex align="cc" gap="1.5">
            <StoryboardPin description="1" :inline="false" />
            <span class="text-[1.4rem] font-extrabold tracking-tight text-gray-900">
              ON-SITE MD
            </span>
          </Flex>
          <span class="text-[1rem] font-semibold text-gray-500">
            Back-Office 관리자 로그인
          </span>
        </Flex>

        <!-- 2. 이메일(ID) 입력 -->
        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="[
            'cursor-pointer rounded border p-2.5 transition',
            highlightClass('2'),
          ]"
          @click="toggle('2')"
          @keydown.enter.prevent="toggle('2')"
        >
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="text-[1.05rem] font-bold text-gray-700">이메일 (ID)</span>
          </Flex>
          <div class="rounded border border-gray-300 bg-gray-50 px-2.5 py-1.5 text-[1.05rem] text-gray-400">
            admin@onsite-md.kr
          </div>
        </Flex>

        <!-- 3. 비밀번호 입력 + 3-1. 잠금 경고 상태 -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="[
            'cursor-pointer rounded border p-2.5 transition',
            highlightClass('3'),
          ]"
          @click="toggle('3')"
          @keydown.enter.prevent="toggle('3')"
        >
          <Flex align="bwc" gap="1.5">
            <Flex align="sc" gap="1.5">
              <StoryboardPin description="3" :inline="false" />
              <span class="text-[1.05rem] font-bold text-gray-700">비밀번호</span>
            </Flex>
            <span class="text-[0.95rem] text-gray-400">표시 토글 👁</span>
          </Flex>
          <div class="rounded border border-gray-300 bg-gray-50 px-2.5 py-1.5 text-[1.05rem] text-gray-400">
            ••••••••••••
          </div>

          <!-- 3-1. 5회 실패 15분 잠금 인라인 에러 -->
          <Flex
            align="sc"
            gap="1.5"
            role="button"
            tabindex="0"
            :class="[
              'mt-0.5 cursor-pointer rounded border px-2 py-1 text-[0.95rem] font-semibold transition',
              isActive('3-1')
                ? 'border-amber-500 bg-amber-100 text-amber-900 ring-2 ring-amber-300/80'
                : 'border-red-200 bg-red-50 text-red-700 hover:border-red-400',
            ]"
            @click.stop="toggle('3-1')"
            @keydown.enter.stop.prevent="toggle('3-1')"
          >
            <StoryboardPin description="3-1" :inline="false" />
            <span>로그인 5회 실패로 15분 잠금 (잔여 14:52)</span>
          </Flex>
        </Flex>

        <!-- 4. 로그인 버튼 -->
        <Flex
          align="cc"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="[
            'cursor-pointer rounded border py-2 text-[1.15rem] font-bold transition',
            isActive('4')
              ? 'border-amber-500 bg-amber-500 text-white ring-2 ring-amber-300'
              : 'border-gray-900 bg-gray-900 text-white hover:bg-gray-800',
          ]"
          @click="toggle('4')"
          @keydown.enter.prevent="toggle('4')"
        >
          <StoryboardPin description="4" :inline="false" />
          <span>로그인</span>
        </Flex>

        <!-- 5. 분실 / 잠금 해제 안내 -->
        <Flex
          align="sc"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="[
            'cursor-pointer rounded border border-dashed px-2.5 py-1.5 text-[0.95rem] text-gray-500 transition',
            highlightClass('5'),
          ]"
          @click="toggle('5')"
          @keydown.enter.prevent="toggle('5')"
        >
          <StoryboardPin description="5" :inline="false" />
          <span>비밀번호 분실 또는 잠금 시 마스터 관리자에게 문의하세요.</span>
        </Flex>
      </Flex>
    </Flex>

    <!-- 하단 보조 상태 모달 프리뷰 (6. 스태프 분기 / 7. 최초·임시 PW 변경) -->
    <Grid cols="2" gap="2.5">
      <!-- 6. 현장 스태프 분기 모달 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="[
          'cursor-pointer rounded border p-3 transition',
          highlightClass('6'),
        ]"
        @click="toggle('6')"
        @keydown.enter.prevent="toggle('6')"
      >
        <Flex align="bwc" gap="1.5">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="6" :inline="false" />
            <span class="text-[1.05rem] font-bold text-gray-800">스태프 분기 모달</span>
          </Flex>
          <span class="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9rem] text-gray-500">Modal</span>
        </Flex>
        <p class="text-[0.95rem] text-gray-600">
          현장 스태프 계정입니다. 스태프 앱(STAFF-01)으로 이동해 주세요.
        </p>
        <Flex align="ec">
          <span class="rounded border border-blue-600 bg-blue-600 px-2 py-0.5 text-[0.95rem] font-semibold text-white">
            STAFF-01 이동
          </span>
        </Flex>
      </Flex>

      <!-- 7. 최초/임시 PW 강제 변경 모달 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="[
          'cursor-pointer rounded border p-3 transition',
          highlightClass('7'),
        ]"
        @click="toggle('7')"
        @keydown.enter.prevent="toggle('7')"
      >
        <Flex align="bwc" gap="1.5">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="7" :inline="false" />
            <span class="text-[1.05rem] font-bold text-gray-800">최초/임시 PW 변경 모달</span>
          </Flex>
          <span class="rounded bg-red-50 px-1.5 py-0.5 font-mono text-[0.9rem] font-semibold text-red-600">닫기 불가</span>
        </Flex>
        <Grid cols="2" gap="1.5">
          <div class="rounded border border-gray-300 bg-gray-50 px-2 py-1 text-[0.9rem] text-gray-400">
            새 비밀번호
          </div>
          <div class="rounded border border-gray-300 bg-gray-50 px-2 py-1 text-[0.9rem] text-gray-400">
            새 비밀번호 확인
          </div>
        </Grid>
        <Flex align="ec">
          <span class="rounded bg-gray-900 px-2 py-0.5 text-[0.95rem] font-semibold text-white">
            변경 후 진입
          </span>
        </Flex>
      </Flex>
    </Grid>
  </Flex>
</template>

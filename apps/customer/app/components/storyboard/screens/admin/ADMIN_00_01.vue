<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass, dangerBoxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" gap="2" class="flex-1">
    <Flex dir="col" align="cc" class="flex-1 rounded-lg border border-gray-200 bg-gray-50 p-3.5">
      <Flex dir="col" gap="2" class="w-full max-w-[38rem] rounded-xl border border-gray-300 bg-white p-4 shadow-sm">
        <Flex
          dir="col"
          align="cc"
          gap="0.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded border border-dashed px-3 py-2 text-center transition', boxClass('1')]"
          @click="toggle('1')"
        >
          <Flex align="bwc" class="w-full">
            <Flex align="sc" gap="1.5">
              <StoryboardPin description="1" :inline="false" />
              <span class="text-[1.3rem] font-extrabold text-gray-900">ON-SITE MD</span>
            </Flex>
            <span class="rounded-full border border-blue-300 bg-blue-50 px-2 py-0.5 text-[0.8rem] font-extrabold text-blue-800">
              🌐 KO / EN
            </span>
          </Flex>
          <span class="text-[0.88rem] font-semibold text-gray-500">Admin &amp; Staff 단일 통합 로그인 (PC·태블릿·모바일 · 현지 스태프 EN 자동 적용)</span>
        </Flex>

        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded border p-2 transition', boxClass('2')]"
          @click="toggle('2')"
        >
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="text-[0.95rem] font-bold">관리자 이메일 또는 고정 스태프 ID</span>
          </Flex>
          <div class="rounded border border-gray-300 bg-gray-50 px-2.5 py-1 text-[0.9rem] text-gray-500">
            admin@onsite-md.kr / staff01 · staff02 ...
          </div>
        </Flex>

        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded border p-2 transition', boxClass('3')]"
          @click="toggle('3')"
        >
          <Flex align="bwc">
            <Flex align="sc" gap="1.5">
              <StoryboardPin description="3" :inline="false" />
              <span class="text-[0.95rem] font-bold">비밀번호</span>
            </Flex>
            <span class="text-[0.84rem] text-gray-400">👁 표시</span>
          </Flex>
          <div class="rounded border border-gray-300 bg-gray-50 px-2.5 py-1 text-[0.9rem] text-gray-400">••••••••••••</div>
          <Flex
            align="sc"
            gap="1.5"
            role="button"
            tabindex="0"
            :class="['cursor-pointer rounded border px-2 py-1 text-[0.84rem] font-bold transition', dangerBoxClass('3-1')]"
            @click.stop="toggle('3-1')"
          >
            <StoryboardPin description="3-1" :inline="false" />
            <span>5회 실패 15분 잠금 (마스터·담당 운영관리자 즉시 해제 가능)</span>
          </Flex>
        </Flex>

        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('4')]"
          @click="toggle('4')"
        >
          <div :class="['flex items-center justify-center gap-1.5 rounded-lg border py-2 text-[1rem] font-bold', darkBoxClass('4')]">
            <StoryboardPin description="4" :inline="false" />
            <span>로그인 (행사 하루 · 최대 24시간 세션 · 근무시간 자동 기록)</span>
          </div>
          <Flex align="bwc" class="px-1 text-[0.82rem] font-semibold text-gray-600">
            <span>※ 행사 현지 마감 +2시간 후 자동 만료</span>
            <span class="font-bold text-blue-700 underline">비밀번호를 잊으셨나요? / 초기화 요청 →</span>
          </Flex>
        </Flex>
      </Flex>
    </Flex>

    <Grid cols="2" gap="2.5">
      <!-- 5. 공용 태블릿 작업자 교대 전환 & 근무시간 기록 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.88rem] transition', boxClass('5', 'border-blue-300 bg-blue-50/40')]"
        @click="toggle('5')"
      >
        <Flex align="bwc" class="font-bold text-blue-950">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="5" :inline="false" />
            <span>공용 태블릿 작업자 교대 &amp; 출퇴근 기록</span>
          </Flex>
          <span class="rounded bg-blue-100 px-1.5 py-0.5 text-[0.76rem] text-blue-800">개인폰은 전환 불필요</span>
        </Flex>
        <div class="rounded border border-blue-200 bg-white px-2 py-1 text-[0.8rem] text-gray-700">
          상단 프로필 → <strong>교대 아이디 선택(`staff02 ▾`) → [변경] → 비밀번호 입력 모달</strong> (실제 교대 시안: `ADMIN-06-4`)
        </div>
        <div class="text-[0.78rem] text-blue-900">
          ※ 전환/로그아웃 시 이전 작업자 <strong>로그아웃 시각</strong> + 새 작업자 <strong>로그인 시각 · 이름 스냅샷</strong> 자동 저장 → 근무시간 집계
        </div>
      </Flex>

      <!-- 6. 비밀번호 초기화 요청 & 직접/요청 설정 모달 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.88rem] transition', boxClass('6', 'border-amber-300 bg-amber-50/40')]"
        @click="toggle('6')"
      >
        <Flex align="bwc" class="font-bold text-amber-950">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="6" :inline="false" />
            <span>비밀번호 초기화 요청 · 최초 비번 설정</span>
          </Flex>
          <span class="rounded bg-amber-200 px-1.5 py-0.5 text-[0.76rem] text-amber-900">로그인 화면 요청</span>
        </Flex>
        <div class="text-[0.8rem] text-gray-700">
          • <strong>관리자</strong>: 이메일 재설정 링크 발송 또는 마스터 초기화 요청<br>
          • <strong>스태프(`staff01`)</strong>: ID 입력 → `ADMIN-09` 알림 전송 → <strong>관리자 임시비번 발급/직접 지정</strong> → 최초 로그인 시 본인 비번 변경 모달
        </div>
      </Flex>
    </Grid>
  </Flex>
</template>

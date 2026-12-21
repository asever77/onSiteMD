<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass, dangerBoxClass } = useScreenPin()
</script>

<template>
  <Grid cols="2" gap="3" class="flex-1">
    <!-- 좌측: 모바일 로그인 메인 화면 -->
    <Flex dir="col" gap="2.5" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3.5 shadow-sm">
      <Flex align="bwc" class="border-b border-gray-200 pb-2">
        <span class="text-[1.15rem] font-extrabold text-gray-900">ON-SITE MD</span>
        <Flex
          align="sc"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-full border px-2 py-0.5 text-[0.95rem] font-bold transition', boxClass('1')]"
          @click="toggle('1')"
        >
          <StoryboardPin description="1" :inline="false" />
          <span>KO / EN</span>
        </Flex>
      </Flex>

      <div class="rounded-lg border border-dashed border-gray-300 bg-white py-4 text-center">
        <div class="text-[1.45rem] font-extrabold text-gray-900">ON-SITE MD</div>
        <div class="mt-0.5 text-[0.95rem] text-gray-500">기다림 없는 글로벌 현장 MD 픽업</div>
        <div class="mt-1 inline-block rounded bg-emerald-50 px-2 py-0.5 text-[0.9rem] font-semibold text-emerald-700">
          해외 팬 SMS 본인인증 불필요
        </div>
      </div>

      <!-- 2: 소셜 로그인 (기존/신규 자동 판별) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="text-[1rem] font-bold text-gray-800">소셜 로그인 (자동 가입 판별)</span>
          </Flex>
          <Flex align="sc" gap="1">
            <span class="rounded bg-violet-100 px-1.5 py-0.5 font-mono text-[0.74rem] font-bold text-violet-900">NATIVE SDK</span>
            <span class="rounded bg-blue-50 px-1.5 py-0.5 text-[0.78rem] font-bold text-blue-700">비번 없음</span>
          </Flex>
        </Flex>
        <div class="rounded border border-gray-300 bg-white py-1.5 text-center text-[0.98rem] font-semibold">
          Google로 계속하기
        </div>
        <div class="rounded bg-gray-900 py-1.5 text-center text-[0.98rem] font-semibold text-white">
          Apple로 계속하기 (iOS 필수)
        </div>
        <div class="rounded bg-yellow-300 py-1.5 text-center text-[0.98rem] font-semibold text-gray-900">
          카카오로 계속하기
        </div>
      </Flex>

      <div class="flex items-center gap-2 text-[0.88rem] text-gray-400">
        <div class="h-px flex-1 bg-gray-300" />
        <span>또는 이메일 계정으로 이용</span>
        <div class="h-px flex-1 bg-gray-300" />
      </div>

      <!-- 3: 이메일 로그인 / 이메일 회원가입 별개 분리 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span class="text-[1rem] font-bold text-gray-800">이메일 로그인 · 회원가입 분리</span>
          </Flex>
          <span class="rounded bg-violet-50 px-1.5 py-0.5 text-[0.8rem] font-bold text-violet-700">→ APP_01_02</span>
        </Flex>
        <Grid cols="2" gap="1.5">
          <div class="rounded border border-gray-800 bg-gray-900 py-1.5 text-center text-[0.98rem] font-bold text-white">
            이메일 로그인
          </div>
          <div class="rounded border border-gray-400 bg-white py-1.5 text-center text-[0.98rem] font-bold text-gray-800">
            이메일 회원가입
          </div>
        </Grid>
      </Flex>

      <!-- 4: 비회원 둘러보기 -->
      <Flex
        align="cc"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['mt-auto cursor-pointer rounded border border-dashed py-1.5 text-[0.95rem] font-semibold text-gray-600 transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <StoryboardPin description="4" :inline="false" />
        <span>비회원으로 둘러보기 (Guest)</span>
      </Flex>
    </Flex>

    <!-- 우측: 소셜 최초 가입 필수 3종 입력 + 정지 계정 차단 모달 -->
    <Flex dir="col" gap="2.5">
      <Flex
        dir="col"
        gap="2"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-xl border p-3.5 transition', boxClass('5')]"
        @click="toggle('5')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="5" :inline="false" />
            <span class="text-[1.08rem] font-extrabold text-gray-900">소셜 최초 가입 — 필수 3종 입력</span>
          </Flex>
          <span class="rounded bg-blue-50 px-1.5 py-0.5 text-[0.88rem] font-bold text-blue-700">소셜 신규만</span>
        </Flex>
        <div class="rounded bg-blue-50/70 px-2.5 py-1.5 text-[0.88rem] text-blue-900">
          소셜 로그인 시 기존 회원은 즉시 홈 이동 · <strong>최초 가입자만</strong> 비밀번호 없이 필수 3종 입력
        </div>
        <div class="space-y-1.5 text-[0.95rem]">
          <div>
            <div class="font-bold text-gray-700">이름 (필수)</div>
            <div class="rounded border border-gray-300 bg-gray-50 px-2 py-1 text-gray-400">홍길동 / Jane Doe</div>
          </div>
          <div>
            <div class="font-bold text-gray-700">이메일 (필수 · 소셜 제공 시 자동 채움)</div>
            <div class="rounded border border-gray-300 bg-gray-50 px-2 py-1 text-gray-400">fan@example.com</div>
          </div>
          <div>
            <div class="font-bold text-gray-700">휴대폰번호 (필수 · SMS 인증 없음)</div>
            <Flex gap="1.5">
              <div class="w-[7rem] rounded border border-gray-300 bg-gray-50 px-2 py-1 text-gray-600">+82 ▾</div>
              <div class="flex-1 rounded border border-gray-300 bg-gray-50 px-2 py-1 text-gray-400">010-1234-5678</div>
            </Flex>
          </div>
        </div>
        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded border px-2 py-1.5 text-[0.9rem] transition', boxClass('5-1')]"
          @click.stop="toggle('5-1')"
        >
          <Flex align="bwc">
            <Flex align="sc" gap="1.5">
              <StoryboardPin description="5-1" :inline="false" />
              <span>[☑] (필수) 서비스 이용약관 동의</span>
            </Flex>
            <span class="font-bold text-blue-700 underline">보기 &gt;</span>
          </Flex>
          <Flex align="bwc" class="pl-6">
            <span>[☑] (필수) 개인정보 수집·이용 (3종·GPS)</span>
            <span class="font-bold text-blue-700 underline">보기 &gt;</span>
          </Flex>
        </Flex>
        <div :class="['mt-auto rounded border py-1.5 text-center text-[1rem] font-bold', darkBoxClass('5')]">
          가입 완료 후 행사 홈 진입
        </div>
      </Flex>

      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-3 transition', dangerBoxClass('6')]"
        @click="toggle('6')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="6" :inline="false" />
          <span class="text-[1.05rem] font-bold">정지 계정(SUSPENDED) 차단 모달</span>
        </Flex>
        <p class="text-[0.95rem]">
          운영 정책에 의해 이용이 제한된 계정입니다. 고객센터에 문의해 주세요.
        </p>
      </Flex>
    </Flex>
  </Grid>
</template>

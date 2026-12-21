<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass } = useScreenPin()
</script>

<template>
  <Grid cols="2" gap="3" class="flex-1">
    <!-- 좌측: 이메일 로그인 화면 + 비밀번호 찾기 모달 -->
    <Flex dir="col" gap="2.5">
      <Flex dir="col" gap="2" class="flex-1 rounded-xl border-2 border-gray-800 bg-gray-50 p-3.5 shadow-sm">
        <Flex align="bwc" class="border-b border-gray-200 pb-2">
          <span class="text-[1.1rem] font-extrabold text-gray-900">← 이메일 로그인</span>
          <span class="rounded bg-gray-200 px-1.5 py-0.5 text-[0.85rem] font-bold text-gray-700">기존 회원</span>
        </Flex>

        <!-- 1: 이메일 + 비밀번호 입력 -->
        <Flex
          dir="col"
          gap="2"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-3 transition', boxClass('1')]"
          @click="toggle('1')"
        >
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="1" :inline="false" />
            <span class="text-[1rem] font-bold text-gray-800">이메일 · 비밀번호 입력</span>
          </Flex>
          <div class="space-y-2 text-[0.95rem]">
            <div>
              <div class="font-bold text-gray-700">이메일</div>
              <div class="rounded border border-gray-300 bg-white px-2.5 py-1.5 text-gray-500">fan@example.com</div>
            </div>
            <div>
              <div class="font-bold text-gray-700">비밀번호</div>
              <Flex align="bwc" class="rounded border border-gray-300 bg-white px-2.5 py-1.5 text-gray-500">
                <span>••••••••••••</span>
                <span class="text-[0.85rem] font-semibold text-gray-400">👁 보기</span>
              </Flex>
            </div>
            <div class="rounded bg-red-50 px-2 py-1 text-[0.86rem] font-medium text-red-600">
              ※ 불일치 시: "이메일 또는 비밀번호가 올바르지 않습니다."
            </div>
          </div>
        </Flex>

        <!-- 2: 로그인 CTA & 회원가입/비번찾기 분기 -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['mt-auto cursor-pointer rounded-lg border p-2.5 transition', boxClass('2')]"
          @click="toggle('2')"
        >
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="text-[0.95rem] font-bold text-gray-700">로그인 실행 · 보조 링크</span>
          </Flex>
          <div :class="['rounded border py-1.5 text-center text-[1rem] font-bold', darkBoxClass('2')]">
            이메일로 로그인
          </div>
          <Flex align="bwc" class="px-1 text-[0.88rem] font-semibold text-gray-600">
            <span class="underline">비밀번호 찾기</span>
            <span class="text-blue-700 underline">계정이 없으신가요? 회원가입 →</span>
          </Flex>
        </Flex>
      </Flex>

      <!-- 3: 비밀번호 찾기(재설정 메일 발송) + 3-1: 메일 링크 클릭 후 새 비밀번호 설정 랜딩 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border p-2.5 transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span class="text-[0.98rem] font-extrabold text-gray-900">비밀번호 찾기 · 재설정 실행</span>
          </Flex>
          <span class="rounded bg-amber-50 px-1.5 py-0.5 text-[0.78rem] font-bold text-amber-800">Modal + Landing</span>
        </Flex>
        <Flex gap="1.5" class="text-[0.88rem]">
          <div class="flex-1 rounded border border-gray-300 bg-gray-50 px-2 py-1 text-gray-400">
            가입한 이메일 입력 → 30분 유효 링크 발송
          </div>
          <div class="rounded bg-gray-800 px-2.5 py-1 font-bold text-white">링크 발송</div>
        </Flex>
        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2 text-[0.84rem] transition', boxClass('3-1', 'border-blue-300 bg-blue-50/50')]"
          @click.stop="toggle('3-1')"
        >
          <Flex align="bwc" class="font-bold text-blue-950">
            <Flex align="sc" gap="1">
              <StoryboardPin description="3-1" :inline="false" />
              <span>[메일 링크 랜딩] 새 비밀번호 설정 (유니버설 링크 / 웹)</span>
            </Flex>
            <span class="text-[0.76rem] text-red-600">30분 만료 시 재발송 안내</span>
          </Flex>
          <Grid cols="2" gap="1.5" class="text-[0.8rem]">
            <div class="rounded border border-blue-200 bg-white px-2 py-1 text-gray-400">새 비밀번호 (8~20자)</div>
            <div class="rounded border border-blue-200 bg-white px-2 py-1 text-gray-400">새 비밀번호 확인 → 변경 완료</div>
          </Grid>
        </Flex>
      </Flex>
    </Flex>

    <!-- 우측: 이메일 회원가입 화면 (이름 · 이메일 · 휴대폰 · 비밀번호 · 비밀번호 확인) -->
    <Flex dir="col" gap="2" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3.5 shadow-sm">
      <Flex align="bwc" class="border-b border-gray-200 pb-2">
        <span class="text-[1.1rem] font-extrabold text-gray-900">← 이메일 회원가입</span>
        <span class="rounded bg-violet-100 px-1.5 py-0.5 text-[0.85rem] font-bold text-violet-800">신규 회원</span>
      </Flex>

      <!-- 4: 이메일 중복확인 + 비밀번호 / 비밀번호 확인 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="4" :inline="false" />
          <span class="text-[1rem] font-bold text-gray-800">계정 정보 (이메일 · 비밀번호 · 확인)</span>
        </Flex>
        <div class="space-y-1.5 text-[0.92rem]">
          <div>
            <div class="font-bold text-gray-700">이메일 (필수)</div>
            <Flex gap="1.5">
              <div class="flex-1 rounded border border-gray-300 bg-white px-2 py-1 text-gray-500">fan@example.com</div>
              <div class="rounded border border-gray-700 bg-gray-800 px-2.5 py-1 text-[0.85rem] font-bold text-white">중복확인</div>
            </Flex>
          </div>
          <div>
            <div class="font-bold text-gray-700">비밀번호 (필수 · 영문/숫자/특수문자 8~20자)</div>
            <Flex align="bwc" class="rounded border border-gray-300 bg-white px-2 py-1 text-gray-400">
              <span>비밀번호 입력</span>
              <span class="text-[0.82rem]">👁</span>
            </Flex>
          </div>
          <div>
            <div class="font-bold text-gray-700">비밀번호 확인 (필수)</div>
            <Flex align="bwc" class="rounded border border-emerald-400 bg-white px-2 py-1 text-gray-600">
              <span>••••••••••••</span>
              <span class="text-[0.82rem] font-bold text-emerald-700">✓ 일치</span>
            </Flex>
          </div>
        </div>
      </Flex>

      <!-- 5: 회원 필수 정보 (이름 + 휴대폰번호 + 약관 동의) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2.5 transition', boxClass('5')]"
        @click="toggle('5')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="5" :inline="false" />
          <span class="text-[1rem] font-bold text-gray-800">회원 필수 정보 (이름 · 휴대폰 · 약관)</span>
        </Flex>
        <div class="space-y-1.5 text-[0.92rem]">
          <div>
            <div class="font-bold text-gray-700">이름 (필수 · 2~50자)</div>
            <div class="rounded border border-gray-300 bg-white px-2 py-1 text-gray-400">홍길동 / Jane Doe</div>
          </div>
          <div>
            <div class="font-bold text-gray-700">휴대폰번호 (필수 · SMS 인증 없음)</div>
            <Flex gap="1.5">
              <div class="w-[6.5rem] rounded border border-gray-300 bg-white px-2 py-1 text-gray-600">+82 ▾</div>
              <div class="flex-1 rounded border border-gray-300 bg-white px-2 py-1 text-gray-400">010-1234-5678</div>
            </Flex>
          </div>
        </div>

        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded border px-2 py-1.5 text-[0.88rem] transition', boxClass('5-1')]"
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
          이메일 회원가입 완료 → 행사 홈 진입
        </div>
      </Flex>
    </Flex>
  </Grid>
</template>

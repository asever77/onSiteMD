<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" gap="3" class="flex-1">
    <div class="rounded-lg border border-gray-900 bg-gray-900 p-4 text-white">
      <div class="text-[1rem] font-semibold tracking-wider text-blue-300 uppercase">
        ON-SITE MD · Front-Office Storyboard v1.0
      </div>
      <div class="mt-1 text-[1.9rem] font-extrabold tracking-tight">
        사용자 페이지 (apps/customer) 화면설계서
      </div>
      <div class="mt-1.5 flex flex-wrap gap-1.5 text-[0.95rem]">
        <span class="rounded bg-white/15 px-2 py-0.5">2원화 구조</span>
        <span class="rounded bg-white/15 px-2 py-0.5">필수 3종 회원가입</span>
        <span class="rounded bg-white/15 px-2 py-0.5">온라인·현장 공통 GPS · 주문 시 재고차감</span>
        <span class="rounded bg-white/15 px-2 py-0.5">타임슬롯 배정 · 현장 미결제 자동취소</span>
        <span class="rounded bg-white/15 px-2 py-0.5">활성 15화면 (APP-05/06/08/11 폐지)</span>
      </div>
    </div>

    <Grid cols="3" gap="2.5" class="flex-1">
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-3 transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="1" :inline="false" />
          <span class="text-[1.15rem] font-extrabold text-gray-900">1. 핵심 구매 여정 (5종)</span>
        </Flex>
        <ul class="space-y-1 text-[1rem] text-gray-700">
          <li><strong>APP-01</strong> 로그인 · 회원가입 · 약관모달 (3p)</li>
          <li><strong>APP-02</strong> 행사 홈 · 전역 교환타임 고정 바</li>
          <li><strong>APP-03</strong> MD 상품 목록 (단독/합동 분기)</li>
          <li><strong>APP-04</strong> 상품 상세 · 다중 옵션 · 재고 알림</li>
          <li class="text-gray-400 line-through">APP-05 / APP-06 (TOTP·Pass 폐지)</li>
          <li><strong>APP-07</strong> 장바구니 &amp; 바로 결제 (공통 GPS · 재고차감)</li>
          <li class="text-gray-400 line-through">APP-08 (장바구니로 통합 폐지)</li>
        </ul>
      </Flex>

      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-3 transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="2" :inline="false" />
          <span class="text-[1.15rem] font-extrabold text-gray-900">2. 픽업 · 결제 명세 · 취소 (3종)</span>
        </Flex>
        <ul class="space-y-1 text-[1rem] text-gray-700">
          <li><strong>APP-09</strong> 픽업 QR 리스트 · 현장대기 개별목록</li>
          <li><strong>APP-10</strong> 주문·결제 상세 · QR · 타임슬롯 (2p)</li>
          <li class="text-gray-400 line-through">APP-11 (별도 영수증 → APP-10 통합 폐지)</li>
          <li><strong>APP-12</strong> 주문 취소 신청 (QR 스캔 전까지)</li>
        </ul>
        <div class="mt-auto rounded border border-blue-200 bg-blue-50 p-2 text-[0.95rem] text-blue-900">
          <strong>현장 교환·환불:</strong> 수령 완료 후 현장 스태프(ADMIN-06 ③) 처리 결과를 APP-10에 실시간 반영
        </div>
      </Flex>

      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-3 transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="3" :inline="false" />
          <span class="text-[1.15rem] font-extrabold text-gray-900">3. 마이 · CS · 알림 (7종)</span>
        </Flex>
        <ul class="space-y-1 text-[1rem] text-gray-700">
          <li><strong>APP-13</strong> 마이페이지 (필수 3종 프로필)</li>
          <li><strong>APP-14</strong> 1:1 고객 문의 목록</li>
          <li><strong>APP-15</strong> 1:1 문의 작성 (사진 최대 3장)</li>
          <li><strong>APP-16</strong> 1:1 문의 상세 (답변 시 잠금)</li>
          <li><strong>APP-17</strong> 공지사항 &amp; 4대 FAQ</li>
          <li><strong>APP-18</strong> 알림함 (결제순 호출 · QR발급)</li>
          <li><strong>APP-19</strong> 계정 · 언어 · 약관 · 탈퇴</li>
        </ul>
      </Flex>
    </Grid>
  </Flex>
</template>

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
      <div class="text-[1rem] font-semibold tracking-wider text-emerald-300 uppercase">
        ON-SITE MD · Back-Office &amp; Staff Unified Storyboard v1.0
      </div>
      <div class="mt-1 text-[1.9rem] font-extrabold tracking-tight">
        관리자·스태프 통합페이지 (apps/admin) 화면설계서
      </div>
      <div class="mt-1.5 flex flex-wrap gap-1.5 text-[0.95rem]">
        <span class="rounded bg-white/15 px-2 py-0.5">전 화면 반응형 웹</span>
        <span class="rounded bg-emerald-500/30 px-2 py-0.5 font-bold text-emerald-200">운영자 · 스태프 권한별 메뉴 구분 (p.2)</span>
        <span class="rounded bg-white/15 px-2 py-0.5">3분할 재고 (판매·보류·불량)</span>
        <span class="rounded bg-white/15 px-2 py-0.5">[환불]/[교환] 2탭 분리</span>
        <span class="rounded bg-white/15 px-2 py-0.5">결제 시 GPS 공통 체크 · 타임슬롯 자동취소</span>
        <span class="rounded bg-white/15 px-2 py-0.5">세금 포함 정산 엑셀(.xlsx)</span>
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
          <span class="text-[1.12rem] font-extrabold text-gray-900">1. 관제 · 행사 · 상품 · 재고 (5종)</span>
        </Flex>
        <ul class="space-y-1 text-[0.98rem] text-gray-700">
          <li><strong>ADMIN-00</strong> 통합 로그인 (권한별 랜딩)</li>
          <li><strong>ADMIN-01</strong> 전체 통합 · 행사 대시보드 (2p)</li>
          <li><strong>ADMIN-02</strong> 행사 등록(6대설정)·GPS·세율</li>
          <li><strong>ADMIN-03</strong> 아티스트·상품목록·상품등록 (3p)</li>
          <li><strong>ADMIN-04</strong> 3분할 재고 (`Hold↔Sale` · 불량)</li>
        </ul>
      </Flex>

      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-3 transition', boxClass('2', 'border-blue-300 bg-blue-50/40')]"
        @click="toggle('2')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="2" :inline="false" />
          <span class="text-[1.12rem] font-extrabold text-blue-950">2. 주문 · 정산 · 현장 작업 (2종)</span>
        </Flex>
        <ul class="space-y-1.5 text-[0.98rem] text-gray-800">
          <li><strong>ADMIN-05 (3p)</strong> 전체 주문 목록 · 상세 팝업(`[환불]`/`[교환]`) · <strong>미수령 마감 &amp; 정산 엑셀</strong></li>
          <li><strong>ADMIN-06 [현장 메뉴 · 3p]</strong> 06-1 현장결제 · 06-2 <strong>픽업 QR 스캔</strong> · 06-3 <strong>사후 교환·환불(선택 권한)</strong></li>
        </ul>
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
          <span class="text-[1.12rem] font-extrabold text-gray-900">3. 푸시 · 회원 · 권한 · 설정 (5종)</span>
        </Flex>
        <ul class="space-y-1 text-[0.98rem] text-gray-700">
          <li><strong>ADMIN-07 (2p)</strong> 교환 타임슬롯 · 순번 푸시 / 긴급 배너 · 공지 · 4대 FAQ</li>
          <li><strong>ADMIN-08</strong> 회원 · GPS 예외 · 구매 이력</li>
          <li><strong>ADMIN-09</strong> 관리자·스태프 계정 · ACL</li>
          <li><strong>ADMIN-10</strong> 1:1 고객 문의(CS) 게시판</li>
          <li><strong>ADMIN-11</strong> 약관 · 공통 규정 · 감사로그</li>
        </ul>
      </Flex>
    </Grid>
  </Flex>
</template>

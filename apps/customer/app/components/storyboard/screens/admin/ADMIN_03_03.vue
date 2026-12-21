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
  <AdminShell active-menu="ADMIN-03" scope-mode="global">
    <Flex dir="col" gap="1.5" class="flex-1">
      <!-- 1. 3탭 헤더 (③ 상품 등록 활성) -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-3 py-1.5 text-[0.84rem] transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="3">
          <StoryboardPin description="1" :inline="false" />
          <span class="pb-1 font-semibold text-gray-500">① 아티스트 · 카테고리 관리</span>
          <span class="pb-1 font-semibold text-gray-500">② 상품 목록</span>
          <span class="border-b-2 border-gray-900 pb-1 font-extrabold text-gray-900">③ 상품 등록</span>
        </Flex>
        <Flex align="sc" gap="1.5" class="text-[0.76rem] font-bold">
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5 text-gray-700">임시저장</span>
          <span :class="['rounded border px-2.5 py-0.5', darkBoxClass('1')]">상품 등록 완료</span>
        </Flex>
      </Flex>

      <!-- 2. 기본 정보 · 통화별 가격 입력 테이블 (좌측 라벨 | 우측 입력) -->
      <div
        role="button"
        tabindex="0"
        :class="['cursor-pointer overflow-hidden rounded-lg border text-[0.76rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="border-b border-gray-200 bg-gray-100 px-2.5 py-1 font-extrabold text-gray-900">
          <Flex align="sc" gap="1">
            <StoryboardPin description="2" :inline="false" />
            <span>기본 정보 · 통화별 가격</span>
          </Flex>
          <span class="text-[0.72rem] text-gray-500">◉ 판매중 ○ 진열만 ○ 숨김</span>
        </Flex>
        <div class="divide-y divide-gray-200 bg-white">
          <Grid cols="10.5rem 1fr" gap="0">
            <div class="border-r border-gray-200 bg-gray-50 px-2.5 py-1 font-bold text-gray-700">아티스트 / 분류 *</div>
            <Flex align="sc" gap="2" class="px-2.5 py-1">
              <span class="rounded border border-violet-300 bg-violet-50/50 px-2 py-0.5 font-bold">ATEEZ ▾</span>
              <span class="rounded border border-gray-300 bg-white px-2 py-0.5 font-bold">의류 (APPAREL) ▾</span>
              <span class="text-[0.72rem] text-gray-500">구매제한: 계정당 최대 <strong>[ 2 ]</strong>개 (◉ 합산 ○ 옵션별)</span>
            </Flex>
          </Grid>
          <Grid cols="10.5rem 1fr" gap="0">
            <div class="border-r border-gray-200 bg-gray-50 px-2.5 py-1 font-bold text-gray-700">상품명 (KO / EN) *</div>
            <Grid cols="2" gap="1.5" class="px-2.5 py-1">
              <div class="rounded border border-gray-300 px-2 py-0.5">KO: <strong>투어 반팔 티셔츠</strong></div>
              <div class="rounded border border-gray-300 px-2 py-0.5">EN: <strong>Tour Short Sleeve T-Shirt</strong></div>
            </Grid>
          </Grid>
          <Grid cols="10.5rem 1fr" gap="0">
            <div class="border-r border-gray-200 bg-gray-50 px-2.5 py-1 font-bold text-gray-700">통화별 판매가 *</div>
            <Flex align="sc" gap="2" class="px-2.5 py-1 font-mono">
              <span class="rounded border border-gray-300 px-2 py-0.5"><strong>KRW ₩</strong> 55,000</span>
              <span class="rounded border border-gray-300 px-2 py-0.5"><strong>USD $</strong> 45.00</span>
              <span class="rounded border border-gray-300 px-2 py-0.5"><strong>EUR €</strong> 42.00</span>
              <span class="font-sans text-[0.72rem] text-gray-600">◉ 과세 ○ 면세</span>
            </Flex>
          </Grid>
        </div>
      </div>

      <!-- 3. 옵션 추가 인라인 테이블 (옵션명 / 재고 / 보류) -->
      <div
        role="button"
        tabindex="0"
        :class="['cursor-pointer overflow-hidden rounded-lg border text-[0.76rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="border-b border-gray-200 bg-gray-100 px-2.5 py-1 font-extrabold text-gray-900">
          <Flex align="sc" gap="1">
            <StoryboardPin description="3" :inline="false" />
            <span>옵션 · 기본 재고 템플릿 (행사 생성 시 복제 → 행사별 독립 관리)</span>
          </Flex>
          <span class="rounded bg-blue-600 px-2 py-0.5 text-[0.72rem] font-bold text-white">+ 옵션 행 추가</span>
        </Flex>
        <div class="bg-white">
          <Grid cols="2.2fr 1fr 1fr 0.9fr 0.6fr" gap="1.5" class="border-b border-gray-200 bg-gray-50 px-2.5 py-1 text-[0.72rem] font-extrabold text-gray-600">
            <span>옵션명 *</span>
            <span>재고 (판매 가능) *</span>
            <span>보류 (예비)</span>
            <span class="text-right">총 입고</span>
            <span class="text-center">삭제</span>
          </Grid>
          <div class="divide-y divide-gray-100 font-mono text-[0.74rem]">
            <Grid cols="2.2fr 1fr 1fr 0.9fr 0.6fr" gap="1.5" class="items-center px-2.5 py-1">
              <div class="rounded border border-gray-300 bg-white px-2 py-0.5 font-sans font-bold">Black / M</div>
              <div class="rounded border border-gray-300 bg-white px-2 py-0.5">90</div>
              <div class="rounded border border-gray-300 bg-white px-2 py-0.5">10</div>
              <div class="text-right font-bold text-gray-700">100</div>
              <div class="text-center font-sans text-red-600">✕</div>
            </Grid>
            <Grid cols="2.2fr 1fr 1fr 0.9fr 0.6fr" gap="1.5" class="items-center px-2.5 py-1">
              <div class="rounded border border-gray-300 bg-white px-2 py-0.5 font-sans font-bold">Black / L</div>
              <div class="rounded border border-gray-300 bg-white px-2 py-0.5">135</div>
              <div class="rounded border border-gray-300 bg-white px-2 py-0.5">15</div>
              <div class="text-right font-bold text-gray-700">150</div>
              <div class="text-center font-sans text-red-600">✕</div>
            </Grid>
            <Grid cols="2.2fr 1fr 1fr 0.9fr 0.6fr" gap="1.5" class="items-center px-2.5 py-1">
              <div class="rounded border border-gray-300 bg-white px-2 py-0.5 font-sans font-bold">Black / XL</div>
              <div class="rounded border border-gray-300 bg-white px-2 py-0.5">70</div>
              <div class="rounded border border-gray-300 bg-white px-2 py-0.5">10</div>
              <div class="text-right font-bold text-gray-700">80</div>
              <div class="text-center font-sans text-red-600">✕</div>
            </Grid>
          </div>
        </div>
      </div>

      <!-- 4. 이미지 등록 (리스트 1장 · 상세 여러 장) & 공통 정보 테이블 -->
      <div
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer overflow-hidden rounded-lg border text-[0.76rem] transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="bwc" class="border-b border-gray-200 bg-gray-100 px-2.5 py-1 font-extrabold text-gray-900">
          <Flex align="sc" gap="1">
            <StoryboardPin description="4" :inline="false" />
            <span>이미지 등록 (리스트 1장 · 상세 여러 장) &amp; 공통 정보</span>
          </Flex>
          <span class="text-[0.72rem] text-blue-700 underline">공통 템플릿 불러오기</span>
        </Flex>
        <div class="divide-y divide-gray-200 bg-white">
          <Grid cols="10.5rem 1fr" gap="0">
            <div class="border-r border-gray-200 bg-gray-50 px-2.5 py-1.5 font-bold text-gray-700">리스트 이미지 (1장) *</div>
            <Flex align="sc" gap="2" class="px-2.5 py-1">
              <div class="flex h-10 w-10 items-center justify-center rounded border-2 border-blue-600 bg-blue-50 text-[0.68rem] font-extrabold text-blue-800">1:1 대표</div>
              <span class="rounded border border-gray-300 bg-white px-2 py-0.5 font-bold text-gray-700">파일 선택 (1장만 등록)</span>
              <span class="text-[0.72rem] text-gray-500">상품 목록(APP-03) 썸네일 노출</span>
            </Flex>
          </Grid>
          <Grid cols="10.5rem 1fr" gap="0">
            <div class="border-r border-gray-200 bg-gray-50 px-2.5 py-1.5 font-bold text-gray-700">상세 이미지 (여러 장) *</div>
            <Flex align="sc" gap="1.5" class="px-2.5 py-1">
              <span class="rounded bg-gray-100 px-1.5 py-0.5 text-[0.7rem] font-bold text-gray-700">KO·EN 공통</span>
              <span class="rounded border border-gray-300 bg-gray-50 px-2 py-0.5">상세_01.jpg ✕</span>
              <span class="rounded border border-gray-300 bg-gray-50 px-2 py-0.5">상세_02_사이즈.jpg ✕</span>
              <span class="rounded border border-dashed border-gray-400 px-2 py-0.5 font-bold text-gray-600">+ 이미지 추가</span>
            </Flex>
          </Grid>
          <Grid cols="10.5rem 1fr" gap="0">
            <div class="border-r border-gray-200 bg-gray-50 px-2.5 py-1.5 font-bold text-gray-700">공통 정보 (고시·규정)</div>
            <div class="px-2.5 py-1 text-[0.73rem] text-gray-700">
              구성품 · 소재(Cotton 100%) · 사이즈 · 제조국(KOREA) · 제조사 + <strong>[☑ ADMIN-11 공통 수령·교환/환불 규정 자동 노출]</strong>
            </div>
          </Grid>
        </div>
      </div>
    </Flex>
  </AdminShell>
</template>

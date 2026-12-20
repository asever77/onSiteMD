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
    <Flex dir="col" gap="2" class="flex-1">
      <!-- 1. 3탭 헤더 (② 상품 목록 활성) -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-3 py-1.5 text-[0.86rem] transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="3">
          <StoryboardPin description="1" :inline="false" />
          <span class="pb-1 font-semibold text-gray-500">① 아티스트 · 카테고리 관리</span>
          <span class="border-b-2 border-gray-900 pb-1 font-extrabold text-gray-900">② 상품 목록</span>
          <span class="pb-1 font-semibold text-gray-500">③ 상품 등록</span>
        </Flex>
        <span :class="['rounded border px-2.5 py-0.5 text-[0.78rem] font-extrabold', darkBoxClass('1')]">+ 신규 상품 등록 (③ 이동)</span>
      </Flex>

      <!-- 2. 검색 · 다중 필터 바 -->
      <Flex
        align="bwc"
        wrap
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-2.5 py-1.5 text-[0.8rem] font-bold transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="sc" gap="1.5" wrap>
          <StoryboardPin description="2" :inline="false" />
          <span class="rounded bg-violet-50 px-2 py-0.5 text-violet-900">아티스트: ATEEZ ▾</span>
          <span class="rounded bg-blue-50 px-2 py-0.5 text-blue-900">카테고리: 전체 ▾</span>
          <span class="rounded bg-gray-100 px-2 py-0.5 text-gray-700">상태: 판매중 ▾</span>
          <span class="rounded border border-gray-300 bg-white px-2.5 py-0.5 font-normal text-gray-400">상품명 · SKU 검색...</span>
        </Flex>
        <span class="text-[0.76rem] text-gray-500">총 14개 상품</span>
      </Flex>

      <!-- 3. 상품 목록 테이블 (1:1 썸네일 · 통화별 가격 · 옵션 수 · 수정/복제) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2 text-[0.78rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="sc" gap="1.5" class="font-extrabold text-gray-900">
          <StoryboardPin description="3" :inline="false" />
          <span>등록 상품 목록 (통화별 판매가 · 옵션 · 판매 상태)</span>
        </Flex>

        <div class="overflow-hidden rounded border border-gray-200 bg-white">
          <Grid cols="0.4fr 0.7fr 2.2fr 2fr 0.8fr 0.8fr 1.1fr" gap="1" class="border-b border-gray-200 bg-gray-100 px-2 py-1 text-[0.72rem] font-extrabold text-gray-700">
            <span>☑</span>
            <span>이미지</span>
            <span>아티스트 · 상품명 (KO/EN)</span>
            <span>통화별 판매가 (KRW / USD / EUR)</span>
            <span>옵션</span>
            <span>상태</span>
            <span class="text-right">관리</span>
          </Grid>

          <div class="divide-y divide-gray-100">
            <Grid cols="0.4fr 0.7fr 2.2fr 2fr 0.8fr 0.8fr 1.1fr" gap="1" class="items-center px-2 py-1.5">
              <span>☑</span>
              <div class="flex h-9 w-9 items-center justify-center rounded bg-gray-800 text-[0.65rem] font-bold text-white">1:1</div>
              <div class="leading-tight">
                <div class="text-[0.7rem] font-bold text-violet-700">ATEEZ · 의류</div>
                <div class="font-extrabold text-gray-900">투어 반팔 티셔츠 (Tour T-Shirt)</div>
              </div>
              <div class="font-mono text-[0.72rem] font-bold text-gray-800">₩55,000 / $45 / €42</div>
              <span class="font-bold">3종 (M·L·XL)</span>
              <span class="w-fit rounded bg-emerald-100 px-1.5 py-0.5 text-[0.7rem] font-bold text-emerald-800">판매중</span>
              <Flex align="ec" gap="1" class="text-[0.72rem] font-bold">
                <span class="rounded border border-gray-300 px-1.5 py-0.5">수정</span>
                <span class="rounded border border-blue-300 bg-blue-50 px-1.5 py-0.5 text-blue-700">복제</span>
              </Flex>
            </Grid>

            <Grid cols="0.4fr 0.7fr 2.2fr 2fr 0.8fr 0.8fr 1.1fr" gap="1" class="items-center px-2 py-1.5">
              <span>☐</span>
              <div class="flex h-9 w-9 items-center justify-center rounded bg-gray-700 text-[0.65rem] font-bold text-white">1:1</div>
              <div class="leading-tight">
                <div class="text-[0.7rem] font-bold text-violet-700">ATEEZ · 응원봉</div>
                <div class="font-extrabold text-gray-900">공식 응원봉 Ver.2 (Lightstick)</div>
              </div>
              <div class="font-mono text-[0.72rem] font-bold text-gray-800">₩49,000 / $77 / €68</div>
              <span class="font-bold">단품 (1종)</span>
              <span class="w-fit rounded bg-emerald-100 px-1.5 py-0.5 text-[0.7rem] font-bold text-emerald-800">판매중</span>
              <Flex align="ec" gap="1" class="text-[0.72rem] font-bold">
                <span class="rounded border border-gray-300 px-1.5 py-0.5">수정</span>
                <span class="rounded border border-blue-300 bg-blue-50 px-1.5 py-0.5 text-blue-700">복제</span>
              </Flex>
            </Grid>

            <Grid cols="0.4fr 0.7fr 2.2fr 2fr 0.8fr 0.8fr 1.1fr" gap="1" class="items-center bg-gray-50/70 px-2 py-1.5">
              <span>☐</span>
              <div class="flex h-9 w-9 items-center justify-center rounded bg-gray-400 text-[0.65rem] font-bold text-white">1:1</div>
              <div class="leading-tight">
                <div class="text-[0.7rem] font-bold text-violet-700">ATEEZ · 액세서리</div>
                <div class="font-bold text-gray-600">투어 볼캡 (Official Ball Cap)</div>
              </div>
              <div class="font-mono text-[0.72rem] text-gray-600">₩38,000 / $35 / €32</div>
              <span>1종 (Free)</span>
              <span class="w-fit rounded bg-gray-200 px-1.5 py-0.5 text-[0.7rem] font-bold text-gray-700">진열만</span>
              <Flex align="ec" gap="1" class="text-[0.72rem] font-bold">
                <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5">수정</span>
                <span class="rounded border border-blue-300 bg-blue-50 px-1.5 py-0.5 text-blue-700">복제</span>
              </Flex>
            </Grid>
          </div>
        </div>
      </Flex>

      <!-- 4. 일괄 상태 변경 & 행사 자동 연동 안내 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-3 py-1.5 text-[0.78rem] font-bold transition', boxClass('4', 'border-gray-300 bg-gray-50')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="4" :inline="false" />
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5">선택 상품 일괄 상태 변경 (판매중/진열만/숨김)</span>
          <span class="rounded border border-red-300 bg-white px-2 py-0.5 text-red-600">선택 삭제</span>
        </Flex>
        <span class="text-[0.74rem] text-gray-500">※ 행사 생성 시 아티스트 선택하면 본 상품 자동 불러옴</span>
      </Flex>
    </Flex>
  </AdminShell>
</template>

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
      <!-- 1. 3탭 헤더 (① 아티스트·카테고리 관리 활성) -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-3 py-1.5 text-[0.86rem] transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="3">
          <StoryboardPin description="1" :inline="false" />
          <span class="border-b-2 border-gray-900 pb-1 font-extrabold text-gray-900">① 아티스트 · 카테고리 관리</span>
          <span class="pb-1 font-semibold text-gray-500">② 상품 목록</span>
          <span class="pb-1 font-semibold text-gray-500">③ 상품 등록</span>
        </Flex>
        <span class="rounded bg-violet-100 px-2 py-0.5 text-[0.76rem] font-bold text-violet-900">아티스트(1차) &gt; 굿즈 카테고리(2차)</span>
      </Flex>

      <Grid cols="1.25fr 1fr" gap="2.5" class="flex-1">
        <!-- 2. 아티스트 등록 & 목록 (1차 분류) -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-3 text-[0.82rem] transition', boxClass('2')]"
          @click="toggle('2')"
        >
          <Flex align="bwc" class="border-b border-gray-200 pb-1 font-extrabold text-gray-900">
            <Flex align="sc" gap="1.5">
              <StoryboardPin description="2" :inline="false" />
              <span>아티스트 등록 · 관리 (1차 분류)</span>
            </Flex>
            <span :class="['rounded border px-2 py-0.5 text-[0.76rem]', darkBoxClass('2')]">+ 아티스트 등록</span>
          </Flex>

          <!-- 신규 아티스트 즉시 등록 폼 -->
          <div class="space-y-1.5 rounded-lg border border-violet-200 bg-violet-50/40 p-2">
            <Flex align="sc" gap="2">
              <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-dashed border-violet-400 bg-white text-[0.7rem] font-bold text-violet-800">
                1:1 로고
              </div>
              <Grid cols="2" gap="1" class="flex-1">
                <div class="rounded border border-gray-300 bg-white px-2 py-1 text-[0.76rem]">국문명 *: <strong>에이티즈</strong></div>
                <div class="rounded border border-gray-300 bg-white px-2 py-1 text-[0.76rem]">영문명 *: <strong>ATEEZ</strong></div>
              </Grid>
            </Flex>
          </div>

          <!-- 등록된 아티스트 리스트 -->
          <div class="flex-1 space-y-1.5">
            <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2.5 py-1.5">
              <Flex align="sc" gap="2">
                <div class="flex h-8 w-8 items-center justify-center rounded bg-gray-900 text-[0.68rem] font-bold text-white">ATZ</div>
                <div>
                  <div class="font-extrabold text-gray-900">ATEEZ (에이티즈)</div>
                  <div class="text-[0.74rem] text-gray-500">등록 상품 <strong>14종</strong> · 행사 자동 연동 대상</div>
                </div>
              </Flex>
              <Flex align="sc" gap="1.5" class="text-[0.74rem] font-bold">
                <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800">사용중</span>
                <span class="rounded border border-gray-300 px-1.5 py-0.5 text-gray-700">수정</span>
              </Flex>
            </Flex>

            <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2.5 py-1.5">
              <Flex align="sc" gap="2">
                <div class="flex h-8 w-8 items-center justify-center rounded bg-blue-700 text-[0.68rem] font-bold text-white">ART2</div>
                <div>
                  <div class="font-extrabold text-gray-900">ARTIST B (아티스트 B)</div>
                  <div class="text-[0.74rem] text-gray-500">등록 상품 <strong>8종</strong> · 합동 행사 시 탭 자동 노출</div>
                </div>
              </Flex>
              <Flex align="sc" gap="1.5" class="text-[0.74rem] font-bold">
                <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800">사용중</span>
                <span class="rounded border border-gray-300 px-1.5 py-0.5 text-gray-700">수정</span>
              </Flex>
            </Flex>
          </div>
        </Flex>

        <!-- 3. 공용 굿즈 카테고리 관리 (2차 분류) -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-3 text-[0.82rem] transition', boxClass('3')]"
          @click="toggle('3')"
        >
          <Flex align="bwc" class="border-b border-gray-200 pb-1 font-extrabold text-gray-900">
            <Flex align="sc" gap="1.5">
              <StoryboardPin description="3" :inline="false" />
              <span>공용 굿즈 카테고리 (2차 분류)</span>
            </Flex>
            <span class="rounded bg-blue-600 px-2 py-0.5 text-[0.76rem] font-bold text-white">+ 카테고리 추가</span>
          </Flex>

          <div class="space-y-1.5">
            <Flex align="bwc" class="rounded border border-gray-200 bg-gray-50 px-2.5 py-1.5">
              <span class="font-bold">☰ 1. 의류 (APPAREL)</span>
              <span class="text-[0.74rem] text-gray-500">드래그 정렬 · 수정</span>
            </Flex>
            <Flex align="bwc" class="rounded border border-gray-200 bg-gray-50 px-2.5 py-1.5">
              <span class="font-bold">☰ 2. 응원봉 (LIGHTSTICK)</span>
              <span class="text-[0.74rem] text-gray-500">드래그 정렬 · 수정</span>
            </Flex>
            <Flex align="bwc" class="rounded border border-gray-200 bg-gray-50 px-2.5 py-1.5">
              <span class="font-bold">☰ 3. 포토카드 · 인쇄물 (PHOTO)</span>
              <span class="text-[0.74rem] text-gray-500">드래그 정렬 · 수정</span>
            </Flex>
            <Flex align="bwc" class="rounded border border-gray-200 bg-gray-50 px-2.5 py-1.5">
              <span class="font-bold">☰ 4. 액세서리 · 잡화 (ACC)</span>
              <span class="text-[0.74rem] text-gray-500">드래그 정렬 · 수정</span>
            </Flex>
          </div>

          <div class="mt-auto rounded border border-dashed border-gray-300 bg-gray-50 p-2 text-[0.76rem] text-gray-600">
            ※ 1차 아티스트를 먼저 등록해야 `③ 상품 등록`에서 해당 아티스트를 선택할 수 있으며, 행사 생성(`ADMIN-02`) 시 아티스트 선택만으로 관련 상품이 자동 연동됩니다.
          </div>
        </Flex>
      </Grid>
    </Flex>
  </AdminShell>
</template>

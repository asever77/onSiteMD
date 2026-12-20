<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import AdminShell from '../../chrome/AdminShell.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass } = useScreenPin()
</script>

<template>
  <AdminShell active-menu="ADMIN-03" scope-mode="global">
  <Flex dir="col" gap="2.5" class="flex-1">
    <!-- 1. 하위 탭 & 상품 복제 -->
    <Flex
      align="bwc"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border px-3 py-2 text-[0.95rem] font-bold transition', boxClass('1')]"
      @click="toggle('1')"
    >
      <Flex align="sc" gap="1.5">
        <StoryboardPin description="1" :inline="false" />
        <span class="rounded bg-gray-900 px-2.5 py-0.5 text-white">아티스트별 상품 마스터 (사전 등록)</span>
        <span class="rounded bg-gray-100 px-2.5 py-0.5 text-gray-600">선택 행사 연동 상품</span>
        <span class="rounded bg-gray-100 px-2.5 py-0.5 text-gray-600">아티스트 · 공용 굿즈 마스터</span>
      </Flex>
      <span class="rounded bg-blue-600 px-2.5 py-0.5 text-[0.88rem] text-white">상품 복제 (다음 일자 1초 복제)</span>
    </Flex>

    <Grid cols="1.15fr 1fr" gap="2.5" class="flex-1">
      <!-- 2. 카테고리 & 다중 이미지 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-3 text-[0.92rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="2" :inline="false" />
          <span>분류 · 국/영 상품명 · 다중 이미지(최대 8장)</span>
        </Flex>
        <div class="rounded border border-emerald-200 bg-emerald-50/60 px-2 py-1 text-[0.84rem]">
          <strong>아티스트별 사전 마스터:</strong> 행사 생성(`ADMIN-02`) 시 해당 아티스트 선택하면 관련 상품 자동 연동!
        </div>
        <Grid cols="2" gap="1.5">
          <div class="rounded border border-violet-200 bg-violet-50/60 px-2 py-1">참여 아티스트: <strong>ATEEZ ▾</strong></div>
          <div class="rounded border border-blue-200 bg-blue-50/60 px-2 py-1">공용 굿즈 분류: <strong>의류 ▾</strong></div>
        </Grid>
        <div class="rounded border border-gray-200 bg-gray-50 px-2 py-1">KO: 투어 반팔 티셔츠 / EN: Tour Short Sleeve T-Shirt</div>
        <Flex gap="1.5">
          <div class="rounded border-2 border-blue-600 bg-blue-50 px-3 py-2 text-[0.85rem] font-bold text-blue-800">1번(대표)</div>
          <div class="rounded border border-gray-300 bg-gray-100 px-3 py-2 text-[0.85rem]">이미지 2</div>
          <div class="rounded border border-dashed border-gray-400 px-3 py-2 text-[0.85rem] text-gray-500">+ 추가(최대 8)</div>
        </Flex>
        <div class="mt-auto rounded border border-gray-200 bg-gray-50 p-2 text-[0.88rem] text-gray-600">
          [국문 상세] | [영문 상세] — 이미지 업로드 또는 HTML 입력
        </div>
      </Flex>

      <!-- 3. 옵션·초기 판매/보류 재고 + 4. 가격/판매세/한도 -->
      <Flex dir="col" gap="2">
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['flex-1 cursor-pointer rounded-lg border p-3 text-[0.9rem] transition', boxClass('3')]"
          @click="toggle('3')"
        >
          <Flex align="sc" gap="1.5" class="font-bold">
            <StoryboardPin description="3" :inline="false" />
            <span>옵션 &amp; 초기 입고 / 보류 재고 배정</span>
          </Flex>
          <div class="space-y-1 font-mono text-[0.86rem]">
            <Flex align="bwc" class="rounded bg-gray-50 px-2 py-1"><span>Black / M</span><span>입고 100 = <strong>판매 90</strong> + <strong>보류 10</strong></span></Flex>
            <Flex align="bwc" class="rounded bg-gray-50 px-2 py-1"><span>Black / L</span><span>입고 150 = <strong>판매 135</strong> + <strong>보류 15</strong></span></Flex>
            <Flex align="bwc" class="rounded bg-gray-50 px-2 py-1"><span>Black / XL</span><span>입고 80 = <strong>판매 70</strong> + <strong>보류 10</strong></span></Flex>
          </div>
        </Flex>

        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-3 text-[0.9rem] transition', boxClass('4')]"
          @click="toggle('4')"
        >
          <Flex align="sc" gap="1.5" class="font-bold">
            <StoryboardPin description="4" :inline="false" />
            <span>가격 · 행사 판매세 · 한도 · 상태</span>
          </Flex>
          <div>판매가: <strong>USD $45.00</strong> · 세금: <strong>◉ 과세(행사 9.2% 연동)</strong> / ○ 면세</div>
          <div>1인 최대 <strong>2개</strong> · 상태: <strong>판매중</strong> / 진열만 / 숨김 · 규정(ADMIN-11 상속)</div>
        </Flex>
      </Flex>
    </Grid>
  </Flex>
  </AdminShell>
</template>

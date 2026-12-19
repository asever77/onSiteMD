<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" gap="2.5" class="flex-1">
    <!-- 1. 실시간 결제순번 현황 바 -->
    <Flex
      align="bwc"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border px-3 py-2 text-[0.95rem] font-bold transition', boxClass('1', 'border-blue-300 bg-blue-50/60')]"
      @click="toggle('1')"
    >
      <Flex align="sc" gap="1.5">
        <StoryboardPin description="1" :inline="false" />
        <span>최신 결제순번 <strong class="text-blue-700">#486</strong></span>
        <span class="text-gray-400">|</span>
        <span>마지막 발송 <strong>1~300번</strong></span>
        <span class="text-gray-400">|</span>
        <span class="text-red-600">미호출 대기 301~486번 (186명)</span>
      </Flex>
    </Flex>

    <Grid cols="1.2fr 1fr" gap="2.5" class="flex-1">
      <!-- 2. 결제순 구간 푸시 발송 폼 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-3 text-[0.9rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="font-extrabold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span>결제순 구간 커스텀 푸시 등록·발송</span>
          </Flex>
          <span class="rounded bg-blue-100 px-2 py-0.5 text-[0.82rem] text-blue-800">실제 수신 94명</span>
        </Flex>
        <Flex align="sc" gap="1.5">
          <span class="rounded border border-gray-300 bg-gray-50 px-2 py-1 font-mono">301</span>
          <span>~</span>
          <span class="rounded border border-gray-300 bg-gray-50 px-2 py-1 font-mono">400</span>
          <span class="rounded bg-gray-200 px-2 py-1 text-[0.82rem] font-bold">+50명</span>
          <span class="rounded bg-gray-200 px-2 py-1 text-[0.82rem] font-bold">+100명</span>
        </Flex>
        <div class="text-[0.85rem] text-gray-600">[☑ 취소/환불 주문 제외]  [☑ 이미 수령 완료 주문 제외]</div>
        <div class="rounded border border-gray-200 bg-gray-50 p-2 text-[0.86rem]">
          <strong>KO:</strong> [픽업 안내] 301~400번 고객님 B게이트 픽업 데스크로 오세요!<br>
          <strong>EN:</strong> [Pickup Notice] Orders #301-#400: Please visit Gate B Desk!
        </div>
        <Grid cols="2" gap="1.5" class="mt-auto text-center font-bold">
          <div class="rounded border border-gray-300 bg-white py-1">대기열 저장</div>
          <div :class="['rounded border py-1', darkBoxClass('2')]">지금 발송 (이중 확인)</div>
        </Grid>
      </Flex>

      <!-- 3. 발송 대기열/이력 + 4. 긴급배너/공지/FAQ -->
      <Flex dir="col" gap="2">
        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.88rem] transition', boxClass('3')]"
          @click="toggle('3')"
        >
          <Flex align="sc" gap="1" class="font-bold">
            <StoryboardPin description="3" :inline="false" />
            <span>구간 푸시 대기열 &amp; 발송 이력</span>
          </Flex>
          <Flex align="bwc" class="rounded bg-gray-50 px-2 py-1">
            <span><strong>401~500번</strong> (사전 등록)</span>
            <span class="rounded bg-blue-600 px-2 py-0.5 text-[0.8rem] font-bold text-white">지금 발송</span>
          </Flex>
          <div class="text-[0.84rem] text-gray-500">11:20 · 201~300번 (92명) · 운영자 홍길동</div>
        </Flex>

        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 text-[0.88rem] transition', boxClass('4')]"
          @click="toggle('4')"
        >
          <Flex align="bwc" class="font-bold">
            <Flex align="sc" gap="1">
              <StoryboardPin description="4" :inline="false" />
              <span>긴급 배너 · 일반 공지 · 4대 FAQ</span>
            </Flex>
            <span class="rounded-full bg-red-600 px-2 py-0.5 text-[0.8rem] text-white">배너 ON</span>
          </Flex>
          <div class="text-gray-600">[☑ 게시 시 전체 푸시 동시 발송] · 국/영 FAQ 드래그 정렬</div>
        </Flex>
      </Flex>
    </Grid>
  </Flex>
</template>

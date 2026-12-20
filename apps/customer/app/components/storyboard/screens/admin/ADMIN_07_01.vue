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
  <AdminShell active-menu="ADMIN-07">
  <Flex dir="col" gap="2.5" class="flex-1">
    <!-- 1. 교환 시간(타임슬롯) & 인원 분할 설정 -->
    <Flex
      dir="col"
      gap="1.5"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border p-2.5 text-[0.86rem] transition', boxClass('1', 'border-blue-300 bg-blue-50/50')]"
      @click="toggle('1')"
    >
      <Flex align="bwc">
        <Flex align="sc" gap="1.5" class="font-extrabold text-blue-950">
          <StoryboardPin description="1" :inline="false" />
          <span>교환 시간(타임슬롯) &amp; 인원 분할 설정</span>
          <span class="rounded bg-blue-600 px-1.5 py-0.5 text-[0.76rem] font-bold text-white">최신 순번 #242</span>
        </Flex>
        <Flex align="sc" gap="1.5">
          <span class="rounded bg-amber-100 px-2 py-0.5 text-[0.76rem] font-bold text-amber-900">온라인: 미취소 / 현장 미결제: 종료시각 자동취소·재고원복</span>
          <span class="rounded bg-gray-900 px-2 py-0.5 text-[0.78rem] font-bold text-white">+ 타임 추가</span>
        </Flex>
      </Flex>
      <Grid cols="3" gap="1.5" class="text-[0.8rem]">
        <div class="rounded border border-gray-300 bg-gray-100/80 px-2 py-1.5">
          <Flex align="bwc" class="font-bold text-gray-800">
            <span>1타임 · 10:00~11:00</span>
            <span class="rounded bg-gray-700 px-1.5 py-0.5 text-[0.72rem] text-white">종료</span>
          </Flex>
          <div class="mt-0.5 text-gray-600">정원 <strong>100명</strong> (#1~#100)</div>
          <div class="text-[0.74rem] font-semibold text-red-600">현장 미결제 4건 자동취소(11:00)</div>
        </div>
        <div class="rounded border-2 border-blue-600 bg-white px-2 py-1.5">
          <Flex align="bwc" class="font-bold text-blue-900">
            <span>2타임 · 11:00~12:00</span>
            <span class="rounded bg-emerald-600 px-1.5 py-0.5 text-[0.72rem] text-white">진행 중</span>
          </Flex>
          <div class="mt-0.5 text-gray-700">정원 <strong>100명</strong> (#101~#200)</div>
          <div class="text-[0.74rem] font-semibold text-orange-600">현장 미결제 대기 12건 (12:00 자동취소)</div>
        </div>
        <div class="rounded border border-gray-200 bg-white px-2 py-1.5">
          <Flex align="bwc" class="font-bold text-gray-800">
            <span>3타임 · 12:00~13:00</span>
            <span class="rounded bg-blue-100 px-1.5 py-0.5 text-[0.72rem] text-blue-800">예정 · 수정</span>
          </Flex>
          <div class="mt-0.5 text-gray-700">정원 <strong>150명</strong> (#201~#350)</div>
          <div class="text-[0.74rem] text-gray-500">현재 배정 42명 (#201~#242)</div>
        </div>
      </Grid>
    </Flex>

    <Grid cols="1.2fr 1fr" gap="2.5" class="flex-1">
      <!-- 2. 타임슬롯 · 구매순번 구간 푸시 발송 폼 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-3 text-[0.88rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="font-extrabold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span>타임슬롯 · 구매순번 구간 푸시 발송</span>
          </Flex>
          <span class="rounded bg-blue-100 px-2 py-0.5 text-[0.8rem] text-blue-800">실제 수신 94명</span>
        </Flex>
        <Flex align="sc" gap="1.5" wrap>
          <span class="rounded bg-blue-600 px-2 py-0.5 text-[0.8rem] font-bold text-white">2타임 (11:00~12:00)</span>
          <span class="rounded border border-gray-300 bg-gray-50 px-2 py-0.5 font-mono">101</span>
          <span>~</span>
          <span class="rounded border border-gray-300 bg-gray-50 px-2 py-0.5 font-mono">200</span>
          <span class="rounded bg-gray-200 px-2 py-0.5 text-[0.8rem] font-bold">직접 입력</span>
        </Flex>
        <div class="text-[0.82rem] text-gray-600">[☑ 취소·자동취소 제외]  [☑ 수령 완료 제외]  [☑ 현장 미결제 마감 경고 포함]</div>
        <div class="rounded border border-gray-200 bg-gray-50 p-2 text-[0.83rem]">
          <strong>KO:</strong> [2타임 교환] #101~#200 고객님 11:00~12:00 픽업 데스크 방문! (현장결제 12:00 미결제 시 자동취소)<br>
          <strong>EN:</strong> [Slot 2] #101-#200 please visit Desk 11:00-12:00! (On-site unpaid auto-cancels at 12:00)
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
          :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.86rem] transition', boxClass('3')]"
          @click="toggle('3')"
        >
          <Flex align="sc" gap="1" class="font-bold">
            <StoryboardPin description="3" :inline="false" />
            <span>타임별 호출 대기열 &amp; 발송 이력</span>
          </Flex>
          <Flex align="bwc" class="rounded bg-gray-50 px-2 py-1">
            <span><strong>3타임 (#201~#350)</strong> · 12:00~13:00</span>
            <span class="rounded bg-blue-600 px-2 py-0.5 text-[0.78rem] font-bold text-white">지금 발송</span>
          </Flex>
          <div class="text-[0.82rem] text-gray-500">10:00 · 1타임 (#1~#100 · 96명) · 운영자 홍길동</div>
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
  </AdminShell>
</template>

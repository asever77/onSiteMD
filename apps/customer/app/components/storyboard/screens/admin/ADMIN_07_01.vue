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
    <Flex dir="col" gap="2" class="flex-1">
      <!-- 1. 상단: 전체 인원 참고 요약 & 등록된 교환 타임슬롯 현황 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.82rem] transition', boxClass('1', 'border-blue-300 bg-blue-50/40')]"
        @click="toggle('1')"
      >
        <Flex align="bwc" wrap gap="1.5">
          <Flex align="sc" gap="1.5" class="font-extrabold text-blue-950">
            <StoryboardPin description="1" :inline="false" />
            <span>교환 타임슬롯 현황 &amp; 전체 인원 참고</span>
            <span class="rounded bg-gray-900 px-2 py-0.5 text-[0.74rem] font-bold text-white">전체 주문 486명</span>
            <span class="rounded bg-blue-600 px-2 py-0.5 text-[0.74rem] font-bold text-white">배정 누적 350명 (#1~#350)</span>
            <span class="rounded bg-orange-100 px-2 py-0.5 text-[0.74rem] font-extrabold text-orange-800">미배정 잔여 136명</span>
          </Flex>
          <span class="rounded bg-gray-900 px-2.5 py-0.5 text-[0.76rem] font-extrabold text-white">+ 타임 추가 / 수정</span>
        </Flex>

        <Grid cols="3" gap="1.5" class="text-[0.76rem]">
          <div class="rounded border border-gray-300 bg-gray-100/80 px-2 py-1">
            <Flex align="bwc" class="font-bold text-gray-800">
              <span>1타임 · 10:00~11:00</span>
              <span class="rounded bg-gray-700 px-1.5 py-0.5 text-[0.68rem] text-white">종료</span>
            </Flex>
            <div class="mt-0.5 text-gray-600">정원 <strong>100명</strong> → <span class="font-mono font-bold text-gray-900">1~100명</span> · 미결제 4건 취소</div>
          </div>
          <div class="rounded border-2 border-blue-600 bg-white px-2 py-1">
            <Flex align="bwc" class="font-bold text-blue-900">
              <span>2타임 · 11:00~12:00</span>
              <span class="rounded bg-emerald-600 px-1.5 py-0.5 text-[0.68rem] text-white">진행 중</span>
            </Flex>
            <div class="mt-0.5 text-gray-700">정원 <strong>100명</strong> → <span class="font-mono font-bold text-blue-700">101~200명</span> · 미결제 대기 12건</div>
          </div>
          <div class="rounded border border-gray-200 bg-white px-2 py-1">
            <Flex align="bwc" class="font-bold text-gray-800">
              <span>3타임 · 12:00~13:00</span>
              <span class="rounded bg-blue-100 px-1.5 py-0.5 text-[0.68rem] text-blue-800">예정</span>
            </Flex>
            <div class="mt-0.5 text-gray-700">정원 <strong>150명</strong> → <span class="font-mono font-bold text-blue-700">201~350명</span> · 현재 42명 배정</div>
          </div>
        </Grid>
      </Flex>

      <!-- 하단 2단: 좌측(2. 타임 추가·인원 누적 분할 팝업) / 우측(3. 순번 구간 푸시 + 4. 대기열/이력) -->
      <Grid cols="1.3fr 1fr" gap="2" class="flex-1">
        <!-- 2. [팝업] 타임 추가 · 인원수 입력 시 범위 자동 누적 계산 -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border-2 p-2.5 text-[0.78rem] transition', boxClass('2', 'border-blue-500 bg-white shadow-xs')]"
          @click="toggle('2')"
        >
          <Flex align="bwc" class="border-b border-gray-200 pb-1 font-extrabold text-blue-950">
            <Flex align="sc" gap="1.5">
              <StoryboardPin description="2" :inline="false" />
              <span class="text-[0.86rem]">[팝업] 타임 추가 · 인원수 누적 분할 설정</span>
            </Flex>
            <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.7rem] font-extrabold text-emerald-800">범위 자동 계산 · 누락 방지</span>
          </Flex>

          <!-- 전체 인원 참고 바 -->
          <div class="rounded border border-blue-200 bg-blue-50/60 px-2.5 py-1.5 text-[0.74rem]">
            <Flex align="bwc" class="font-bold text-blue-950">
              <span>전체 주문 인원 참고: <strong>486명</strong> (온라인 330 · 현장 156)</span>
              <span class="font-mono text-emerald-800">설정 합계 500명 (+14명 여유) ✓</span>
            </Flex>
            <div class="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-blue-200">
              <div class="h-1.5 w-full rounded-full bg-emerald-600" />
            </div>
          </div>

          <!-- 인원수만 입력 → 시작~종료 범위 자동 누적 테이블 -->
          <div class="overflow-hidden rounded border border-gray-200 bg-white text-[0.74rem]">
            <Grid cols="0.65fr 1.35fr 0.95fr 1.55fr 0.45fr" gap="1" class="border-b border-gray-200 bg-gray-100 px-2 py-1 text-[0.7rem] font-extrabold text-gray-700">
              <span>타임</span>
              <span>교환 시간 (현지시간)</span>
              <span class="text-blue-700">인원수 입력 *</span>
              <span>자동 계산 범위 (누적)</span>
              <span class="text-center">삭제</span>
            </Grid>
            <div class="divide-y divide-gray-100">
              <Grid cols="0.65fr 1.35fr 0.95fr 1.55fr 0.45fr" gap="1" class="items-center bg-gray-50 px-2 py-1 text-gray-500">
                <span class="font-bold">1타임</span>
                <span class="font-mono">10:00 ~ 11:00</span>
                <span class="rounded border border-gray-200 bg-gray-100 px-1.5 py-0.5 font-mono">100 명</span>
                <span class="font-mono font-bold">1 ~ 100명 (누적 100)</span>
                <span class="text-center text-[0.68rem]">잠금</span>
              </Grid>
              <Grid cols="0.65fr 1.35fr 0.95fr 1.55fr 0.45fr" gap="1" class="items-center bg-gray-50/50 px-2 py-1 text-gray-700">
                <span class="font-bold">2타임</span>
                <span class="font-mono">11:00 ~ 12:00</span>
                <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5 font-mono font-bold">100 명</span>
                <span class="font-mono font-bold text-gray-800">101 ~ 200명 (누적 200)</span>
                <span class="text-center text-[0.68rem] text-gray-400">진행</span>
              </Grid>
              <Grid cols="0.65fr 1.35fr 0.95fr 1.55fr 0.45fr" gap="1" class="items-center px-2 py-1">
                <span class="font-bold text-gray-900">3타임</span>
                <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5 font-mono">12:00 ~ 13:00</span>
                <span class="rounded border border-blue-400 bg-white px-1.5 py-0.5 font-mono font-bold text-blue-900">150 명</span>
                <span class="font-mono font-extrabold text-blue-700">201 ~ 350명 (누적 350)</span>
                <span class="text-center font-bold text-red-500">✕</span>
              </Grid>
              <Grid cols="0.65fr 1.35fr 0.95fr 1.55fr 0.45fr" gap="1" class="items-center bg-emerald-50/70 px-2 py-1">
                <span class="font-extrabold text-emerald-800">+ 4타임</span>
                <span class="rounded border border-emerald-400 bg-white px-1.5 py-0.5 font-mono font-bold">13:00 ~ 14:00</span>
                <span class="rounded border-2 border-emerald-600 bg-white px-1.5 py-0.5 font-mono font-black text-emerald-900">150 명</span>
                <span class="font-mono font-extrabold text-emerald-800">351 ~ 500명 (누적 500)</span>
                <span class="text-center font-bold text-red-500">✕</span>
              </Grid>
            </div>
          </div>

          <div class="rounded bg-amber-50 px-2 py-1 text-[0.71rem] font-semibold text-amber-950">
            ※ <strong>인원수만 입력</strong>하면 직전 타임 종료+1부터 자동 누적 계산 (중간 수정/삭제 시 하위 타임 자동 재계산) · 현장 미결제는 각 종료 시각 자동취소
          </div>

          <Flex align="bwc" class="mt-auto text-[0.76rem] font-bold">
            <span class="rounded border border-blue-400 bg-blue-50 px-2.5 py-1 text-blue-800">+ 타임 행 추가</span>
            <Flex align="sc" gap="1.5">
              <span class="rounded border border-gray-300 bg-white px-2.5 py-1 text-gray-700">취소</span>
              <span :class="['rounded border px-3 py-1 font-extrabold', darkBoxClass('2')]">타임슬롯 저장 · 반영</span>
            </Flex>
          </Flex>
        </Flex>

        <!-- 우측: 3. 타임슬롯 구간 푸시 발송 + 4. 대기열 & 발송 이력 -->
        <Flex dir="col" gap="2">
          <!-- 3. 타임슬롯 · 구매순번 구간 푸시 발송 폼 -->
          <Flex
            dir="col"
            gap="1.5"
            role="button"
            tabindex="0"
            :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.8rem] transition', boxClass('3')]"
            @click="toggle('3')"
          >
            <Flex align="bwc" class="font-extrabold">
              <Flex align="sc" gap="1">
                <StoryboardPin description="3" :inline="false" />
                <span>타임별 구간 푸시 발송</span>
              </Flex>
              <span class="rounded bg-blue-100 px-2 py-0.5 text-[0.74rem] text-blue-800">실제 수신 94명</span>
            </Flex>
            <Flex align="sc" gap="1" wrap class="text-[0.75rem]">
              <span class="rounded bg-blue-600 px-2 py-0.5 font-bold text-white">2타임 (11:00~12:00)</span>
              <span class="rounded border border-gray-300 bg-gray-50 px-2 py-0.5 font-mono font-bold">자동 101 ~ 200명</span>
              <span class="rounded bg-gray-200 px-1.5 py-0.5 text-[0.72rem] font-bold">직접 범위</span>
            </Flex>
            <div class="text-[0.73rem] text-gray-600">[☑ 취소·자동취소 제외] [☑ 수령 완료 제외] [☑ 현장 마감 경고]</div>
            <div class="rounded border border-gray-200 bg-gray-50 p-2 text-[0.74rem]">
              <strong>KO:</strong> [2타임] #101~#200 11:00~12:00 픽업 방문 (현장 12:00 자동취소)<br>
              <strong>EN:</strong> [Slot 2] #101-#200 visit 11:00-12:00 (On-site unpaid auto-cancels)
            </div>
            <Grid cols="2" gap="1.5" class="mt-auto text-center text-[0.78rem] font-bold">
              <div class="rounded border border-gray-300 bg-white py-1">대기열 저장</div>
              <div :class="['rounded border py-1', darkBoxClass('3')]">지금 발송 (이중 확인)</div>
            </Grid>
          </Flex>

          <!-- 4. 발송 대기열 & 발송 이력 -->
          <Flex
            dir="col"
            gap="1"
            role="button"
            tabindex="0"
            :class="['cursor-pointer rounded-lg border p-2.5 text-[0.78rem] transition', boxClass('4')]"
            @click="toggle('4')"
          >
            <Flex align="bwc" class="font-bold">
              <Flex align="sc" gap="1">
                <StoryboardPin description="4" :inline="false" />
                <span>타임별 호출 대기열 &amp; 발송 이력</span>
              </Flex>
              <span class="text-[0.7rem] text-blue-700">공지·FAQ → p.18</span>
            </Flex>
            <Flex align="bwc" class="rounded bg-gray-50 px-2 py-1 text-[0.75rem]">
              <span><strong>3타임 (201~350명)</strong> · 12:00~13:00</span>
              <span class="rounded bg-blue-600 px-2 py-0.5 text-[0.72rem] font-bold text-white">지금 발송</span>
            </Flex>
            <div class="text-[0.73rem] text-gray-500">10:00 · 1타임 (1~100명 · 96명 수신) · 운영자 홍길동</div>
          </Flex>
        </Flex>
      </Grid>
    </Flex>
  </AdminShell>
</template>

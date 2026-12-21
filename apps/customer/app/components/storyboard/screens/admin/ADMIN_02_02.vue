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
  <AdminShell active-menu="ADMIN-02" scope-mode="global">
    <Flex dir="col" gap="2" class="flex-1">
      <!-- 1. 상단 팝업 헤더 & 전일(Day 1) 잔여 재고 이월 바 -->
      <Flex
        align="bwc"
        wrap
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border-2 px-3 py-2 text-[0.8rem] transition', boxClass('1', 'border-violet-400 bg-violet-50/40')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="1" :inline="false" />
          <span class="text-[0.92rem] font-extrabold text-violet-950">
            [팝업] ATEEZ GLENDALE Day 2 (2025-08-12) — 행사별 상품·초기재고 &amp; 투입 인력 설정
          </span>
        </Flex>
        <Flex align="sc" gap="1.5" class="text-[0.74rem] font-bold">
          <span class="rounded border border-emerald-500 bg-emerald-50 px-2 py-0.5 text-emerald-900">
            📦 전일(Day 1) 잔여 재고 이월 불러오기
          </span>
          <span class="rounded border border-gray-300 bg-white px-2 py-0.5 text-gray-700">✕ 닫기</span>
        </Flex>
      </Flex>

      <!-- 중앙 2단: 좌측(2. 행사별 상품·초기재고/이월 테이블) + 우측(3. 투입 운영진·현지 스태프 배정) -->
      <Grid cols="1.45fr 1fr" gap="2.5" class="flex-1">
        <!-- 2. 행사별 상품 노출·정렬 & 초기 판매/보류 재고 설정 -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 text-[0.76rem] transition', boxClass('2')]"
          @click="toggle('2')"
        >
          <Flex align="bwc" class="font-extrabold text-gray-900">
            <Flex align="sc" gap="1">
              <StoryboardPin description="2" :inline="false" />
              <span>행사별 판매 상품 · 노출순서 · 초기 판매/보류 재고</span>
            </Flex>
            <span class="rounded bg-violet-100 px-1.5 py-0.5 text-[0.7rem] text-violet-900">마스터 14종 연동 · USD $ 적용</span>
          </Flex>

          <div class="rounded border border-emerald-200 bg-emerald-50/60 px-2 py-1 text-[0.72rem] text-emerald-950">
            <strong>전일 이월 적용됨:</strong> Day 1 잔여(판매+보류) 자동 세팅 + 2차 추가 입고분 수동 가산 가능 (불량 재고는 이월 제외)
          </div>

          <div class="overflow-hidden rounded border border-gray-200 bg-white text-[0.73rem]">
            <Grid cols="0.45fr 2fr 0.95fr 0.75fr 0.75fr 0.75fr" gap="1" class="border-b border-gray-200 bg-gray-100 px-2 py-1 font-extrabold text-gray-700">
              <span>순서</span>
              <span>상품 · 옵션 (KO / EN)</span>
              <span class="text-center">행사 상태</span>
              <span class="text-right">전일잔여</span>
              <span class="text-right text-blue-700">판매(Sale)</span>
              <span class="text-right text-amber-700">보류(Hold)</span>
            </Grid>
            <div class="divide-y divide-gray-100">
              <Grid cols="0.45fr 2fr 0.95fr 0.75fr 0.75fr 0.75fr" gap="1" class="items-center px-2 py-1.5">
                <span class="text-gray-400">☰ 1</span>
                <div class="min-w-0">
                  <div class="truncate font-bold text-gray-900">Official Lightstick Ver.2</div>
                  <div class="text-[0.68rem] text-gray-500">단품 · $77.00</div>
                </div>
                <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-center text-[0.68rem] font-bold text-emerald-800">판매중 ▾</span>
                <span class="text-right font-mono text-gray-500">57</span>
                <span class="rounded border border-blue-400 bg-blue-50/40 px-1 py-0.5 text-right font-mono font-bold text-blue-900">140</span>
                <span class="rounded border border-amber-400 bg-amber-50/40 px-1 py-0.5 text-right font-mono font-bold text-amber-900">17</span>
              </Grid>

              <Grid cols="0.45fr 2fr 0.95fr 0.75fr 0.75fr 0.75fr" gap="1" class="items-center px-2 py-1.5">
                <span class="text-gray-400">☰ 2</span>
                <div class="min-w-0">
                  <div class="truncate font-bold text-gray-900">Tour T-Shirt (Black / M·L·XL)</div>
                  <div class="text-[0.68rem] text-gray-500">옵션 3종 · $45.00</div>
                </div>
                <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-center text-[0.68rem] font-bold text-emerald-800">판매중 ▾</span>
                <span class="text-right font-mono text-gray-500">35</span>
                <span class="rounded border border-blue-400 bg-blue-50/40 px-1 py-0.5 text-right font-mono font-bold text-blue-900">120</span>
                <span class="rounded border border-amber-400 bg-amber-50/40 px-1 py-0.5 text-right font-mono font-bold text-amber-900">15</span>
              </Grid>

              <Grid cols="0.45fr 2fr 0.95fr 0.75fr 0.75fr 0.75fr" gap="1" class="items-center bg-amber-50/40 px-2 py-1.5">
                <span class="text-gray-400">☰ 3</span>
                <div class="min-w-0">
                  <div class="truncate font-bold text-gray-800">Official Ball Cap (Free)</div>
                  <div class="text-[0.68rem] text-gray-500">단품 · $35.00</div>
                </div>
                <span class="rounded bg-amber-100 px-1.5 py-0.5 text-center text-[0.68rem] font-bold text-amber-900">진열만 ▾</span>
                <span class="text-right font-mono text-gray-500">0</span>
                <span class="rounded border border-gray-200 bg-gray-50 px-1 py-0.5 text-right font-mono text-gray-400">0</span>
                <span class="rounded border border-gray-200 bg-gray-50 px-1 py-0.5 text-right font-mono text-gray-400">0</span>
              </Grid>

              <Grid cols="0.45fr 2fr 0.95fr 0.75fr 0.75fr 0.75fr" gap="1" class="items-center bg-gray-50 px-2 py-1.5 opacity-65">
                <span class="text-gray-400">—</span>
                <div class="min-w-0">
                  <div class="truncate font-bold text-gray-600 line-through">Seoul Exclusive Hoodie</div>
                  <div class="text-[0.68rem] text-gray-400">서울 전용 · 해외 행사 제외</div>
                </div>
                <span class="rounded bg-gray-200 px-1.5 py-0.5 text-center text-[0.68rem] font-bold text-gray-700">행사 제외 ▾</span>
                <span class="text-right font-mono text-gray-400">—</span>
                <span class="text-right font-mono text-gray-400">—</span>
                <span class="text-right font-mono text-gray-400">—</span>
              </Grid>
            </div>
          </div>

          <div class="mt-auto rounded bg-gray-50 px-2.5 py-1.5 text-[0.72rem] text-gray-700">
            • <strong>독립 관리 원칙</strong>: 상품 마스터(`ADMIN-03`) 원본을 수정하지 않고 이 행사 전용 판매 상태·노출 순서·초기 재고만 덮어쓰기 저장.
          </div>
        </Flex>

        <!-- 3. 투입 인력 설정 (본사 운영진 + 현지 스태프 슬롯·언어 매핑) -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 text-[0.76rem] transition', boxClass('3', 'border-emerald-300 bg-emerald-50/30')]"
          @click="toggle('3')"
        >
          <Flex align="bwc" class="font-extrabold text-emerald-950">
            <Flex align="sc" gap="1">
              <StoryboardPin description="3" :inline="false" />
              <span>투입 인력 배정 (정직원 · 현지 스태프)</span>
            </Flex>
            <span class="rounded bg-emerald-700 px-1.5 py-0.5 text-[0.68rem] text-white">ADMIN-09 연동</span>
          </Flex>

          <div class="space-y-1">
            <div class="text-[0.72rem] font-extrabold text-gray-700">① 본사 운영진 (사내 정직원)</div>
            <Flex align="bwc" class="rounded border border-blue-200 bg-white px-2 py-1">
              <span><strong>[☑] 홍길동</strong> · 운영 총괄 (KO)</span>
              <span class="rounded bg-blue-100 px-1.5 py-0.5 text-[0.68rem] font-bold text-blue-800">운영 관리자</span>
            </Flex>
            <Flex align="bwc" class="rounded border border-blue-200 bg-white px-2 py-1">
              <span><strong>[☑] 박지민</strong> · CS/정산 (KO/EN)</span>
              <span class="rounded bg-indigo-100 px-1.5 py-0.5 text-[0.68rem] font-bold text-indigo-800">CS·정산</span>
            </Flex>
          </div>

          <div class="space-y-1">
            <Flex align="bwc">
              <span class="text-[0.72rem] font-extrabold text-gray-700">② 현지 고정 슬롯 스태프 (기본 UI: EN)</span>
              <span class="rounded bg-sky-100 px-1.5 py-0.5 text-[0.66rem] font-bold text-sky-900">🌐 EN 자동</span>
            </Flex>
            <Flex align="bwc" class="rounded border border-emerald-200 bg-white px-2 py-1">
              <span><strong>[☑] staff01</strong> · John D.</span>
              <span class="rounded bg-orange-100 px-1.5 py-0.5 text-[0.68rem] font-bold text-orange-900">06-1 결제</span>
            </Flex>
            <Flex align="bwc" class="rounded border border-emerald-200 bg-white px-2 py-1">
              <span><strong>[☑] staff02~06</strong> · 현지 5명</span>
              <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.68rem] font-bold text-emerald-900">06-2 QR 픽업</span>
            </Flex>
            <Flex align="bwc" class="rounded border border-amber-300 bg-amber-50/60 px-2 py-1">
              <span><strong>[☑] staff07</strong> · Sarah K. (선임)</span>
              <span class="rounded bg-amber-500 px-1.5 py-0.5 text-[0.68rem] font-bold text-white">06-2 + 06-3 교환·환불</span>
            </Flex>
          </div>

          <div class="mt-auto rounded border border-emerald-200 bg-white p-2 text-[0.71rem] text-gray-700">
            ※ 배정된 스태프는 로그인 즉시 <strong>Glendale Day 2</strong>로 고정되며, 행사 기본 언어(`EN`)로 `ADMIN-06` UI가 자동 표시됩니다.
          </div>
        </Flex>
      </Grid>

      <!-- 4. 하단 저장 및 실시간 연동 확인 바 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-3 py-1.5 text-[0.78rem] font-bold transition', boxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="4" :inline="false" />
          <span class="text-gray-700">
            저장 즉시 <strong>`ADMIN-04` 초기 3분할 재고</strong> · <strong>`ADMIN-09` 스태프 배정</strong> · <strong>프론트 상품 리스트</strong>에 반영됩니다.
          </span>
        </Flex>
        <Flex align="sc" gap="1.5">
          <span class="rounded border border-gray-300 bg-white px-2.5 py-1 text-gray-700">취소</span>
          <span :class="['rounded border px-3 py-1 font-extrabold', darkBoxClass('4')]">설정 저장 · 행사 반영</span>
        </Flex>
      </Flex>
    </Flex>
  </AdminShell>
</template>

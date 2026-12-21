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
  <AdminShell active-menu="ADMIN-05">
    <Flex dir="col" gap="2" class="flex-1">
      <!-- 1. 주문 상세 팝업 헤더 (ADMIN_05_01 카드/행 클릭 시 오픈) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border-2 p-2.5 text-[0.82rem] transition', boxClass('1', 'border-gray-800 bg-white')]"
        @click="toggle('1')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="1" :inline="false" />
            <span class="font-mono text-[1.1rem] font-black text-gray-900">주문 상세 · A-019</span>
            <span class="rounded bg-gray-800 px-2 py-0.5 text-[0.74rem] font-bold text-white">수령완료 (#08 · 1타임)</span>
            <span class="rounded bg-sky-100 px-2 py-0.5 text-[0.74rem] font-bold text-sky-900">🎁 사은품 지급 완료</span>
          </Flex>
          <span class="rounded border border-gray-300 bg-gray-50 px-2 py-0.5 text-[0.76rem] font-bold text-gray-700">✕ 닫기 / ← 목록</span>
        </Flex>
        <Flex align="bwc" class="rounded bg-gray-50 px-2.5 py-1 text-[0.78rem] text-gray-700">
          <span><strong>구매자:</strong> 박지민 (fan@example.com · 010-****-5678)</span>
          <span><strong>결제:</strong> 온라인 Visa ****1234 · 세전 $90.00 + 판매세(9.2%) $8.28 = <strong>$98.28</strong></span>
        </Flex>
      </Flex>

      <!-- 2. [환불] 탭 vs 3. [교환] 탭 (1개=1행 펼침 공통 UI) -->
      <Grid cols="2" gap="2.5" class="flex-1">
        <!-- 2. [환불] 탭 -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-3 text-[0.86rem] transition', boxClass('2')]"
          @click="toggle('2')"
        >
          <Flex align="bwc" class="border-b border-gray-200 pb-1 font-extrabold">
            <Flex align="sc" gap="1">
              <StoryboardPin description="2" :inline="false" />
              <span>[환불] 탭 — 1개=1행 · 정상/불량 스위치</span>
            </Flex>
            <span class="text-[0.8rem] text-blue-700">[☑ 전체 선택]</span>
          </Flex>
          <div class="space-y-1.5">
            <Flex align="bwc" class="rounded border border-gray-200 bg-gray-50 px-2.5 py-1.5">
              <span class="font-bold">[☑] Tour T-Shirt (Black / L) #1</span>
              <span class="rounded-full bg-emerald-600 px-2 py-0.5 text-[0.76rem] font-bold text-white">회수품: 정상 (판매+1)</span>
            </Flex>
            <Flex align="bwc" class="rounded border border-red-200 bg-red-50 px-2.5 py-1.5">
              <span class="font-bold">[☑] Tour T-Shirt (Black / L) #2</span>
              <span class="rounded-full bg-red-600 px-2 py-0.5 text-[0.76rem] font-bold text-white">회수품: 불량 (불량+1)</span>
            </Flex>
          </div>
          <div class="rounded bg-gray-50 p-2 text-[0.76rem] text-gray-600">
            • 온라인 PG: 1회 부분/전체 원승인 취소 자동 연동 (불량·대체재고 0개 시 1건 부분환불 포함)<br>
            • 현장결제: 오프라인 POS <strong>카드 / 현금</strong> 수동 취소 확인 체크 후 환불 기록
          </div>
          <div class="rounded border border-sky-300 bg-sky-50 px-2.5 py-1 text-[0.75rem] font-bold text-sky-950">
            [☑] 사은품 회수 확인 (환불 후 <strong>세전 금액 $50 미만</strong> 하락 시 필수)
          </div>
          <div class="mt-auto rounded-lg bg-gray-900 py-1.5 text-center text-[0.84rem] font-bold text-white">
            환불 확정 (중복제출 방지 잠금 · 판매+1 / 불량+1)
          </div>
        </Flex>

        <!-- 3. [교환] 탭 -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-3 text-[0.86rem] transition', boxClass('3', 'border-blue-300 bg-blue-50/30')]"
          @click="toggle('3')"
        >
          <Flex align="bwc" class="border-b border-blue-200 pb-1 font-extrabold text-blue-950">
            <Flex align="sc" gap="1">
              <StoryboardPin description="3" :inline="false" />
              <span>[교환] 탭 — 4케이스 통합 (출고: 판매→보류)</span>
            </Flex>
            <span class="text-[0.76rem] text-blue-700">동일 단가 옵션</span>
          </Flex>
          <div class="space-y-1.5">
            <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2.5 py-1.5">
              <span class="font-bold">[☑] L</span>
              <span class="rounded-full bg-emerald-600 px-1.5 py-0.5 text-[0.74rem] font-bold text-white">정상</span>
              <span class="rounded border border-gray-300 px-1.5 py-0.5 font-mono text-[0.76rem]">XL (가능 5 · 보류) ▾</span>
            </Flex>
            <Flex align="bwc" class="rounded border border-red-200 bg-white px-2.5 py-1.5">
              <span class="font-bold">[☑] L</span>
              <span class="rounded-full bg-red-600 px-1.5 py-0.5 text-[0.74rem] font-bold text-white">불량</span>
              <span class="rounded border border-gray-300 px-1.5 py-0.5 font-mono text-[0.76rem]">L (동일 불량교환) ▾</span>
            </Flex>
          </div>
          <div class="rounded border border-blue-200 bg-white px-2.5 py-1.5 text-[0.74rem] text-gray-600">
            ※ <strong>동일 단가 옵션 교환 전용</strong> — 타 상품 또는 차액 발생 옵션 변경은 <strong>[환불] 탭 부분환불 후 재결제</strong>로 안내
          </div>
          <Flex
            align="cc"
            gap="1"
            role="button"
            tabindex="0"
            :class="['mt-auto cursor-pointer rounded-lg border py-1.5 text-[0.8rem] font-bold transition', boxClass('3-1', 'bg-gray-100 text-gray-600')]"
            @click.stop="toggle('3-1')"
          >
            <StoryboardPin description="3-1" :inline="false" />
            <span>정상 + 동일 옵션 선택 시 [교환 확정] 자동 비활성화</span>
          </Flex>
        </Flex>
      </Grid>
    </Flex>
  </AdminShell>
</template>

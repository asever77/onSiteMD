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
  <AdminShell active-menu="ADMIN-01">
  <Flex dir="col" gap="2.5" class="flex-1">
    <!-- 1. 글로벌 컨텍스트 바 -->
    <Flex
      align="bwc"
      wrap
      gap="2"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border px-3 py-2 text-[0.92rem] transition', boxClass('1')]"
      @click="toggle('1')"
    >
      <Flex align="sc" gap="1.5" wrap>
        <StoryboardPin description="1" :inline="false" />
        <span class="rounded border border-gray-300 bg-gray-50 px-2 py-0.5 font-extrabold">2025 ATEEZ GLENDALE · 08.11 ▾</span>
        <span class="rounded bg-gray-900 px-1.5 py-0.5 text-[0.85rem] font-bold text-white">USD $ 🔒 · Tax 9.2%</span>
        <span class="rounded bg-blue-50 px-1.5 py-0.5 text-[0.85rem] font-bold text-blue-700">🕒 현지 08.11 11:42 (America/Phoenix)</span>
        <span class="rounded bg-emerald-50 px-1.5 py-0.5 text-[0.85rem] font-bold text-emerald-700">결제 GPS ON (공통) · 예외 2명</span>
      </Flex>
      <span class="text-[0.85rem] text-gray-500">30초 자동갱신 ↻</span>
    </Flex>

    <!-- 2. 핵심 KPI 카드 4종 -->
    <Grid
      cols="4"
      gap="2"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('2')]"
      @click="toggle('2')"
    >
      <div class="rounded border border-gray-200 bg-gray-50 p-2">
        <Flex align="sc" gap="1">
          <StoryboardPin description="2" :inline="false" />
          <span class="text-[0.85rem] font-bold text-gray-500">총 판매 금액 (세후)</span>
        </Flex>
        <div class="mt-0.5 text-[1.35rem] font-extrabold text-gray-900">$15,288.00</div>
        <div class="text-[0.8rem] text-gray-500">세전 $14,000 · 온라인 68% / 현장 32%</div>
      </div>
      <div class="rounded border border-gray-200 bg-gray-50 p-2">
        <div class="text-[0.85rem] font-bold text-gray-500">주문 / 픽업 완료</div>
        <div class="mt-0.5 text-[1.35rem] font-extrabold text-gray-900">486 / 342건</div>
        <div class="text-[0.8rem] font-semibold text-orange-600">현장결제 대기 18건 → ADMIN-06</div>
      </div>
      <div class="rounded border border-gray-200 bg-gray-50 p-2">
        <div class="text-[0.85rem] font-bold text-gray-500">이용 회원 수</div>
        <div class="mt-0.5 text-[1.35rem] font-extrabold text-gray-900">412명</div>
        <div class="text-[0.8rem] text-blue-700">GPS 예외 2명 → ADMIN-08</div>
      </div>
      <div class="rounded border border-amber-200 bg-amber-50 p-2">
        <Flex align="bwc">
          <span class="text-[0.82rem] font-bold text-amber-800">현지 픽업 마감 (20:00)</span>
          <span class="rounded bg-amber-700 px-1.5 py-0.5 text-[0.68rem] font-extrabold text-white">+30분 연장</span>
        </Flex>
        <div class="mt-0.5 font-mono text-[1.35rem] font-extrabold text-amber-900">02:14:35</div>
        <div class="text-[0.8rem] text-amber-700">미수령 마감 → ADMIN-05 ②</div>
      </div>
    </Grid>

    <!-- 좌측(3. 시간별 추이 + 6. 사은품 지급·스태프 처리 속도) + 우측(4. 전체 상품 실시간 재고 + 5. 타임슬롯) -->
    <Grid cols="1fr 1.35fr" gap="2.5" class="flex-1">
      <Flex dir="col" gap="2">
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['flex-1 cursor-pointer rounded-lg border p-3 transition', boxClass('3')]"
          @click="toggle('3')"
        >
          <Flex align="bwc" class="text-[0.9rem] font-bold">
            <Flex align="sc" gap="1.5">
              <StoryboardPin description="3" :inline="false" />
              <span>시간별 운영 추이 (America/Phoenix)</span>
            </Flex>
            <span class="text-[0.78rem] text-gray-400">주문 · 매출 · 픽업</span>
          </Flex>
          <div class="flex flex-1 items-end gap-2 rounded border border-dashed border-gray-200 bg-gray-50 px-3 pt-6 pb-2">
            <div v-for="(h, idx) in [35, 65, 90, 75, 55, 80, 45]" :key="idx" class="flex flex-1 flex-col items-center gap-1">
              <div class="w-full rounded-t bg-blue-500/80" :style="{ height: `${h}%` }" />
              <span class="text-[0.76rem] text-gray-500">{{ 10 + idx }}시</span>
            </div>
          </div>
        </Flex>

        <!-- 6. 사은품 지급 현황 & 근무 중 스태프 · 픽업 처리 속도 -->
        <Grid
          cols="2"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2 text-[0.78rem] transition', boxClass('6', 'border-sky-300 bg-sky-50/40')]"
          @click="toggle('6')"
        >
          <div class="rounded border border-sky-200 bg-white p-2">
            <Flex align="sc" gap="1" class="font-extrabold text-sky-950">
              <StoryboardPin description="6" :inline="false" />
              <span>🎁 사은품 지급 현황</span>
            </Flex>
            <div class="mt-1 font-mono text-[0.96rem] font-black text-sky-800">142 / 200개</div>
            <div class="text-[0.72rem] text-gray-600">미지급 대상 28건 · <strong class="text-red-600">잔여 58개</strong></div>
          </div>
          <div class="rounded border border-emerald-200 bg-white p-2">
            <div class="font-extrabold text-emerald-950">👷 근무 스태프 · 처리 속도</div>
            <div class="mt-1 font-mono text-[0.96rem] font-black text-emerald-800">근무 7 / 8명</div>
            <div class="text-[0.72rem] text-gray-600">최근 10분 픽업 <strong>34건 (분당 3.4)</strong></div>
          </div>
        </Grid>
      </Flex>

      <Flex dir="col" gap="2">
        <!-- 4. 전체 상품 실시간 재고 테이블 (판매·보류·불량 · 정렬 · LIVE 새로고침) -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.8rem] transition', boxClass('4')]"
          @click="toggle('4')"
        >
          <Flex align="bwc" class="font-bold">
            <Flex align="sc" gap="1">
              <StoryboardPin description="4" :inline="false" />
              <span class="text-[0.88rem]">전체 상품 실시간 재고 현황</span>
              <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.7rem] font-extrabold text-emerald-800">● LIVE</span>
            </Flex>
            <Flex align="sc" gap="1.5">
              <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5 text-[0.72rem] font-bold text-gray-700">↻ 새로고침</span>
              <span class="text-[0.76rem] text-blue-600">ADMIN-04 →</span>
            </Flex>
          </Flex>

          <!-- 정렬(Sort) 가능 테이블 헤더 -->
          <div class="overflow-hidden rounded border border-gray-200 bg-white">
            <Grid cols="2fr 0.8fr 0.8fr 0.8fr 0.75fr" gap="1" class="border-b border-gray-200 bg-gray-100 px-2 py-1 text-[0.72rem] font-extrabold text-gray-700">
              <span>상품 · 옵션 ↕</span>
              <span class="text-right text-blue-700">판매 ▲</span>
              <span class="text-right">보류 ↕</span>
              <span class="text-right">불량 ↕</span>
              <span class="text-right">상태</span>
            </Grid>
            <div class="divide-y divide-gray-100 text-[0.76rem]">
              <Grid cols="2fr 0.8fr 0.8fr 0.8fr 0.75fr" gap="1" class="bg-red-50/70 px-2 py-1">
                <span class="truncate font-bold text-red-900">T-Shirt Black/M</span>
                <span class="text-right font-mono font-extrabold text-red-700">0</span>
                <span class="text-right font-mono text-amber-700">5</span>
                <span class="text-right font-mono text-red-600">2</span>
                <span class="text-right font-bold text-red-600">품절</span>
              </Grid>
              <Grid cols="2fr 0.8fr 0.8fr 0.8fr 0.75fr" gap="1" class="bg-amber-50/60 px-2 py-1">
                <span class="truncate font-bold text-amber-950">Hoodie L</span>
                <span class="text-right font-mono font-extrabold text-amber-800">6</span>
                <span class="text-right font-mono text-amber-700">10</span>
                <span class="text-right font-mono text-red-600">1</span>
                <span class="text-right font-bold text-amber-700">임박</span>
              </Grid>
              <Grid cols="2fr 0.8fr 0.8fr 0.8fr 0.75fr" gap="1" class="px-2 py-1">
                <span class="truncate font-bold text-gray-800">Lightstick Ver.2</span>
                <span class="text-right font-mono font-bold text-gray-900">42</span>
                <span class="text-right font-mono text-gray-600">15</span>
                <span class="text-right font-mono text-gray-600">3</span>
                <span class="text-right text-emerald-700">정상</span>
              </Grid>
              <Grid cols="2fr 0.8fr 0.8fr 0.8fr 0.75fr" gap="1" class="px-2 py-1">
                <span class="truncate font-bold text-gray-800">Ball Cap Free</span>
                <span class="text-right font-mono font-bold text-gray-900">68</span>
                <span class="text-right font-mono text-gray-600">10</span>
                <span class="text-right font-mono text-gray-500">0</span>
                <span class="text-right text-emerald-700">정상</span>
              </Grid>
            </div>
          </div>
        </Flex>

        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 text-[0.82rem] transition', boxClass('5', 'border-blue-300 bg-blue-50/30')]"
          @click="toggle('5')"
        >
          <Flex align="bwc" class="font-bold">
            <Flex align="sc" gap="1">
              <StoryboardPin description="5" :inline="false" />
              <span>현재 타임슬롯 진행률 · 자동취소 카운트다운</span>
            </Flex>
            <span class="text-[0.76rem] text-blue-600">ADMIN-07 →</span>
          </Flex>
          <div class="rounded border border-blue-200 bg-white p-2">
            <Flex align="bwc" class="text-[0.78rem] font-extrabold text-gray-900">
              <span>2타임 (11:00~12:00 · #101~#200)</span>
              <span class="rounded bg-red-100 px-1.5 py-0.5 font-mono text-[0.74rem] text-red-700">⏰ 12:00 자동취소 18:24 남음</span>
            </Flex>
            <div class="mt-1 h-2 w-full rounded-full bg-gray-200">
              <div class="h-2 w-[64%] rounded-full bg-blue-600" />
            </div>
            <Flex align="bwc" class="mt-1 text-[0.74rem]">
              <span class="font-bold text-blue-800">픽업 64 / 100건 (64%)</span>
              <span class="font-bold text-orange-700">현장 미결제 12건 · 1타임 자동취소 4건</span>
            </Flex>
          </div>
          <div class="text-[0.76rem] font-semibold text-red-600">긴급 배너 ON: B게이트 픽업 대기열 안내</div>
        </Flex>
      </Flex>
    </Grid>
  </Flex>
  </AdminShell>
</template>

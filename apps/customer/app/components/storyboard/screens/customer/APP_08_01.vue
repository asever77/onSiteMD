<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass, dangerBoxClass } = useScreenPin()
</script>

<template>
  <Grid cols="1.15fr 1fr" gap="3" class="flex-1">
    <!-- 좌측: ① PG 결제 진행 중 (국내 카드앱 / 해외 3DS2 핸드오프) + ② 결제 완료 확인 -->
    <Flex dir="col" gap="2" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <!-- 1. PG 결제 진행 / 3DS2 인앱 브라우저 핸드오프 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border-2 bg-white p-3 transition', boxClass('1', 'border-violet-400')]"
        @click="toggle('1')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="1" :inline="false" />
            <span class="text-[0.98rem] font-extrabold text-gray-900">① PG 결제 승인 · 3DS2 인증 진행</span>
          </Flex>
          <span class="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[0.74rem] font-bold text-amber-950">BRIDGE</span>
        </Flex>
        <div class="rounded-lg bg-violet-50 p-2.5 text-[0.84rem] text-violet-950">
          <div class="font-bold">⏳ 카드사 인증 및 실시간 재고 확정 중...</div>
          <div class="mt-1 text-[0.8rem] text-violet-800">
            • <strong>해외 통화(USD/EUR/JPY)</strong>: SafariViewController / Chrome Custom Tabs로 3DS2 팝업<br>
            • <strong>국내 통화(KRW)</strong>: 카드앱(ISP/삼성페이) URL Scheme·Intent 호출 후 앱 자동 복귀<br>
            • 결제 중 뒤로가기 잠금 · 동일 주문 <code>Idempotency-Key</code> 중복 결제 차단
          </div>
        </div>
      </Flex>

      <!-- 2. 결제 완료 & 순번/타임 배정 결과 (즉시 배정 vs 미배정 대기 분기) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-xl border-2 bg-white p-3 transition', boxClass('2', 'border-emerald-500')]"
        @click="toggle('2')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="text-[0.98rem] font-extrabold text-emerald-950">② 결제 완료 · 순번/타임 배정 확인</span>
          </Flex>
          <span class="rounded bg-emerald-600 px-2 py-0.5 text-[0.74rem] font-extrabold text-white">PAID</span>
        </Flex>

        <div class="rounded-lg border border-emerald-200 bg-emerald-50/50 p-2.5 text-[0.85rem]">
          <Flex align="bwc">
            <span class="font-mono text-[1.25rem] font-black text-gray-900">A-042 · #15</span>
            <span class="font-extrabold text-gray-900">$98.28 결제완료</span>
          </Flex>
          <div class="mt-1 font-bold text-emerald-800">
            🎫 배정 타임: 1타임 (10:00~11:00) · B게이트 픽업
          </div>
          <div class="mt-0.5 text-[0.78rem] text-sky-900">
            🎁 사은품 달성 확정: <strong>포토카드 1종</strong> (픽업 시 스태프 일괄 지급)
          </div>
        </div>

        <div class="rounded-lg border border-amber-300 bg-amber-50/70 px-2.5 py-1.5 text-[0.8rem] text-amber-950">
          <strong>[슬롯 초과 시 분기 · #351~]</strong> "현재 <strong>교환 타임 배정 대기 중</strong>입니다. 추가 타임이 열리면 자동 배정 및 푸시로 알려드립니다."
        </div>

        <div :class="['mt-auto rounded-lg border py-2 text-center text-[0.95rem] font-extrabold', darkBoxClass('2')]">
          내 교환 QR 바로 보기 (APP-10) →
        </div>
      </Flex>
    </Flex>

    <!-- 우측: ③ 결제 실패 / 3DS2 거절 / 결제 직전 품절(자동 망취소) 에러 대응 -->
    <Flex dir="col" gap="2.5">
      <!-- 3. 결제 직전 품절 → 자동 망취소 안내 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-xl border-2 p-3.5 transition', dangerBoxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span class="text-[1rem] font-extrabold">③ 결제 직전 품절 (자동 망취소)</span>
          </Flex>
          <span class="rounded bg-white/80 px-1.5 py-0.5 font-mono text-[0.74rem] font-bold">AUTO_VOID</span>
        </Flex>
        <div class="rounded-lg border border-red-200 bg-white p-2.5 text-[0.85rem] text-gray-800">
          <div class="font-bold text-red-700">결제 승인 직전 품절되어 카드 승인이 자동 취소되었습니다.</div>
          <div class="mt-1 rounded bg-red-50 px-2 py-1 text-[0.82rem]">
            • <strong>Official Light Stick Ver.2</strong> — 판매 재고 0개 (초과 판매 차단)
          </div>
          <div class="mt-1 text-[0.8rem] text-gray-600">
            승인된 금액($98.28)은 즉시 망취소 처리되었으며 실제 청구되지 않습니다.
          </div>
        </div>
        <Grid cols="2" gap="1.5" class="mt-auto text-center text-[0.86rem] font-bold">
          <div class="rounded border border-gray-300 bg-white py-1.5 text-gray-700">장바구니 수정</div>
          <div class="rounded bg-gray-900 py-1.5 text-white">품절 제외 재결제</div>
        </Grid>
      </Flex>

      <!-- 4. 해외 카드 3DS2 실패 · 한도 초과 · 타임아웃 재시도 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border-2 p-3.5 transition', boxClass('4', 'border-amber-400 bg-amber-50/50')]"
        @click="toggle('4')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="4" :inline="false" />
            <span class="text-[0.98rem] font-extrabold text-amber-950">④ 카드 승인 거절 · 3DS2 타임아웃</span>
          </Flex>
          <span class="rounded bg-amber-200 px-1.5 py-0.5 font-mono text-[0.74rem] font-bold text-amber-950">PG_FAILED</span>
        </Flex>
        <div class="rounded-lg border border-amber-200 bg-white p-2.5 text-[0.84rem] text-gray-700">
          해외 카드 결제 승인 또는 3DS2 본인인증에 실패했습니다. 장바구니 상품은 그대로 유지됩니다.<br>
          <span class="text-[0.8rem] text-amber-900">💡 카드 결제가 계속 실패하면 <strong>현장 결제(부스 POS)</strong>로 전환할 수 있습니다.</span>
        </div>
        <Grid cols="2" gap="1.5" class="text-center text-[0.86rem] font-bold">
          <div class="rounded border border-orange-400 bg-orange-50 py-1.5 text-orange-900">현장 결제로 전환</div>
          <div class="rounded bg-gray-900 py-1.5 text-white">다른 카드로 재시도</div>
        </Grid>
      </Flex>
    </Flex>
  </Grid>
</template>

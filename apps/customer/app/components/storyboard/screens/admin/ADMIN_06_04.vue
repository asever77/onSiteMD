<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass } = useScreenPin()
</script>

<template>
  <Grid cols="0.95fr 1.25fr" gap="3" class="flex-1">
    <!-- 1. 좌측: 스마트폰(360~430px) 한 손 작업 전용 스태프 모바일 시안 (EN 기본 적용) -->
    <Flex
      dir="col"
      gap="1.5"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-2xl border-2 p-3 shadow-sm transition', boxClass('1', 'border-gray-900 bg-gray-50')]"
      @click="toggle('1')"
    >
      <Flex align="bwc" class="border-b border-gray-200 pb-1.5">
        <Flex align="sc" gap="1">
          <StoryboardPin description="1" :inline="false" />
          <span class="text-[0.88rem] font-extrabold text-gray-900">Mobile Staff UI (390px · EN Auto)</span>
        </Flex>
        <Flex align="sc" gap="1" class="text-[0.68rem] font-bold">
          <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800">● ONLINE</span>
          <span class="rounded border border-sky-300 bg-sky-50 px-1.5 py-0.5 text-sky-900">🌐 EN/KO</span>
        </Flex>
      </Flex>

      <!-- 모바일 상단 헤더 (LNB 숨김) -->
      <Flex align="bwc" class="rounded-lg bg-gray-900 px-2.5 py-1.5 text-[0.74rem] font-bold text-white">
        <span>📷 Pickup Scan · Glendale</span>
        <span class="rounded bg-emerald-700 px-1.5 py-0.5 text-[0.66rem]">staff02 ▾</span>
      </Flex>

      <!-- 유틸리티 퀵 바 -->
      <Grid cols="2" gap="1.5" class="text-center text-[0.72rem] font-bold">
        <div class="rounded border border-blue-300 bg-blue-50 py-1 text-blue-900">📦 Stock (Read-Only)</div>
        <div class="rounded border border-gray-300 bg-white py-1 text-gray-800">🔍 Order / Last 4</div>
      </Grid>

      <!-- 인식된 주문 결과 카드 (풀폭 1열, 한 손 조작 최적화) -->
      <div class="space-y-1.5 rounded-xl border-2 border-emerald-500 bg-white p-2.5 text-[0.74rem]">
        <Flex align="bwc">
          <span class="font-mono text-[0.9rem] font-black text-gray-900">#15 · Order 1615</span>
          <span class="rounded border border-amber-400 bg-amber-50 px-1.5 py-0.5 text-[0.66rem] font-bold text-amber-900">↩ Unlock</span>
        </Flex>

        <Flex align="bwc" class="rounded border border-gray-200 bg-gray-50 px-2 py-1.5">
          <Flex align="sc" gap="1.5">
            <span class="font-extrabold text-emerald-700">☑</span>
            <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-gray-800 text-[0.58rem] font-bold text-white">IMG</span>
            <div>
              <div class="font-bold">Lightstick Ver.2 <span class="rounded bg-gray-900 px-1 text-[0.66rem] text-white">×1</span></div>
              <div class="text-[0.66rem] text-gray-500">Single Item</div>
            </div>
          </Flex>
          <span class="rounded border border-red-300 bg-red-50 px-1.5 py-0.5 text-[0.66rem] font-bold text-red-700">Defect</span>
        </Flex>

        <Flex align="bwc" class="rounded border border-blue-200 bg-blue-50/40 px-2 py-1.5">
          <Flex align="sc" gap="1.5">
            <span class="font-extrabold text-emerald-700">☑</span>
            <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-indigo-900 text-[0.58rem] font-bold text-white">IMG</span>
            <div>
              <div class="font-bold">Tour T-Shirt <span class="rounded bg-blue-700 px-1 text-[0.66rem] text-white">L</span> <span class="rounded bg-red-600 px-1 text-[0.64rem] text-white">#1/2</span></div>
              <div class="text-[0.66rem] text-blue-800">Size Change ▾ · Defect</div>
            </div>
          </Flex>
        </Flex>

        <div class="rounded border-2 border-sky-400 bg-sky-50 px-2 py-1.5 font-extrabold text-sky-950">
          [☑] 🎁 Gift: Photocard ×1 Handed Over
        </div>

        <div :class="['rounded-lg border py-2 text-center text-[0.86rem] font-extrabold', darkBoxClass('1')]">
          ✓ Complete Pickup → Next Scan
        </div>
      </div>

      <!-- 모바일 하단 고정 3탭 -->
      <Grid cols="3" gap="1" class="mt-auto rounded-lg border border-gray-300 bg-white p-1 text-center text-[0.7rem] font-extrabold">
        <div class="rounded py-1 text-gray-500">💳 Pay (06-1)</div>
        <div class="rounded bg-gray-900 py-1 text-white">📷 Pickup (06-2)</div>
        <div class="rounded bg-amber-50 py-1 text-amber-900">🔄 CS (06-3*)</div>
      </Grid>
    </Flex>

    <!-- 우측: 2. 읽기전용 재고 팝업 + 3. 주문·뒷4자리 폴백 조회 + 4. 교대 전환 & GPS 예외 승인 모달 -->
    <Flex dir="col" gap="2">
      <!-- 2. 📦 재고 조회 (읽기 전용) 팝업 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.75rem] transition', boxClass('2', 'border-blue-300 bg-blue-50/30')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="font-extrabold text-blue-950">
          <Flex align="sc" gap="1">
            <StoryboardPin description="2" :inline="false" />
            <span>[팝업] 📦 실시간 재고 조회 (스태프 읽기 전용)</span>
          </Flex>
          <span class="rounded bg-blue-100 px-1.5 py-0.5 text-[0.68rem] text-blue-800">수정·품절 토글 차단</span>
        </Flex>
        <div class="overflow-hidden rounded border border-blue-200 bg-white text-[0.72rem]">
          <Grid cols="2fr 0.8fr 0.8fr 0.8fr" gap="1" class="border-b border-gray-200 bg-gray-100 px-2 py-1 font-extrabold text-gray-700">
            <span>상품 · 옵션 (EN/KO)</span>
            <span class="text-right">판매(Sale)</span>
            <span class="text-right">보류(Hold)</span>
            <span class="text-right">상태</span>
          </Grid>
          <div class="divide-y divide-gray-100 font-mono">
            <Grid cols="2fr 0.8fr 0.8fr 0.8fr" gap="1" class="bg-red-50/50 px-2 py-1">
              <span class="font-sans font-bold">Tour T-Shirt (Black / M)</span>
              <span class="text-right font-extrabold text-red-700">0</span>
              <span class="text-right font-bold text-amber-700">5 (교환용)</span>
              <span class="text-right font-sans font-bold text-red-600">SOLD OUT</span>
            </Grid>
            <Grid cols="2fr 0.8fr 0.8fr 0.8fr" gap="1" class="px-2 py-1">
              <span class="font-sans font-bold">🎁 Photocard ($50+ Gift)</span>
              <span class="text-right font-bold text-sky-800">56 잔여</span>
              <span class="text-right text-gray-400">—</span>
              <span class="text-right font-sans font-bold text-emerald-700">지급 중</span>
            </Grid>
          </div>
        </div>
      </Flex>

      <!-- 3. 🔍 주문번호 · 휴대폰 뒷4자리 폴백 조회 (폰 방전·QR 미노출 시) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border-2 p-2.5 text-[0.75rem] transition', boxClass('3', 'border-amber-400 bg-amber-50/30')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="font-extrabold text-amber-950">
          <Flex align="sc" gap="1">
            <StoryboardPin description="3" :inline="false" />
            <span>[팝업] 🔍 주문번호 · 휴대폰 뒷4자리 폴백 조회 (폰 방전/통신 장애)</span>
          </Flex>
          <span class="rounded bg-amber-600 px-1.5 py-0.5 text-[0.68rem] text-white">감사로그 필수 기록</span>
        </Flex>
        <Flex gap="1.5">
          <div class="flex-1 rounded border border-gray-400 bg-white px-2 py-1 font-mono text-[0.76rem]">5678 또는 주문번호 1615</div>
          <span class="rounded bg-gray-900 px-2.5 py-1 text-[0.74rem] font-bold text-white">검색</span>
        </Flex>
        <div class="rounded border border-amber-200 bg-white p-2 text-[0.72rem]">
          <Flex align="bwc" class="font-bold">
            <span>주문 1615 (#15) · 홍*동 · fan***@example.com</span>
            <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800">결제완료(PAID)</span>
          </Flex>
          <div class="mt-1 font-bold text-red-700">
            [☑] 사칭 수령 방지 본인 확인 완료 (신분증/이메일 앞자리 구두 대조) · 사유: 폰 방전 ▾
          </div>
        </div>
      </Flex>

      <!-- 4. 공용 태블릿 교대 전환 모달 & 현장 GPS 예외 승인 (Q6) -->
      <Grid cols="2" gap="2" class="flex-1">
        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 text-[0.73rem] transition', boxClass('4')]"
          @click="toggle('4')"
        >
          <Flex align="sc" gap="1" class="font-extrabold text-gray-900">
            <StoryboardPin description="4" :inline="false" />
            <span>공용 태블릿 교대 전환 모달</span>
          </Flex>
          <div class="rounded border border-gray-200 bg-gray-50 px-2 py-1">
            현재: <strong>staff01 (John D.)</strong> → 로그아웃 기록
          </div>
          <div class="rounded border border-blue-300 bg-white px-2 py-1 font-mono">
            교대 선택: <strong>staff02 (Sarah K.) ▾</strong><br>
            비밀번호: ••••••••
          </div>
          <div class="mt-auto rounded bg-gray-900 py-1 text-center font-bold text-white">
            교대 확정 (근무시간·스냅샷 저장)
          </div>
        </Flex>

        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 text-[0.73rem] transition', boxClass('4', 'border-purple-300 bg-purple-50/40')]"
          @click="toggle('4')"
        >
          <Flex align="bwc" class="font-extrabold text-purple-950">
            <span>현장 GPS 예외 1인 승인 (Q6)</span>
            <span class="rounded bg-purple-600 px-1.5 py-0.5 text-[0.64rem] text-white">선택 권한</span>
          </Flex>
          <div class="rounded border border-purple-200 bg-white p-1.5 text-[0.71rem]">
            고객 이메일 입력 또는 예외 요청 QR 스캔 → <strong>당일 한정 1인 GPS 면제</strong> (`fan@example.com`)
          </div>
          <div class="mt-auto rounded bg-purple-700 py-1 text-center font-bold text-white">
            ✓ 당일 GPS 예외 즉시 승인
          </div>
        </Flex>
      </Grid>
    </Flex>
  </Grid>
</template>

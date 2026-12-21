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
    <!-- 좌측: 앱 부팅 · 오프라인 QR 전용 폴백 화면 (네이티브 로컬 스토리지) -->
    <Flex dir="col" gap="2" class="rounded-xl border-2 border-violet-700 bg-violet-50/30 p-3 shadow-sm">
      <!-- 1. 오프라인 감지 배너 + 네이티브 셸 헤더 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-2.5 py-1.5 text-[0.86rem] transition', boxClass('1', 'border-amber-400 bg-amber-50 text-amber-950')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5" class="font-extrabold">
          <StoryboardPin description="1" :inline="false" />
          <span>📡 오프라인 모드 · 통신 복구 시 자동 동기화</span>
        </Flex>
        <span class="rounded bg-violet-700 px-1.5 py-0.5 font-mono text-[0.74rem] font-bold text-white">NATIVE</span>
      </Flex>

      <!-- 2. 공연장 통신 마비 시 오프라인 QR 전용 폴백 카드 -->
      <Flex
        dir="col"
        align="cc"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-xl border-2 bg-white p-3.5 text-center transition', boxClass('2', 'border-emerald-500')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="w-full text-[0.8rem]">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="rounded bg-emerald-600 px-2 py-0.5 font-extrabold text-white">오프라인 교환 QR (로컬 캐시)</span>
          </Flex>
          <span class="rounded bg-violet-100 px-1.5 py-0.5 font-bold text-violet-800">☀ 밝기 최대 · Wake Lock</span>
        </Flex>

        <div class="flex h-[13.5rem] w-[13.5rem] items-center justify-center rounded-xl border-4 border-gray-900 bg-white font-mono text-[1rem] font-black text-gray-900">
          [암호화 로컬 QR]
        </div>

        <div class="w-full space-y-1 rounded-lg bg-gray-50 p-2.5 text-left text-[0.84rem]">
          <Flex align="bwc">
            <span class="font-mono text-[1.1rem] font-black text-gray-900">A-042 (#15)</span>
            <span class="rounded bg-blue-100 px-1.5 py-0.5 text-[0.76rem] font-bold text-blue-900">1타임 10:00~11:00</span>
          </Flex>
          <div class="text-gray-700">Tour Short Sleeve T-Shirt (M) × 2 · <strong>🎁 사은품 대상</strong></div>
          <div class="text-[0.76rem] text-gray-500">마지막 동기화: 10:15 · 인터넷 없이도 스태프 스캔 가능</div>
        </div>

        <div :class="['w-full rounded-lg border py-1.5 text-[0.9rem] font-bold', darkBoxClass('2')]">
          ↻ 네트워크 재연결 시도
        </div>
      </Flex>

      <!-- Safe Area & 하드웨어 제어 표시 -->
      <div class="rounded border border-dashed border-violet-300 bg-white/90 px-2.5 py-1 text-center text-[0.78rem] font-semibold text-violet-900">
        [NATIVE Safe Area Bottom / Android 뒤로가기 제어 / Keychain·Keystore 암호화 저장]
      </div>
    </Flex>

    <!-- 우측: 최초 권한 사전 안내 모달 + 강제 업데이트 / 긴급 점검 모달 -->
    <Flex dir="col" gap="2.5">
      <!-- 3. OS 권한 사전 안내 (Pre-Permission) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-xl border-2 p-3 transition', boxClass('3', 'border-blue-400 bg-blue-50/40')]"
        @click="toggle('3')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span class="text-[1rem] font-extrabold text-gray-900">앱 권한 사전 안내 (최초 진입 1회)</span>
          </Flex>
          <span class="rounded bg-violet-700 px-1.5 py-0.5 font-mono text-[0.74rem] font-bold text-white">NATIVE OS</span>
        </Flex>

        <div class="space-y-1.5 rounded-lg border border-blue-200 bg-white p-2.5 text-[0.84rem]">
          <div class="rounded bg-gray-50 p-2">
            <div class="font-extrabold text-gray-900">📍 위치 권한 (선택 · 결제 시 필요)</div>
            <div class="text-gray-600">공연장 반경 300m 현장 구매 확인용 (거절 시 현장 GPS 예외 요청 가능)</div>
          </div>
          <div class="rounded bg-gray-50 p-2">
            <div class="font-extrabold text-gray-900">🔔 알림 권한 (선택 · 픽업 호출 필수 권장)</div>
            <div class="text-gray-600">교환 타임 배정 · 순번 호출 · 마감 연장 · 현장결제 완료 실시간 푸시</div>
          </div>
          <div class="rounded bg-gray-50 p-2">
            <div class="font-extrabold text-gray-900">📷 카메라/사진첩 (선택 · 1:1 문의 시)</div>
            <div class="text-gray-600">불량 증빙 사진 첨부 시점에만 OS 권한 요청 (지연 요청)</div>
          </div>
        </div>

        <Grid cols="2" gap="1.5" class="text-center text-[0.86rem] font-bold">
          <div class="rounded border border-gray-300 bg-white py-1 text-gray-600">나중에 하기 (거절 허용)</div>
          <div class="rounded bg-gray-900 py-1 text-white">권한 허용 시작</div>
        </Grid>
      </Flex>

      <!-- 4. 강제 업데이트 / 긴급 점검 차단 화면 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border-2 p-3 transition', dangerBoxClass('4')]"
        @click="toggle('4')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="4" :inline="false" />
            <span class="text-[0.98rem] font-extrabold">강제 업데이트 · 서버 긴급 점검</span>
          </Flex>
          <span class="rounded bg-white/80 px-1.5 py-0.5 text-[0.76rem] font-bold">Remote Config</span>
        </Flex>
        <div class="rounded border border-red-200 bg-white p-2 text-[0.83rem] text-gray-800">
          • <strong>강제 업데이트(minVersion 미달)</strong>: App Store / Play Store 이동 CTA (닫기 불가)<br>
          • <strong>긴급 점검</strong>: 점검 사유·종료 예정 시각(현지시간) 고지 + <strong>보유 중 오프라인 QR 열기 버튼 유지</strong>
        </div>
      </Flex>
    </Flex>
  </Grid>
</template>

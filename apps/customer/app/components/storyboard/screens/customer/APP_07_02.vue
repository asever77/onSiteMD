<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import CustomerTopBar from '../../chrome/CustomerTopBar.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass } = useScreenPin()
</script>

<template>
  <Grid cols="1.15fr 1fr" gap="3" class="flex-1">
    <!-- 좌측: GPS 예외 요청 QR 화면 (ADMIN-06-04 스태프 1:1 대면 스캔 연동) -->
    <Flex dir="col" gap="1.5" class="rounded-xl border-2 border-gray-800 bg-gray-50 p-3 shadow-sm">
      <CustomerTopBar title="GPS 예외 승인 요청" :show-back="true" back-label="← 장바구니" :show-home="false" badge-text="ADMIN-06-04 연동" />

      <!-- 1. 실패 원인 진단 & OS 위치 설정 바로가기 (Native Bridge) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.84rem] transition', boxClass('1', 'border-amber-400 bg-amber-50/70')]"
        @click="toggle('1')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5" class="font-extrabold text-amber-950">
            <StoryboardPin description="1" :inline="false" />
            <span>위치 확인 실패 사유 &amp; 빠른 조치</span>
          </Flex>
          <span class="rounded bg-violet-700 px-1.5 py-0.5 font-mono text-[0.72rem] font-bold text-white">NATIVE GPS</span>
        </Flex>
        <div class="text-amber-900">
          현재 상태: <strong>실내 GPS 오차 초과 (정확도 180m / 반경 300m 밖 판정)</strong>
        </div>
        <Grid cols="2" gap="1.5" class="text-center text-[0.82rem] font-bold">
          <div class="rounded border border-amber-400 bg-white py-1 text-amber-900">↻ 위치 다시 측정</div>
          <div class="rounded bg-violet-700 py-1 text-white">⚙ OS 위치 설정 열기</div>
        </Grid>
      </Flex>

      <!-- 2. 현장 스태프 제시용 예외 요청 QR (G-014) -->
      <Flex
        dir="col"
        align="cc"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-xl border-2 bg-white p-3 text-center transition', boxClass('2', 'border-blue-500')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="w-full text-[0.8rem]">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span class="rounded bg-blue-600 px-2 py-0.5 font-extrabold text-white">스태프 제시용 예외 요청 QR</span>
          </Flex>
          <span class="font-mono font-bold text-red-600">유효 04:42</span>
        </Flex>

        <div class="flex h-[12.5rem] w-[12.5rem] items-center justify-center rounded-xl border-4 border-blue-900 bg-white font-mono text-[0.95rem] font-black text-blue-950">
          [예외 요청 QR · G-014]
        </div>

        <div class="font-mono text-[1.5rem] leading-none font-black tracking-wider text-gray-900">G-014</div>
        <div class="text-[0.82rem] text-gray-600">
          안내 데스크 스태프에게 이 QR(또는 코드 <strong>G-014</strong>)을 보여주세요.<br>
          스태프가 <strong>ADMIN-06-04</strong>로 스캔하면 즉시 결제 화면이 열립니다.
        </div>
      </Flex>
    </Flex>

    <!-- 우측: 실시간 승인 완료 전환 상태 + Mock GPS 차단 정책 -->
    <Flex dir="col" gap="2.5">
      <!-- 3. 스태프 승인 완료 실시간 전환 카드 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-xl border-2 p-3.5 transition', boxClass('3', 'border-emerald-500 bg-emerald-50/50')]"
        @click="toggle('3')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span class="text-[1.02rem] font-extrabold text-emerald-950">스태프 승인 완료 시 자동 전환</span>
          </Flex>
          <span class="rounded bg-emerald-600 px-2 py-0.5 text-[0.76rem] font-extrabold text-white">승인됨 ✓</span>
        </Flex>

        <div class="space-y-1.5 rounded-lg border border-emerald-200 bg-white p-3 text-[0.86rem]">
          <div class="font-extrabold text-emerald-800">GPS 예외 승인이 완료되었습니다!</div>
          <div class="text-gray-700">
            • 승인 유효 시간: <strong>30분 (10:15 ~ 10:45 · 1회 주문 한정)</strong><br>
            • 적용 범위: 온라인 결제 &amp; 현장 결제 모두 GPS 재검증 우회<br>
            • 승인 스태프: <code>staff_us_01</code> (감사 로그 자동 기록)
          </div>
        </div>

        <div :class="['mt-auto rounded-lg border py-2 text-center text-[0.95rem] font-extrabold', darkBoxClass('3')]">
          장바구니로 복귀해 바로 결제하기 →
        </div>
      </Flex>

      <!-- 4. 보안 정책 · Mock GPS 방어 & 대안 수동 등록 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-xl border p-3 text-[0.84rem] transition', boxClass('4', 'border-gray-300 bg-white')]"
        @click="toggle('4')"
      >
        <Flex align="sc" gap="1.5" class="font-extrabold text-gray-900">
          <StoryboardPin description="4" :inline="false" />
          <span>예외 요청 보안 규칙 · 대안 경로</span>
        </Flex>
        <ul class="list-disc space-y-1 pl-4 text-gray-700">
          <li><strong>모의 위치(Mock GPS) 탐지 [NATIVE]</strong>: 가짜 GPS 앱 감지 시 즉시 차단하고 대면 예외만 허용.</li>
          <li><strong>5분 토큰 만료 &amp; 재발급</strong>: 요청 QR 5분 만료(원격 캡처 악용 차단), 만료 시 1탭 재발급.</li>
          <li><strong>스태프 카메라 불가 시</strong>: 고객 이메일/코드 <code>G-014</code> 전달 → <code>ADMIN-06-04</code> 수동 검색 승인.</li>
        </ul>
      </Flex>
    </Flex>
  </Grid>
</template>

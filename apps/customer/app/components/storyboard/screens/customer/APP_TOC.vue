<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass } = useScreenPin()
</script>

<template>
  <Flex dir="col" gap="2.5" class="flex-1">
    <div class="rounded-lg border border-gray-900 bg-gray-900 p-3.5 text-white">
      <div class="text-[0.95rem] font-semibold tracking-wider text-blue-300 uppercase">
        ON-SITE MD · Front-Office Storyboard v1.1 (Hybrid App: Nuxt WebView + Native Bridge)
      </div>
      <div class="mt-0.5 text-[1.75rem] font-extrabold tracking-tight">
        사용자 페이지 (apps/customer) 화면설계서 — 총 23p
      </div>
      <div class="mt-1.5 flex flex-wrap gap-1.5 text-[0.88rem]">
        <span class="rounded bg-violet-500/30 px-2 py-0.5 font-bold text-violet-100">NATIVE APP (진입·권한·오프라인 QR)</span>
        <span class="rounded bg-amber-500/30 px-2 py-0.5 font-bold text-amber-100">WEB + NATIVE BRIDGE (GPS·3DS2·푸시·카메라)</span>
        <span class="rounded bg-sky-500/30 px-2 py-0.5 font-bold text-sky-100">WEB (탐색·취소·CS·약관)</span>
        <span class="rounded bg-white/15 px-2 py-0.5">관리자 24p 동기화 완료</span>
      </div>
    </div>

    <Grid cols="3" gap="2" class="flex-1">
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="1" :inline="false" />
          <span class="text-[1.08rem] font-extrabold text-gray-900">1. 앱 진입 · 탐색 · 결제 (9p)</span>
        </Flex>
        <ul class="space-y-1 text-[0.9rem] text-gray-700">
          <li><strong>APP-00</strong> 앱 진입·권한·오프라인 QR <span class="rounded bg-violet-100 px-1 font-mono text-[0.74rem] font-bold text-violet-900">NATIVE</span></li>
          <li><strong>APP-01</strong> 로그인·가입·비번재설정·약관 (3p) <span class="rounded bg-amber-100 px-1 font-mono text-[0.74rem] font-bold text-amber-950">BRIDGE/WEB</span></li>
          <li><strong>APP-02</strong> 행사 홈 · 교환타임/미배정 바 <span class="rounded bg-sky-50 px-1 font-mono text-[0.74rem] font-bold text-sky-900">WEB</span></li>
          <li><strong>APP-03</strong> 상품 목록 · 사은품 배너 <span class="rounded bg-sky-50 px-1 font-mono text-[0.74rem] font-bold text-sky-900">WEB</span></li>
          <li><strong>APP-04</strong> 상품 상세 · 다중 옵션 · 충돌 <span class="rounded bg-sky-50 px-1 font-mono text-[0.74rem] font-bold text-sky-900">WEB</span></li>
          <li><strong>APP-07</strong> 장바구니·사은품 진행률·GPS (2p) <span class="rounded bg-amber-100 px-1 font-mono text-[0.74rem] font-bold text-amber-950">BRIDGE</span></li>
          <li><strong>APP-08</strong> PG 3DS2 결제 진행·완료·실패 <span class="rounded bg-amber-100 px-1 font-mono text-[0.74rem] font-bold text-amber-950">BRIDGE</span></li>
        </ul>
      </Flex>

      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="2" :inline="false" />
          <span class="text-[1.08rem] font-extrabold text-gray-900">2. 픽업 QR · 명세 · 취소 (4p)</span>
        </Flex>
        <ul class="space-y-1 text-[0.9rem] text-gray-700">
          <li><strong>APP-09</strong> 주문 내역 (온라인·현장·미배정) <span class="rounded bg-sky-50 px-1 font-mono text-[0.74rem] font-bold text-sky-900">WEB</span></li>
          <li><strong>APP-10-1</strong> 교환 QR · 조회 바코드 · 밝기최대 <span class="rounded bg-amber-100 px-1 font-mono text-[0.74rem] font-bold text-amber-950">BRIDGE</span></li>
          <li><strong>APP-10-2</strong> 주문·결제 상세 (Q7·미수령 포함) <span class="rounded bg-amber-100 px-1 font-mono text-[0.74rem] font-bold text-amber-950">BRIDGE</span></li>
          <li><strong>APP-12</strong> 주문 취소 (사은품 미달 경고) <span class="rounded bg-sky-50 px-1 font-mono text-[0.74rem] font-bold text-sky-900">WEB</span></li>
          <li class="text-[0.82rem] text-gray-400 line-through">APP-05/06(TOTP) · APP-11(영수증 통합 폐지)</li>
        </ul>
        <div class="mt-auto rounded border border-blue-200 bg-blue-50 p-2 text-[0.84rem] text-blue-900">
          <strong>관리자 동기화:</strong> 사은품 1기기 체크(읽기 전용 배지), <code>G-014</code> GPS 예외, 조회 바코드, 미배정/마감연장 반영
        </div>
      </Flex>

      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="3" :inline="false" />
          <span class="text-[1.08rem] font-extrabold text-gray-900">3. 마이 · CS · 알림 · 설정 (7p)</span>
        </Flex>
        <ul class="space-y-1 text-[0.9rem] text-gray-700">
          <li><strong>APP-13</strong> 마이페이지 (회원 / Guest 분기) <span class="rounded bg-sky-50 px-1 font-mono text-[0.74rem] font-bold text-sky-900">WEB</span></li>
          <li><strong>APP-14</strong> 1:1 고객 문의 목록 <span class="rounded bg-sky-50 px-1 font-mono text-[0.74rem] font-bold text-sky-900">WEB</span></li>
          <li><strong>APP-15</strong> 1:1 문의 작성 (카메라/HEIC) <span class="rounded bg-amber-100 px-1 font-mono text-[0.74rem] font-bold text-amber-950">BRIDGE</span></li>
          <li><strong>APP-16</strong> 1:1 문의 상세 (수정·사진 확대) <span class="rounded bg-sky-50 px-1 font-mono text-[0.74rem] font-bold text-sky-900">WEB</span></li>
          <li><strong>APP-17</strong> 공지사항 &amp; 4대 FAQ <span class="rounded bg-sky-50 px-1 font-mono text-[0.74rem] font-bold text-sky-900">WEB</span></li>
          <li><strong>APP-18</strong> 알림함 (호출·배정·연장 딥링크) <span class="rounded bg-amber-100 px-1 font-mono text-[0.74rem] font-bold text-amber-950">BRIDGE</span></li>
          <li><strong>APP-19</strong> 언어 · OS 푸시 · 약관 · 로그아웃/탈퇴 <span class="rounded bg-amber-100 px-1 font-mono text-[0.74rem] font-bold text-amber-950">BRIDGE</span></li>
        </ul>
      </Flex>
    </Grid>

    <!-- 4. Native vs Web 아키텍처 구분 요약 바 -->
    <Flex
      align="bwc"
      gap="2"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border px-3 py-2 text-[0.84rem] transition', boxClass('4', 'border-violet-300 bg-violet-50/60')]"
      @click="toggle('4')"
    >
      <Flex align="sc" gap="1.5">
        <StoryboardPin description="4" :inline="false" />
        <span class="font-extrabold text-violet-950">네이티브 필수 6대 브릿지:</span>
      </Flex>
      <span class="text-violet-900">
        ① APNs/FCM 푸시·딥링크 · ② 오프라인 암호화 QR + 밝기최대/WakeLock · ③ CoreLocation/Mock GPS 방어 · ④ 소셜 Native SDK(Apple/Google/Kakao) · ⑤ PG 3DS2/카드앱 복귀 · ⑥ 카메라·HEIC→JPG &amp; Safe Area
      </span>
    </Flex>
  </Flex>
</template>

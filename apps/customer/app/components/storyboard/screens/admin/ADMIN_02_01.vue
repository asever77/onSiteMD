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
  <AdminShell active-menu="ADMIN-02" scope-mode="global">
  <Grid cols="0.9fr 1.4fr" gap="2.5" class="flex-1">
    <!-- 1. 좌측: 등록 행사 목록 & 노출 토글 -->
    <Flex
      dir="col"
      gap="1.5"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('1')]"
      @click="toggle('1')"
    >
      <Flex align="bwc">
        <Flex align="sc" gap="1">
          <StoryboardPin description="1" :inline="false" />
          <span class="text-[1rem] font-extrabold">등록 행사 목록</span>
        </Flex>
        <span class="rounded bg-gray-900 px-2 py-0.5 text-[0.82rem] font-bold text-white">+ 행사 복사</span>
      </Flex>
      <div class="rounded border-2 border-blue-600 bg-blue-50/50 p-2 text-[0.9rem]">
        <Flex align="bwc">
          <span class="font-bold">ATEEZ GLENDALE Day1</span>
          <span class="rounded-full bg-emerald-600 px-1.5 py-0.5 text-[0.78rem] font-bold text-white">노출 ON</span>
        </Flex>
        <div class="text-[0.82rem] text-gray-600">2025-08-11 · America/Phoenix · USD 9.2%</div>
      </div>
      <div class="rounded border border-gray-200 bg-gray-50 p-2 text-[0.9rem]">
        <Flex align="bwc">
          <span class="font-bold">SEOUL WINTER MD Day1</span>
          <span class="rounded-full bg-gray-300 px-1.5 py-0.5 text-[0.78rem] font-bold text-gray-700">미노출</span>
        </Flex>
        <div class="text-[0.82rem] text-gray-500">2026-12-20 · Asia/Seoul · KRW 10%</div>
      </div>
    </Flex>

    <!-- 우측: 행사 기본/GPS/세율 + GPS 개별 예외 탭 -->
    <Flex dir="col" gap="2">
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2.5 text-[0.9rem] transition', boxClass('2')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="font-bold">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span>행사 기본 설정 (배너 이미지 · 지역/기간/언어 · 아티스트 · 투입 인력)</span>
          </Flex>
          <span class="rounded-full bg-emerald-600 px-2 py-0.5 text-[0.72rem] font-bold text-white">프론트 노출 ON</span>
        </Flex>
        <!-- 프론트 노출 행사 이미지 (1:1) + 우측 4행 기본 정보 -->
        <Grid cols="0.85fr 1.65fr" gap="1.5" class="text-[0.78rem]">
          <Flex dir="col" align="cc" gap="1.5" class="rounded border border-dashed border-gray-400 bg-gray-100 p-2">
            <div class="flex h-20 w-20 items-center justify-center rounded bg-gray-800 text-center text-[0.74rem] font-bold text-white">
              1:1 행사<br>이미지
            </div>
            <span class="rounded border border-gray-400 bg-white px-2 py-0.5 text-[0.72rem] font-bold text-gray-800">이미지 등록 (1:1)</span>
          </Flex>
          <Flex dir="col" gap="1">
            <div class="rounded border border-gray-200 bg-gray-50 px-2 py-1">지역 · 단일 행사일(1일=1행사): <strong>US Glendale · 2025-08-11</strong> · 판매 <strong>10:00~19:30</strong> · 픽업 마감 <strong>20:00</strong></div>
            <div class="rounded border border-blue-200 bg-blue-50 px-2 py-1 font-bold text-blue-800">IANA 타임존: America/Phoenix ▾ · 기본/스태프 UI 언어: EN ▾</div>
            <div class="rounded border border-gray-200 bg-gray-50 px-2 py-1">행사 장소: <strong>Desert Diamond Arena</strong></div>
            <div class="rounded border border-gray-200 bg-gray-50 px-2 py-1">부스 위치 안내(KO/EN): <strong>현장결제 A게이트 / 픽업 B게이트</strong></div>
          </Flex>
        </Grid>
        <Flex align="bwc" class="rounded border border-violet-200 bg-violet-50/50 px-2 py-1 text-[0.78rem]">
          <Flex align="sc" gap="1">
            <span class="font-bold text-violet-900">참여 아티스트:</span>
            <span class="rounded bg-gray-900 px-1.5 py-0.5 font-bold text-white">ATEEZ ×</span>
            <span class="rounded bg-emerald-100 px-1.5 py-0.5 font-bold text-emerald-800">✓ 사전 등록 상품 14종 자동 불러옴</span>
          </Flex>
          <Flex align="sc" gap="1">
            <span class="rounded border border-violet-500 bg-violet-600 px-1.5 py-0.5 font-bold text-white">행사별 상품·초기재고 설정 (p.7)</span>
            <span class="rounded border border-dashed border-violet-400 bg-white px-1.5 py-0.5 font-semibold text-violet-700">+ 아티스트 추가</span>
          </Flex>
        </Flex>
        <Flex align="bwc" class="rounded border border-emerald-200 bg-emerald-50/50 px-2 py-1 text-[0.78rem]">
          <span><strong>투입 인력:</strong> 정직원 2명(홍길동·박지민) · 스태프 8명(staff01~08)</span>
          <span class="rounded bg-emerald-700 px-2 py-0.5 text-[0.74rem] font-bold text-white">투입 인력 설정 (p.7 팝업)</span>
        </Flex>
      </Flex>

      <Grid cols="2" gap="2">
        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 text-[0.88rem] transition', boxClass('3')]"
          @click="toggle('3')"
        >
          <Flex align="sc" gap="1" class="font-bold">
            <StoryboardPin description="3" :inline="false" />
            <span>결제 시 GPS 확인 (온라인 · 현장 공통)</span>
          </Flex>
          <div>공통 GPS 체크: <strong>ON</strong> · 반경 <strong>300m</strong></div>
          <div class="rounded bg-gray-100 px-2 py-1 text-gray-600">온라인·현장 동일 적용 · 좌표 33.5276 📍</div>
        </Flex>

        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 text-[0.88rem] transition', boxClass('4')]"
          @click="toggle('4')"
        >
          <Flex align="sc" gap="1" class="font-bold">
            <StoryboardPin description="4" :inline="false" />
            <span>통화 · 판매세율 · 타임슬롯</span>
          </Flex>
          <div>통화 <strong>USD $</strong> · <strong>판매세율 9.20% (별도)</strong></div>
          <div>[☑ 온라인 PG] [☑ 현장결제] · 타임슬롯(ADMIN-07)</div>
        </Flex>
      </Grid>

      <!-- 5. 개별 회원 GPS 예외 + 6. 사은품 증정 조건 설정 -->
      <Grid cols="2" gap="2" class="flex-1">
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 text-[0.84rem] transition', boxClass('5', 'border-amber-300 bg-amber-50/40')]"
          @click="toggle('5')"
        >
          <Flex align="bwc">
            <Flex align="sc" gap="1" class="font-extrabold text-amber-950">
              <StoryboardPin description="5" :inline="false" />
              <span>개별 GPS 예외 (Exemption)</span>
            </Flex>
            <span class="rounded bg-amber-200 px-1.5 py-0.5 text-[0.74rem] font-bold text-amber-900">방식 논의중</span>
          </Flex>
          <div class="rounded border border-dashed border-amber-300 bg-white px-2 py-1 text-[0.78rem]">
            <strong>[미정]</strong> 요청·승인 경로 팀 논의 후 확정 (TBD)
          </div>
          <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2 py-1 text-[0.78rem]">
            <span>fan@example.com → <strong>예외 ON</strong></span>
            <span class="rounded border border-red-300 px-1.5 py-0.5 font-bold text-red-600">해제</span>
          </Flex>
        </Flex>

        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 text-[0.84rem] transition', boxClass('6', 'border-sky-300 bg-sky-50/40')]"
          @click="toggle('6')"
        >
          <Flex align="bwc">
            <Flex align="sc" gap="1" class="font-extrabold text-sky-950">
              <StoryboardPin description="6" :inline="false" />
              <span>🎁 사은품 증정 조건 설정</span>
            </Flex>
            <span class="rounded bg-sky-600 px-1.5 py-0.5 text-[0.74rem] font-bold text-white">ON · + 구간 추가</span>
          </Flex>
          <div class="space-y-1 text-[0.78rem]">
            <Flex align="bwc" class="rounded border border-sky-200 bg-white px-2 py-1">
              <span>단일 주문 <strong>$50.00+ (세전 기준)</strong> → <strong class="text-sky-800">포토카드 1종</strong></span>
              <span class="rounded bg-sky-100 px-1.5 py-0.5 font-mono text-[0.72rem] font-bold text-sky-900">준비 200개</span>
            </Flex>
            <Flex align="bwc" class="rounded border border-sky-200 bg-white px-2 py-1">
              <span>단일 주문 <strong>$100.00+ (세전 기준)</strong> → <strong class="text-sky-800">에코백 1개</strong></span>
              <span class="rounded bg-sky-100 px-1.5 py-0.5 font-mono text-[0.72rem] font-bold text-sky-900">준비 50개</span>
            </Flex>
          </div>
          <div class="text-[0.72rem] text-sky-900">※ <strong>세전 상품 합계 기준</strong> · [☑ 수량 소진 시 자동 종료] · 스태프 `06-2` 체크리스트 원터치 지급 확인 (재고 조정 `ADMIN-04`)</div>
        </Flex>
      </Grid>
    </Flex>
  </Grid>
  </AdminShell>
</template>

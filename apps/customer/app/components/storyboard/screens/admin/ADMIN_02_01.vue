<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass } = useScreenPin()
</script>

<template>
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
        <Flex align="sc" gap="1.5" class="font-bold">
          <StoryboardPin description="2" :inline="false" />
          <span>행사 기본 · 참여 아티스트(단독/합동) · 현지 타임존</span>
        </Flex>
        <Grid cols="2" gap="1.5">
          <div class="rounded border border-gray-200 bg-gray-50 px-2 py-1">행사일: 2025-08-11 (현지 당일 오픈)</div>
          <div class="rounded border border-blue-200 bg-blue-50 px-2 py-1 font-bold text-blue-800">IANA: America/Phoenix ▾</div>
        </Grid>
        <Flex align="bwc" class="rounded border border-violet-200 bg-violet-50/50 px-2 py-1 text-[0.84rem]">
          <Flex align="sc" gap="1">
            <span class="font-bold text-violet-900">참여 아티스트(다중):</span>
            <span class="rounded bg-gray-900 px-1.5 py-0.5 font-bold text-white">ATEEZ ×</span>
            <span class="rounded border border-dashed border-violet-400 bg-white px-1.5 py-0.5 font-semibold text-violet-700">+ 아티스트 추가(합동 시)</span>
          </Flex>
          <span class="text-[0.78rem] text-gray-500">마스터 연동</span>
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
            <span>온라인결제 GPS 확인</span>
          </Flex>
          <div>온라인 전용 GPS: <strong>ON</strong> · 반경 <strong>300m</strong></div>
          <div class="rounded bg-gray-100 px-2 py-1 text-gray-500">현장결제는 GPS 무관 · 좌표 33.5276 📍</div>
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
            <span>통화 · 판매세율 · 마감</span>
          </Flex>
          <div>통화 <strong>USD $</strong> · <strong>판매세율 9.20% (별도)</strong></div>
          <div>[☑ 온라인 PG] [☑ 현장결제] · 마감 20:00</div>
        </Flex>
      </Grid>

      <!-- 5. 개별 회원 GPS 예외 탭 (Exemption GPS) -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.9rem] transition', boxClass('5', 'border-amber-300 bg-amber-50/40')]"
        @click="toggle('5')"
      >
        <Flex align="bwc">
          <Flex align="sc" gap="1.5" class="font-extrabold text-amber-950">
            <StoryboardPin description="5" :inline="false" />
            <span>개별 회원 GPS 예외 관리 (Exemption GPS)</span>
          </Flex>
          <span class="rounded bg-amber-200 px-1.5 py-0.5 text-[0.8rem] font-bold text-amber-900">요청 방식 논의 필요</span>
        </Flex>
        <Flex align="bwc" class="rounded border border-dashed border-amber-300 bg-white px-2 py-1">
          <span><strong>[요청·승인 방식 미정]</strong> 고객 요청 경로(QR / 수동 등) 팀 논의 후 확정</span>
          <span class="rounded bg-amber-100 px-2 py-0.5 text-[0.8rem] font-bold text-amber-900">TBD</span>
        </Flex>
        <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2 py-1">
          <span>이메일 수동 등록: fan@example.com → <strong>예외 적용 중</strong></span>
          <span class="rounded border border-red-300 px-2 py-0.5 text-[0.82rem] font-bold text-red-600">GPS 재적용(해제)</span>
        </Flex>
      </Flex>
    </Flex>
  </Grid>
</template>

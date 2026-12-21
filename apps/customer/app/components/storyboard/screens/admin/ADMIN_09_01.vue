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
  <AdminShell active-menu="ADMIN-09" scope-mode="global">
  <Flex dir="col" gap="2" class="flex-1">
    <!-- 1. 2개 계정 탭 & 행사 종료 일괄 제어 -->
    <Flex
      align="bwc"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border px-3 py-2 text-[0.88rem] font-bold transition', boxClass('1')]"
      @click="toggle('1')"
    >
      <Flex align="sc" gap="1.5">
        <StoryboardPin description="1" :inline="false" />
        <span class="rounded bg-gray-100 px-2.5 py-0.5 text-gray-700">회사 정직원(운영진) 기본 등록</span>
        <span class="rounded bg-blue-600 px-2.5 py-0.5 text-white">행사별 현장 스태프 배정 · 근무시간</span>
        <span class="rounded-full bg-red-600 px-2 py-0.5 text-[0.76rem] text-white">비번 초기화 요청 1</span>
      </Flex>
      <Flex gap="1.5" class="text-[0.78rem]">
        <span class="rounded bg-gray-900 px-2 py-0.5 text-white">+ 스태프 추가/배정</span>
        <span class="rounded border border-red-300 bg-red-50 px-2 py-0.5 text-red-700">행사 종료 일괄 리셋 (이력 스냅샷 보존)</span>
      </Flex>
    </Flex>

    <!-- 2. 고정 슬롯 스태프(이름·휴대폰·비번) & 실시간 근무시간 체크 -->
    <Flex
      dir="col"
      gap="1.5"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border p-2.5 text-[0.84rem] transition', boxClass('2', 'border-emerald-300 bg-emerald-50/30')]"
      @click="toggle('2')"
    >
      <Flex align="bwc" class="font-extrabold text-emerald-950">
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="2" :inline="false" />
          <span>고정 슬롯 스태프(`staff01...`) · 비상 연락처 &amp; 근무시간 체크</span>
        </Flex>
        <Flex gap="1.5" class="text-[0.78rem]">
          <span class="rounded bg-white px-2 py-0.5 border border-gray-300 text-gray-700">비번: 직접지정 / 본인요청</span>
          <span class="rounded bg-emerald-600 px-2 py-0.5 text-white">근무시간 CSV ↓</span>
        </Flex>
      </Flex>

      <div class="space-y-1">
        <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2.5 py-1.5">
          <Flex align="sc" gap="1.5">
            <span class="font-mono font-black text-gray-900">staff01</span>
            <span class="font-bold">John D.</span>
            <span class="text-gray-500">+1 602-***-5678</span>
            <span class="rounded bg-sky-100 px-1.5 py-0.5 text-[0.7rem] font-bold text-sky-900">🌐 EN</span>
            <span class="rounded bg-orange-100 px-1.5 py-0.5 text-[0.72rem] font-bold text-orange-900">현장 결제 스태프</span>
          </Flex>
          <Flex align="sc" gap="1.5">
            <span class="rounded bg-emerald-100 px-2 py-0.5 text-[0.74rem] font-bold text-emerald-800">🟢 근무중 (09:00~ · 5h 12m)</span>
            <span class="rounded border border-gray-300 px-1.5 py-0.5 text-[0.74rem] font-bold">비번 지정</span>
          </Flex>
        </Flex>

        <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2.5 py-1.5">
          <Flex align="sc" gap="1.5">
            <span class="font-mono font-black text-gray-900">staff02</span>
            <span class="font-bold">Sarah K.</span>
            <span class="text-gray-500">+1 602-***-5432</span>
            <span class="rounded bg-sky-100 px-1.5 py-0.5 text-[0.7rem] font-bold text-sky-900">🌐 EN</span>
            <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[0.72rem] font-bold text-emerald-900">QR 픽업 스태프</span>
          </Flex>
          <Flex align="sc" gap="1.5">
            <span class="rounded bg-gray-100 px-2 py-0.5 text-[0.74rem] font-bold text-gray-700">⚪ 퇴근 (09:00~14:30 · 5h 30m)</span>
            <span class="rounded border border-red-300 bg-red-50 px-1.5 py-0.5 text-[0.74rem] font-bold text-red-700">초기화 요청 → 임시비번 발급</span>
          </Flex>
        </Flex>
      </div>
      <div class="rounded bg-white/80 px-2 py-1 text-[0.72rem] text-emerald-950">
        ※ <strong>이력 스냅샷 보존</strong>: 행사 종료 후 `staff01` 슬롯을 다음 도시 인력으로 리셋해도 과거 근무시간 CSV 및 감사 로그에는 당시 담당자 이름이 영구 보존됩니다.
      </div>
    </Flex>

    <!-- 3. 원클릭 프리셋 6종 & 메뉴/현장 세부탭 ACL 매트릭스 -->
    <Flex
      dir="col"
      gap="1.5"
      role="button"
      tabindex="0"
      :class="['flex-1 cursor-pointer rounded-lg border p-2.5 text-[0.85rem] transition', boxClass('3')]"
      @click="toggle('3')"
    >
      <Flex align="bwc" class="font-extrabold">
        <Flex align="sc" gap="1.5">
          <StoryboardPin description="3" :inline="false" />
          <span>권한 프리셋 (6종) · 메뉴 &amp; ADMIN-06 세부탭 ACL 매트릭스</span>
        </Flex>
        <span class="rounded bg-gray-100 px-2 py-0.5 text-[0.78rem]">담당 행사 Scope: Glendale Day1~2</span>
      </Flex>
      <Flex wrap gap="1" class="text-[0.78rem] font-semibold">
        <span class="rounded bg-gray-100 px-2 py-0.5">운영 관리자 (담당행사 스태프 관리)</span>
        <span class="rounded bg-gray-100 px-2 py-0.5">CS·정산 관리자</span>
        <span class="rounded bg-gray-100 px-2 py-0.5">조회 전용</span>
        <span class="rounded bg-orange-100 px-2 py-0.5 text-orange-900">현장 결제 스태프</span>
        <span class="rounded bg-emerald-100 px-2 py-0.5 text-emerald-900">현장 QR 픽업 스태프</span>
        <span class="rounded bg-blue-600 px-2 py-0.5 text-white">현장 CS·교환 스태프</span>
      </Flex>
      <Grid cols="2" gap="2">
        <div class="space-y-0.5 rounded bg-gray-50 p-2">
          <div class="font-bold text-gray-700">백오피스 메뉴 (`ADMIN-01~11`)</div>
          <div>ADMIN-01 대시보드: <strong>미노출</strong> / 조회 / 편집</div>
          <div>ADMIN-04 3분할 재고: 미노출 / <strong>조회</strong> / 편집</div>
          <div>ADMIN-09 스태프 관리: <strong>운영관리자(담당행사)</strong></div>
        </div>
        <div class="space-y-0.5 rounded border border-blue-200 bg-blue-50/50 p-2">
          <div class="font-bold text-blue-900">현장 작업 (`ADMIN-06` 세부 권한)</div>
          <div>[ ] ① 현장결제 · [☑] ② QR 즉석 픽업</div>
          <div><strong>[☑] ③ 현장 교환 실행</strong> · <strong>[ ] ③ 현장 환불 실행</strong></div>
          <div><strong>[☑] 현장 GPS 예외 처리 (방식 논의중)</strong></div>
        </div>
      </Grid>
    </Flex>
  </Flex>
  </AdminShell>
</template>

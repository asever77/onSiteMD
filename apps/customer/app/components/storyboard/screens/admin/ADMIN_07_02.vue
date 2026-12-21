<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import AdminShell from '../../chrome/AdminShell.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass } = useScreenPin()
</script>

<template>
  <AdminShell active-menu="ADMIN-07">
    <Flex dir="col" gap="2" class="flex-1">
      <!-- 1. 3개 하위 탭 헤더 -->
      <Flex
        align="bwc"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border px-2.5 py-1.5 text-[0.84rem] font-bold transition', boxClass('1')]"
        @click="toggle('1')"
      >
        <Flex align="sc" gap="2.5">
          <StoryboardPin description="1" :inline="false" />
          <span class="pb-0.5 text-gray-500">① 교환 타임슬롯 &amp; 순번 푸시</span>
          <span class="border-b-2 border-red-600 pb-0.5 font-extrabold text-red-700">② 긴급 배너 &amp; 전체 푸시</span>
          <span class="border-b-2 border-gray-900 pb-0.5 font-extrabold text-gray-900">③ 일반 공지 &amp; 4대 FAQ</span>
        </Flex>
        <span class="rounded bg-blue-50 px-2 py-0.5 text-[0.74rem] text-blue-800">프론트 APP-03 배너 · APP-17 공지/FAQ 실시간 연동</span>
      </Flex>

      <!-- 2. 상단: ② 긴급 공지 배너 ON/OFF & 전체 푸시 동시 발송 -->
      <Flex
        dir="col"
        gap="1.5"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border-2 p-2.5 text-[0.8rem] transition', boxClass('2', 'border-red-300 bg-red-50/30')]"
        @click="toggle('2')"
      >
        <Flex align="bwc" class="font-extrabold text-red-950">
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="2" :inline="false" />
            <span>② 긴급 공지 배너 (`APP-03` 상단 고정 · `URGENT_NOTICE_UPDATED`) &amp; 전체 푸시</span>
          </Flex>
          <Flex align="sc" gap="1.5" class="text-[0.72rem]">
            <span class="rounded-full bg-red-600 px-2 py-0.5 font-bold text-white">긴급 배너 ON</span>
            <span class="rounded border border-gray-400 bg-white px-2 py-0.5 font-bold text-gray-800">배너만 저장 (푸시 미발송)</span>
            <span :class="['rounded border px-2 py-0.5 font-bold', darkBoxClass('2')]">저장 + 전체 푸시 발송</span>
          </Flex>
        </Flex>

        <!-- 자주 쓰는 국/영 긴급 문구 프리셋 4종 -->
        <Flex align="sc" wrap gap="1" class="text-[0.7rem] font-bold">
          <span class="text-gray-600">국/영 프리셋:</span>
          <span class="rounded border border-red-200 bg-white px-1.5 py-0.5 text-red-800">⚡ 품절 안내</span>
          <span class="rounded border border-red-200 bg-white px-1.5 py-0.5 text-red-800">🚧 게이트 혼잡</span>
          <span class="rounded border border-red-200 bg-white px-1.5 py-0.5 text-red-800">⏰ 마감 30분 연장</span>
          <span class="rounded border border-red-200 bg-white px-1.5 py-0.5 text-red-800">📢 타임 호출</span>
        </Flex>

        <Grid cols="2" gap="2" class="text-[0.75rem]">
          <div class="rounded border border-red-200 bg-white p-2">
            <div class="font-bold text-gray-700">국문 (`KO`) 긴급 배너</div>
            <div class="mt-0.5 text-gray-800">[긴급] Tour T-Shirt (M) 현장 품절 안내 및 B게이트 픽업 대기열 확장 운영 중입니다.</div>
          </div>
          <div class="rounded border border-red-200 bg-white p-2">
            <div class="font-bold text-gray-700">영문 (`EN`) Urgent Banner</div>
            <div class="mt-0.5 text-gray-800">[URGENT] Tour T-Shirt (M) is SOLD OUT. Gate B pickup lane has been expanded.</div>
          </div>
        </Grid>

        <Flex align="bwc" class="text-[0.73rem] font-semibold text-gray-700">
          <span>[ ] 게시 시 전체 FCM 푸시 발송 <strong>(수정 시 기본 해제 · 오타 중복 발송 방지)</strong> — ◉ 전체 결제 (412명) ○ 미수령 (144명)</span>
          <span class="text-red-700">※ OFF 시 즉시 소멸</span>
        </Flex>
      </Flex>

      <!-- 하단 2단: 3. 일반 공지사항 CRUD + 4. 4대 카테고리 FAQ CRUD & 드래그 정렬 -->
      <Grid cols="1fr 1.15fr" gap="2.5" class="flex-1">
        <!-- 3. 일반 공지사항 관리 -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 text-[0.78rem] transition', boxClass('3')]"
          @click="toggle('3')"
        >
          <Flex align="bwc" class="border-b border-gray-200 pb-1 font-extrabold text-gray-900">
            <Flex align="sc" gap="1">
              <StoryboardPin description="3" :inline="false" />
              <span>③-A 일반 공지사항 관리 (`APP-17` 공지 탭)</span>
            </Flex>
            <span class="rounded bg-gray-900 px-2 py-0.5 text-[0.72rem] text-white">+ 공지 등록</span>
          </Flex>

          <div class="space-y-1.5 text-[0.75rem]">
            <Flex align="bwc" class="rounded border border-blue-200 bg-blue-50/40 px-2.5 py-1.5">
              <div>
                <div class="font-extrabold text-gray-900"><span class="text-blue-700">[고정]</span> 당일 현장 픽업 및 응원봉 페어링 안내</div>
                <div class="text-[0.7rem] text-gray-500">KO / EN 등록됨 · 2025-08-11 09:00</div>
              </div>
              <Flex align="sc" gap="1" class="text-[0.7rem] font-bold">
                <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800">노출 ON</span>
                <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5">수정</span>
              </Flex>
            </Flex>

            <Flex align="bwc" class="rounded border border-gray-200 bg-white px-2.5 py-1.5">
              <div>
                <div class="font-bold text-gray-800">현장결제 타임슬롯 미결제 자동취소 안내</div>
                <div class="text-[0.7rem] text-gray-500">KO / EN 등록됨 · 2025-08-10 18:00</div>
              </div>
              <Flex align="sc" gap="1" class="text-[0.7rem] font-bold">
                <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800">노출 ON</span>
                <span class="rounded border border-gray-300 bg-white px-1.5 py-0.5">수정</span>
              </Flex>
            </Flex>
          </div>
        </Flex>

        <!-- 4. 4대 카테고리 국/영 FAQ 관리 & 드래그 정렬 -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 text-[0.78rem] transition', boxClass('4')]"
          @click="toggle('4')"
        >
          <Flex align="bwc" class="border-b border-gray-200 pb-1 font-extrabold text-gray-900">
            <Flex align="sc" gap="1">
              <StoryboardPin description="4" :inline="false" />
              <span>③-B 4대 카테고리 FAQ 관리 (`APP-17` FAQ 탭)</span>
            </Flex>
            <span class="rounded bg-blue-600 px-2 py-0.5 text-[0.72rem] text-white">+ FAQ 추가</span>
          </Flex>

          <Flex wrap gap="1" class="text-[0.72rem] font-bold">
            <span class="rounded bg-gray-900 px-2 py-0.5 text-white">전체 (12)</span>
            <span class="rounded bg-blue-50 px-2 py-0.5 text-blue-800">행사/GPS</span>
            <span class="rounded bg-orange-50 px-2 py-0.5 text-orange-800">온라인·현장결제</span>
            <span class="rounded bg-emerald-50 px-2 py-0.5 text-emerald-800">현장픽업</span>
            <span class="rounded bg-purple-50 px-2 py-0.5 text-purple-800">교환/환불</span>
          </Flex>

          <div class="space-y-1 text-[0.74rem]">
            <Flex align="bwc" class="rounded border border-gray-200 bg-gray-50 px-2 py-1">
              <span><strong>☰ [행사/GPS]</strong> Q. 행사장 안에서 GPS가 인식되지 않아요.</span>
              <span class="text-[0.7rem] text-gray-500">KO/EN · 수정</span>
            </Flex>
            <Flex align="bwc" class="rounded border border-gray-200 bg-gray-50 px-2 py-1">
              <span><strong>☰ [온라인·현장결제]</strong> Q. 배정 교환 시간이 지나면 자동 취소되나요?</span>
              <span class="text-[0.7rem] text-gray-500">KO/EN · 수정</span>
            </Flex>
            <Flex align="bwc" class="rounded border border-gray-200 bg-gray-50 px-2 py-1">
              <span><strong>☰ [교환/환불]</strong> Q. 수령 완료 후 사이즈 교환이나 환불이 가능한가요?</span>
              <span class="text-[0.7rem] text-gray-500">KO/EN · 수정</span>
            </Flex>
          </div>
        </Flex>
      </Grid>
    </Flex>
  </AdminShell>
</template>

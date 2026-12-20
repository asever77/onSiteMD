<script setup lang="ts">
import { Flex } from '~/components/common/Layout'

const props = withDefaults(
  defineProps<{
    activeMenu:
      | 'ADMIN-01-GLOBAL'
      | 'ADMIN-01'
      | 'ADMIN-02'
      | 'ADMIN-03'
      | 'ADMIN-04'
      | 'ADMIN-05'
      | 'ADMIN-06'
      | 'ADMIN-06-ONSITE'
      | 'ADMIN-06-PICKUP'
      | 'ADMIN-07'
      | 'ADMIN-08'
      | 'ADMIN-09'
      | 'ADMIN-10'
      | 'ADMIN-11'
    scopeMode?: 'global' | 'event'
    roleLabel?: string
    showStaffSwitch?: boolean
  }>(),
  {
    scopeMode: 'event',
    roleLabel: '운영관리자 홍길동',
    showStaffSwitch: false,
  },
)

const globalMenus: Array<{ id: typeof props.activeMenu; label: string }> = [
  { id: 'ADMIN-01-GLOBAL', label: '🌐 전체 대시보드' },
  { id: 'ADMIN-02', label: '02 행사 목록·등록' },
  { id: 'ADMIN-03', label: '03 상품 마스터' },
  { id: 'ADMIN-08', label: '08 전체 회원' },
  { id: 'ADMIN-09', label: '09 정직원·스태프' },
  { id: 'ADMIN-11', label: '11 약관·규정' },
]

const eventMenus: Array<{ id: typeof props.activeMenu; label: string; staffOnly?: boolean }> = [
  { id: 'ADMIN-01', label: '01 행사 대시보드' },
  { id: 'ADMIN-04', label: '04 3분할 재고' },
  { id: 'ADMIN-05', label: '05 주문·정산' },
  { id: 'ADMIN-06-ONSITE', label: '06-1 💳 현장결제', staffOnly: true },
  { id: 'ADMIN-06-PICKUP', label: '06-2 📷 픽업 QR 스캔', staffOnly: true },
  { id: 'ADMIN-07', label: '07 푸시·공지' },
  { id: 'ADMIN-10', label: '10 1:1 문의' },
]
</script>

<template>
  <Flex dir="col" class="flex-1 overflow-hidden rounded-xl border-2 border-gray-800 bg-white shadow-sm">
    <!-- 공용 상단 헤더 (전체 행사 ↔ 개별 행사 전환기) -->
    <Flex align="bwc" gap="2" class="border-b border-gray-800 bg-gray-900 px-3 py-1.5 text-[0.8rem] text-white">
      <Flex align="sc" gap="2" class="min-w-0">
        <span class="shrink-0 font-black tracking-tight text-emerald-300">ON-SITE MD</span>

        <template v-if="scopeMode === 'global'">
          <span class="rounded bg-blue-600 px-2 py-0.5 font-extrabold text-white">
            🌐 전체 행사 (통합 보기) ▾
          </span>
          <span class="rounded bg-white/15 px-1.5 py-0.5 text-[0.74rem] font-semibold text-gray-200">
            기간 · 지역 · 행사별 통합 관제
          </span>
        </template>
        <template v-else>
          <span class="rounded bg-white/15 px-2 py-0.5 font-bold text-white">
            🎪 2025 ATEEZ GLENDALE · 08.11 ▾
          </span>
          <span class="rounded bg-blue-600/80 px-1.5 py-0.5 text-[0.72rem] font-bold">USD $ 🔒 · 9.2% · EN</span>
          <span class="text-[0.72rem] text-gray-300">America/Phoenix</span>
        </template>
      </Flex>

      <Flex align="sc" gap="1.5" class="shrink-0 text-[0.74rem] font-bold">
        <span
          v-if="showStaffSwitch"
          class="rounded border border-emerald-400 bg-emerald-900/60 px-2 py-0.5 text-emerald-200"
        >
          staff01 김민수 ▾ 교대
        </span>
        <span v-else class="rounded bg-white/10 px-2 py-0.5 text-gray-200">
          {{ roleLabel }}
        </span>
        <span class="rounded border border-gray-600 px-1.5 py-0.5 text-gray-300">로그아웃</span>
      </Flex>
    </Flex>

    <!-- 하단 2단: 좌측 2구역 공용 LNB 메뉴 + 우측 본문 -->
    <Flex class="min-h-0 flex-1">
      <Flex
        dir="col"
        gap="1"
        class="w-[10.2rem] shrink-0 border-r border-gray-200 bg-gray-50 p-2 text-[0.75rem]"
      >
        <div class="px-1.5 text-[0.68rem] font-extrabold tracking-wider text-blue-700 uppercase">
          전사 공용 (Global)
        </div>
        <div class="space-y-0.5">
          <div
            v-for="item in globalMenus"
            :key="item.id"
            :class="[
              'rounded px-2 py-0.5 font-bold transition',
              item.id === activeMenu ? 'bg-blue-600 text-white shadow-xs' : 'text-gray-600',
            ]"
          >
            {{ item.label }}
          </div>
        </div>

        <div class="mt-1 border-t border-gray-200 pt-1.5 px-1.5 text-[0.68rem] font-extrabold tracking-wider text-emerald-700 uppercase">
          선택 행사 (Event)
        </div>
        <div class="space-y-0.5">
          <div
            v-for="item in eventMenus"
            :key="item.id"
            :class="[
              'rounded px-2 py-0.5 font-bold transition',
              item.id === activeMenu
                ? 'bg-gray-900 text-white shadow-xs'
                : item.staffOnly
                  ? 'bg-emerald-50/70 text-emerald-800'
                  : 'text-gray-600',
            ]"
          >
            {{ item.label }}
          </div>
        </div>

        <div class="mt-auto rounded border border-dashed border-gray-300 bg-white px-1.5 py-1 text-[0.66rem] leading-tight text-gray-500">
          행사 선택 시 해당 행사 대시보드·메뉴 자동 전환
        </div>
      </Flex>

      <!-- 각 화면 본문 -->
      <Flex dir="col" class="min-w-0 flex-1 overflow-auto p-2.5">
        <slot />
      </Flex>
    </Flex>
  </Flex>
</template>

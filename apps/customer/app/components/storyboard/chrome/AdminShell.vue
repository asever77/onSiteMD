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
      | 'ADMIN-06-EXCHANGE'
      | 'ADMIN-06-MOBILE'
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

type MenuAudience = 'master' | 'operator' | 'staff' | 'staffOptional'

const globalMenus: Array<{ id: typeof props.activeMenu; label: string; audience: MenuAudience }> = [
  { id: 'ADMIN-01-GLOBAL', label: '🌐 전체 대시보드', audience: 'operator' },
  { id: 'ADMIN-02', label: '02 행사 목록·등록', audience: 'operator' },
  { id: 'ADMIN-03', label: '03 상품 마스터', audience: 'operator' },
  { id: 'ADMIN-08', label: '08 전체 회원', audience: 'operator' },
  { id: 'ADMIN-09', label: '09 정직원·스태프', audience: 'operator' },
  { id: 'ADMIN-11', label: '11 약관·규정', audience: 'master' },
]

const eventMenus: Array<{ id: typeof props.activeMenu; label: string; audience: MenuAudience }> = [
  { id: 'ADMIN-01', label: '01 행사 대시보드', audience: 'operator' },
  { id: 'ADMIN-04', label: '04 3분할 재고', audience: 'operator' },
  { id: 'ADMIN-05', label: '05 주문·정산', audience: 'operator' },
  { id: 'ADMIN-06-ONSITE', label: '06-1 💳 현장결제', audience: 'staff' },
  { id: 'ADMIN-06-PICKUP', label: '06-2 📷 픽업 QR', audience: 'staff' },
  { id: 'ADMIN-06-EXCHANGE', label: '06-3 🔄 교환·환불', audience: 'staffOptional' },
  { id: 'ADMIN-07', label: '07 푸시·공지', audience: 'operator' },
  { id: 'ADMIN-10', label: '10 1:1 문의', audience: 'operator' },
]

function audienceTag(audience: MenuAudience) {
  if (audience === 'master') return { text: '마스터', cls: 'bg-purple-100 text-purple-800' }
  if (audience === 'staff') return { text: '스태프', cls: 'bg-emerald-600 text-white' }
  if (audience === 'staffOptional') return { text: '선택', cls: 'bg-amber-500 text-white' }
  return { text: '운영', cls: 'bg-gray-200 text-gray-600' }
}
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
          <span class="rounded bg-blue-600/80 px-1.5 py-0.5 text-[0.72rem] font-bold">USD $ 🔒 · 9.2%</span>
          <span class="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[0.7rem] font-bold text-amber-300">
            🕒 현지 11:42 (MST)
          </span>
        </template>
      </Flex>

      <Flex align="sc" gap="1.5" class="shrink-0 text-[0.72rem] font-bold">
        <span class="rounded bg-emerald-950/90 px-1.5 py-0.5 text-[0.68rem] text-emerald-300">
          ● ONLINE
        </span>
        <span class="rounded border border-sky-400/60 bg-sky-900/50 px-1.5 py-0.5 text-[0.68rem] text-sky-200">
          🌐 {{ showStaffSwitch ? 'EN / KO' : 'KO / EN' }}
        </span>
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
        class="w-[11.2rem] shrink-0 border-r border-gray-200 bg-gray-50 p-2 text-[0.72rem]"
      >
        <div
          v-if="showStaffSwitch"
          class="rounded border border-emerald-400 bg-emerald-50 px-1.5 py-1 text-[0.65rem] font-extrabold leading-tight text-emerald-900"
        >
          📱 스태프 로그인 시<br>06-1·06-2 기본 (06-3 선택)
        </div>

        <div class="px-1 text-[0.65rem] font-extrabold tracking-wider text-blue-700 uppercase">
          전사 공용 (운영자)
        </div>
        <div class="space-y-0.5">
          <Flex
            v-for="item in globalMenus"
            :key="item.id"
            align="bwc"
            gap="1"
            :class="[
              'rounded px-1.5 py-0.5 font-bold transition',
              item.id === activeMenu
                ? 'bg-blue-600 text-white shadow-xs'
                : showStaffSwitch
                  ? 'text-gray-400 opacity-45'
                  : 'text-gray-600',
            ]"
          >
            <span class="truncate">{{ item.label }}</span>
            <span
              :class="[
                'shrink-0 rounded px-1 py-[1px] text-[0.58rem] font-extrabold',
                item.id === activeMenu ? 'bg-white/20 text-white' : audienceTag(item.audience).cls,
              ]"
            >
              {{ audienceTag(item.audience).text }}
            </span>
          </Flex>
        </div>

        <div class="mt-1 border-t border-gray-200 px-1 pt-1.5 text-[0.65rem] font-extrabold tracking-wider text-emerald-700 uppercase">
          선택 행사 (Event)
        </div>
        <div class="space-y-0.5">
          <Flex
            v-for="item in eventMenus"
            :key="item.id"
            align="bwc"
            gap="1"
            :class="[
              'rounded px-1.5 py-0.5 font-bold transition',
              item.id === activeMenu
                ? 'bg-gray-900 text-white shadow-xs'
                : item.audience === 'staff'
                  ? 'border border-emerald-300 bg-emerald-50 text-emerald-900'
                  : item.audience === 'staffOptional'
                    ? 'border border-amber-300 bg-amber-50 text-amber-900'
                    : showStaffSwitch
                      ? 'text-gray-400 opacity-45'
                      : 'text-gray-600',
            ]"
          >
            <span class="truncate">{{ item.label }}</span>
            <span
              :class="[
                'shrink-0 rounded px-1 py-[1px] text-[0.58rem] font-extrabold',
                item.id === activeMenu
                  ? item.audience === 'staffOptional'
                    ? 'bg-amber-500 text-white'
                    : 'bg-emerald-500 text-white'
                  : audienceTag(item.audience).cls,
              ]"
            >
              {{ audienceTag(item.audience).text }}
            </span>
          </Flex>
        </div>

        <div class="mt-auto space-y-1 rounded border border-dashed border-gray-300 bg-white px-1.5 py-1 text-[0.61rem] leading-tight text-gray-600">
          <div class="font-extrabold text-gray-800">메뉴 권한 구분 (p.2 상세)</div>
          <div class="flex flex-wrap gap-1">
            <span class="rounded bg-purple-100 px-1 font-bold text-purple-800">마스터</span>
            <span class="rounded bg-gray-200 px-1 font-bold text-gray-700">운영</span>
            <span class="rounded bg-emerald-600 px-1 font-bold text-white">스태프</span>
            <span class="rounded bg-amber-500 px-1 font-bold text-white">선택</span>
          </div>
          <div class="text-gray-500">스태프: 06-1·06-2 기본 / 06-3 선택</div>
        </div>
      </Flex>

      <!-- 각 화면 본문 -->
      <Flex dir="col" class="min-w-0 flex-1 overflow-auto p-2.5">
        <slot />
      </Flex>
    </Flex>
  </Flex>
</template>

<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass } = useScreenPin()

interface MenuRow {
  scope: '전사' | '행사'
  id: string
  name: string
  desc: string
  master: string
  admin: string
  staffDefault: '기본 노출' | '숨김'
  staffOptional: string
  highlight?: 'staff' | 'review'
}

const menuRows: MenuRow[] = [
  {
    scope: '전사',
    id: 'ADMIN-01-1',
    name: '🌐 전체 대시보드',
    desc: '기간·지역·3통화별 전사 매출 및 행사별 운영 현황 통합 관제',
    master: '전체',
    admin: '노출(권한별)',
    staffDefault: '숨김',
    staffOptional: '—',
  },
  {
    scope: '전사',
    id: 'ADMIN-02',
    name: '02 행사 목록·등록',
    desc: '행사 6대 기본설정 · 선택 노출(ON/OFF) · 공통 GPS · 세율 · 사은품 조건',
    master: '전체',
    admin: '운영 편집',
    staffDefault: '숨김',
    staffOptional: '—',
  },
  {
    scope: '전사',
    id: 'ADMIN-03',
    name: '03 상품 마스터',
    desc: '1차 아티스트 · 2차 공용 굿즈 카테고리 및 통화별 상품 마스터 등록',
    master: '전체',
    admin: '운영 편집',
    staffDefault: '숨김',
    staffOptional: '—',
  },
  {
    scope: '전사',
    id: 'ADMIN-08',
    name: '08 전체 회원',
    desc: '필수 3종 회원 조회(마스킹) · 어뷰징 정지 · GPS 예외 · 구매 이력',
    master: '전체',
    admin: 'CS·운영',
    staffDefault: '숨김',
    staffOptional: '—',
  },
  {
    scope: '전사',
    id: 'ADMIN-09',
    name: '09 정직원·스태프',
    desc: '운영진 기본 등록 · 고정 스태프(staff01...) 배정 · 근무시간 · 권한 ACL',
    master: '전체',
    admin: '담당 스태프만',
    staffDefault: '숨김',
    staffOptional: '—',
  },
  {
    scope: '전사',
    id: 'ADMIN-11',
    name: '11 약관·규정',
    desc: '약관·규정 국/영 CMS + 당일 현장 작업 감사 로그(audit_logs) 간이 조회/CSV',
    master: '마스터 전용',
    admin: '조회/숨김',
    staffDefault: '숨김',
    staffOptional: '—',
  },
  {
    scope: '행사',
    id: 'ADMIN-01-2',
    name: '01 행사 대시보드',
    desc: '선택 행사 현지시 기준 매출 · 실시간 재고 · 타임슬롯 · 사은품/스태프 현황',
    master: '전체',
    admin: '노출',
    staffDefault: '숨김',
    staffOptional: '—',
  },
  {
    scope: '행사',
    id: 'ADMIN-04',
    name: '04 3분할 재고',
    desc: '판매·보류·불량 3분할 재고 관리 · Hold↔Sale 전환 · 원클릭 SOLD OUT',
    master: '전체',
    admin: '운영 편집',
    staffDefault: '숨김',
    staffOptional: '조회 전용 (검토)',
    highlight: 'review',
  },
  {
    scope: '행사',
    id: 'ADMIN-05',
    name: '05 주문·정산',
    desc: '전체 주문 조회 · [환불]/[교환] 2탭 · 미수령 마감 · 세금 포함 정산 엑셀',
    master: '전체',
    admin: '운영·CS·정산',
    staffDefault: '숨김',
    staffOptional: '—',
  },
  {
    scope: '행사',
    id: 'ADMIN-06-1',
    name: '06-1 💳 현장결제',
    desc: '현장결제 코드(숫자패드/바코드) · 카드/현금 구분 · POS 확정 및 QR 생성',
    master: '전체',
    admin: '노출',
    staffDefault: '기본 노출',
    staffOptional: '결제 스태프 기본',
    highlight: 'staff',
  },
  {
    scope: '행사',
    id: 'ADMIN-06-2',
    name: '06-2 📷 픽업 QR 스캔',
    desc: '카메라 QR 스캔(잠금해제) · 썸네일/1개=1행 불량·옵션 · 사은품 1기기 체크',
    master: '전체',
    admin: '노출',
    staffDefault: '기본 노출',
    staffOptional: '픽업 스태프 기본',
    highlight: 'staff',
  },
  {
    scope: '행사',
    id: 'ADMIN-06-3',
    name: '06-3 🔄 사후 교환·환불',
    desc: '수령 후 재방문 교환 · 불량(재고0) 1건 부분환불 · 현장결제 POS 환불',
    master: '전체',
    admin: '운영·CS',
    staffDefault: '숨김',
    staffOptional: '선임/CS 선택 (검토)',
    highlight: 'review',
  },
  {
    scope: '행사',
    id: 'ADMIN-07',
    name: '07 타임슬롯·푸시·공지',
    desc: '교환 타임슬롯·인원 분할 · 구간 푸시 발송 · 긴급 배너 · 일반 공지/FAQ',
    master: '전체',
    admin: '운영·CS',
    staffDefault: '숨김',
    staffOptional: '—',
  },
  {
    scope: '행사',
    id: 'ADMIN-10',
    name: '10 1:1 문의',
    desc: '고객 1:1 문의 게시판 조회 · 증빙 사진 확인 · 답변 등록 및 푸시 발송',
    master: '전체',
    admin: 'CS 편집',
    staffDefault: '숨김',
    staffOptional: '—',
  },
]
</script>

<template>
  <Flex dir="col" gap="2" class="flex-1">
    <!-- 1. 상단: 3대 계정 계층 및 통합 운영 방식 요약 -->
    <Grid
      cols="3"
      gap="2"
      role="button"
      tabindex="0"
      :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('1')]"
      @click="toggle('1')"
    >
      <Flex dir="col" gap="0.5" class="rounded-lg border border-purple-200 bg-purple-50/60 p-2 text-[0.78rem]">
        <Flex align="bwc">
          <Flex align="sc" gap="1">
            <StoryboardPin description="1" :inline="false" />
            <span class="font-extrabold text-purple-950">👑 마스터 (MASTER)</span>
          </Flex>
          <span class="rounded bg-purple-700 px-1.5 py-0.5 text-[0.68rem] font-bold text-white">전 메뉴 · 최고 권한</span>
        </Flex>
        <div class="text-[0.74rem] text-gray-700">
          전사 매출·행사·상품·약관(`ADMIN-11`)·운영진 계정(`ADMIN-09`) 총괄. 로그인 시 <strong>전체 대시보드</strong> 진입.
        </div>
      </Flex>

      <Flex dir="col" gap="0.5" class="rounded-lg border border-blue-200 bg-blue-50/60 p-2 text-[0.78rem]">
        <Flex align="bwc">
          <span class="font-extrabold text-blue-950">🛠 운영 · CS · 정산 관리자 (ADMIN)</span>
          <span class="rounded bg-blue-700 px-1.5 py-0.5 text-[0.68rem] font-bold text-white">권한(ACL)별 분기</span>
        </Flex>
        <div class="text-[0.74rem] text-gray-700">
          행사·상품·재고·주문/정산·푸시·CS 및 담당 행사 스태프 관리. 약관/마스터 계정 제외하고 <strong>역할 프리셋별 노출</strong>.
        </div>
      </Flex>

      <Flex dir="col" gap="0.5" class="rounded-lg border-2 border-emerald-500 bg-emerald-50/60 p-2 text-[0.78rem]">
        <Flex align="bwc">
          <span class="font-extrabold text-emerald-950">📱 현장 스태프 (STAFF)</span>
          <span class="rounded bg-emerald-700 px-1.5 py-0.5 text-[0.68rem] font-bold text-white">최소 권한 · 06 직행</span>
        </Flex>
        <div class="text-[0.74rem] text-gray-700">
          단기/현지 인력 오조작·유출 방지. 기본 <strong>06-1 현장결제 · 06-2 QR 픽업</strong>만 노출 (매출·정산·회원 완전 숨김).
        </div>
      </Flex>
    </Grid>

    <!-- 2. 중앙: 사용자 권한별 노출 메뉴 구분 & 메뉴 설명표 -->
    <Flex
      dir="col"
      gap="1"
      role="button"
      tabindex="0"
      :class="['flex-1 cursor-pointer rounded-lg border p-2 text-[0.74rem] transition', boxClass('2')]"
      @click="toggle('2')"
    >
      <Flex align="bwc">
        <Flex align="sc" gap="1.5" class="font-extrabold text-gray-900">
          <StoryboardPin description="2" :inline="false" />
          <span class="text-[0.88rem]">사용자별 노출 메뉴 구분표 &amp; 메뉴별 역할 설명 (단일 로그인 ADMIN-00 후 권한별 자동 분기)</span>
        </Flex>
        <Flex align="sc" gap="1" class="text-[0.68rem] font-bold">
          <span class="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800">■ 스태프 기본 노출</span>
          <span class="rounded bg-amber-100 px-1.5 py-0.5 text-amber-900">■ 스태프 선택 권한 (의견 수렴)</span>
          <span class="rounded bg-gray-100 px-1.5 py-0.5 text-gray-600">■ 운영자 전용 (스태프 403 차단)</span>
        </Flex>
      </Flex>

      <div class="overflow-hidden rounded border border-gray-300 bg-white">
        <Grid
          cols="0.52fr 1.35fr 2.75fr 0.72fr 0.9fr 0.85fr 1.05fr"
          gap="1"
          class="border-b border-gray-300 bg-gray-900 px-2 py-1 text-[0.7rem] font-extrabold text-white"
        >
          <span>구분</span>
          <span>메뉴 (화면 ID)</span>
          <span>메뉴 핵심 설명</span>
          <span class="text-center">마스터</span>
          <span class="text-center">운영·CS·정산</span>
          <span class="text-center text-emerald-300">스태프(기본)</span>
          <span class="text-center text-amber-300">선임/선택(논의)</span>
        </Grid>

        <div class="divide-y divide-gray-200 text-[0.71rem]">
          <Grid
            v-for="row in menuRows"
            :key="row.id"
            cols="0.52fr 1.35fr 2.75fr 0.72fr 0.9fr 0.85fr 1.05fr"
            gap="1"
            :class="[
              'items-center px-2 py-[0.26rem]',
              row.highlight === 'staff'
                ? 'bg-emerald-50/80'
                : row.highlight === 'review'
                  ? 'bg-amber-50/60'
                  : 'bg-white',
            ]"
          >
            <span>
              <span
                :class="[
                  'inline-block rounded px-1.5 py-0.5 text-[0.64rem] font-extrabold',
                  row.scope === '전사' ? 'bg-blue-100 text-blue-800' : 'bg-gray-200 text-gray-800',
                ]"
              >
                {{ row.scope }}
              </span>
            </span>

            <span class="truncate font-extrabold text-gray-900">
              {{ row.name }}
            </span>

            <span class="truncate text-gray-700">
              {{ row.desc }}
            </span>

            <span class="text-center">
              <span
                :class="[
                  'inline-block rounded px-1.5 py-0.5 text-[0.65rem] font-bold',
                  row.master === '마스터 전용'
                    ? 'bg-purple-700 text-white'
                    : 'bg-purple-100 text-purple-900',
                ]"
              >
                {{ row.master }}
              </span>
            </span>

            <span class="text-center font-bold text-blue-900">
              {{ row.admin }}
            </span>

            <span class="text-center">
              <span
                v-if="row.staffDefault === '기본 노출'"
                class="inline-block rounded bg-emerald-600 px-1.5 py-0.5 text-[0.65rem] font-extrabold text-white"
              >
                ✓ 기본 노출
              </span>
              <span v-else class="text-[0.66rem] font-semibold text-gray-400">
                숨김
              </span>
            </span>

            <span class="text-center">
              <span
                v-if="row.highlight === 'review'"
                class="inline-block rounded border border-amber-400 bg-amber-100 px-1.5 py-0.5 text-[0.65rem] font-extrabold text-amber-950"
              >
                {{ row.staffOptional }}
              </span>
              <span
                v-else-if="row.highlight === 'staff'"
                class="text-[0.66rem] font-bold text-emerald-800"
              >
                {{ row.staffOptional }}
              </span>
              <span v-else class="text-[0.66rem] text-gray-400">{{ row.staffOptional }}</span>
            </span>
          </Grid>
        </div>
      </div>
    </Flex>

    <!-- 3·4. 하단 2단: 로그인별 실제 LNB 화면 비교 + 팀 의견 수렴 안건(스태프 추가 권한) -->
    <Grid cols="1.05fr 1.25fr" gap="2">
      <!-- 3. 실제 LNB 노출 비교 -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border p-2 text-[0.73rem] transition', boxClass('3')]"
        @click="toggle('3')"
      >
        <Flex align="bwc" class="font-extrabold text-gray-900">
          <Flex align="sc" gap="1">
            <StoryboardPin description="3" :inline="false" />
            <span>계정별 실제 사이드바(LNB) 노출 비교</span>
          </Flex>
          <span class="rounded bg-gray-100 px-1.5 py-0.5 text-[0.66rem] text-gray-600">URL 직접 접근 시 403 차단</span>
        </Flex>

        <Grid cols="2" gap="1.5">
          <div class="rounded border border-blue-200 bg-blue-50/40 p-1.5">
            <div class="font-extrabold text-blue-900">🛠 운영자 로그인 시</div>
            <div class="mt-0.5 text-[0.69rem] leading-snug text-gray-700">
              • <strong>전사 공용</strong>: 01통합 · 02행사 · 03상품 · 08회원 · 09계정 *(마스터는 11약관 포함)*<br>
              • <strong>선택 행사</strong>: 01대시보드 · 04재고 · 05주문정산 · 06현장 · 07푸시 · 10문의
            </div>
          </div>

          <div class="rounded border-2 border-emerald-500 bg-emerald-50/60 p-1.5">
            <div class="font-extrabold text-emerald-950">📱 스태프 로그인 시 (최소 메뉴)</div>
            <div class="mt-0.5 text-[0.69rem] leading-snug text-gray-800">
              • <strong>배정 행사 자동 고정</strong> (`전사 공용` 구역 전체 숨김)<br>
              • <strong>노출 메뉴</strong>: <strong>`06-1 💳 현장결제`</strong> / <strong>`06-2 📷 픽업 QR 스캔`</strong> *(모바일 하단 3탭 · `EN` 자동 적용)*<br>
              • 상단 헤더: `● ONLINE` · `🌐 EN/KO` · 공용 태블릿 교대(`ID+PW`) 지원
            </div>
          </div>
        </Grid>
      </Flex>

      <!-- 4. 팀 의견 수렴 안건 (스태프 추가 선택 권한 검토 4종) -->
      <Flex
        dir="col"
        gap="1"
        role="button"
        tabindex="0"
        :class="['cursor-pointer rounded-lg border-2 border-dashed p-2 text-[0.73rem] transition', boxClass('4', 'border-amber-400 bg-amber-50/50')]"
        @click="toggle('4')"
      >
        <Flex align="bwc" class="font-extrabold text-amber-950">
          <Flex align="sc" gap="1">
            <StoryboardPin description="4" :inline="false" />
            <span>💬 팀 의견 수렴 안건 — 스태프 추가 선택 권한 (선임/CS 스태프용)</span>
          </Flex>
          <span class="rounded bg-amber-500 px-1.5 py-0.5 text-[0.66rem] font-bold text-white">협의 필요</span>
        </Flex>

        <Grid cols="2" gap="1" class="text-[0.7rem] leading-snug text-gray-800">
          <div class="rounded border border-amber-200 bg-white px-2 py-1">
            <strong>① 사후 교환 · 현장결제 환불 (`06-3`)</strong><br>
            수령 후 재방문 교환 및 현장결제 `PAID` POS 환불 → <em>교환만 / 교환+환불 분리 체크</em>
          </div>
          <div class="rounded border border-amber-200 bg-white px-2 py-1">
            <strong>② 실시간 재고 조회 *(읽기 전용)*</strong><br>
            팬 문의·보류 재고 확인용 (`04` 조회 전용 또는 `06` 상단 미니 팝업 · 수정/품절 차단)
          </div>
          <div class="rounded border border-amber-200 bg-white px-2 py-1">
            <strong>③ 주문 상태 단건 폴백 조회</strong><br>
            폰 방전·QR 미노출 시 `06` 내 주문번호/뒷4자리 검색 *(매출·개인정보 원문 비노출)*
          </div>
          <div class="rounded border border-amber-200 bg-white px-2 py-1">
            <strong>④ 현장 GPS 예외 1인 승인 (`Q6`)</strong><br>
            실내 GPS 오류 폭주 시 운영자 병목 방지 → `Q6` 방식 확정 시 `06` 상단 승인 권한 선택
          </div>
        </Grid>
      </Flex>
    </Grid>
  </Flex>
</template>

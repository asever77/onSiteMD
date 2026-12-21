<script setup lang="ts">
import { Flex, Grid } from '~/components/common/Layout'
import StoryboardPin from '../../StoryboardPin.vue'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { toggle, boxClass, darkBoxClass } = useScreenPin()
</script>

<template>
  <Grid cols="2" gap="3" class="flex-1">
    <!-- 좌측: 서비스 이용약관 전문보기 모달 -->
    <Flex dir="col" gap="2" class="rounded-xl border-2 border-gray-800 bg-gray-900/10 p-3">
      <div class="text-center text-[0.88rem] font-bold text-gray-600">
        공통 모달 ① — 서비스 이용약관 전문 (APP-01 / APP-07 / APP-19 호출)
      </div>
      <Flex dir="col" gap="2" class="flex-1 rounded-xl border-2 border-gray-800 bg-white p-3.5 shadow-lg">
        <!-- 1: 모달 헤더 & 탭 전환 -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('1')]"
          @click="toggle('1')"
        >
          <Flex align="bwc">
            <Flex align="sc" gap="1.5">
              <StoryboardPin description="1" :inline="false" />
              <span class="text-[1.05rem] font-extrabold text-gray-900">약관 및 정책 전문보기</span>
            </Flex>
            <Flex align="sc" gap="1.5">
              <span class="rounded bg-gray-100 px-1.5 py-0.5 text-[0.8rem] font-bold text-gray-700">KO / EN 연동</span>
              <span class="rounded border border-gray-300 px-1.5 py-0.5 text-[0.85rem] font-bold text-gray-600">✕</span>
            </Flex>
          </Flex>
          <Grid cols="3" gap="1" class="text-center text-[0.82rem] font-bold">
            <div class="rounded bg-gray-900 py-1 text-white">서비스 이용약관</div>
            <div class="rounded bg-gray-100 py-1 text-gray-600">개인정보 동의</div>
            <div class="rounded bg-gray-100 py-1 text-gray-600">수령·교환 규정</div>
          </Grid>
        </Flex>

        <!-- 2: 이용약관 본문 (스크롤 영역) -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['flex-1 cursor-pointer rounded-lg border p-2.5 transition', boxClass('2')]"
          @click="toggle('2')"
        >
          <Flex align="bwc">
            <Flex align="sc" gap="1.5">
              <StoryboardPin description="2" :inline="false" />
              <span class="text-[0.95rem] font-bold text-gray-800">이용약관 본문 (스크롤 · ADMIN-11 실시간 연동)</span>
            </Flex>
            <span class="rounded bg-blue-50 px-1.5 py-0.5 text-[0.78rem] font-bold text-blue-700">v1.0 · 2026.12.20</span>
          </Flex>
          <div class="flex-1 space-y-1.5 rounded border border-gray-200 bg-gray-50 p-2.5 text-[0.86rem] leading-snug text-gray-700">
            <div>
              <strong class="text-gray-900">제1조 (목적)</strong><br>
              본 약관은 공연장·팝업스토어 현장 MD 주문 및 1회성 교환 QR 현장 수령 서비스(ON-SITE MD) 이용 조건을 규정합니다.
            </div>
            <div>
              <strong class="text-gray-900">제2조 (행사 오픈 · 통화 · 판매세)</strong><br>
              상품은 행사 현지 타임존 기준 당일에만 오픈되며, 행사별 고정 통화(KRW/USD/EUR) 및 현지 판매세율이 적용됩니다.
            </div>
            <div>
              <strong class="text-gray-900">제3조 (결제 · 재고 확보 · 타임슬롯 자동취소)</strong><br>
              온라인·현장결제 모두 GPS 확인 후 주문 시점에 재고가 차감되며 구매순번(#N)과 교환 시간(예: 10:00~11:00)이 배정됩니다. <strong>온라인 결제는 배정 시간 미방문 시에도 취소되지 않으며</strong>, <strong>현장결제는 배정 시간 종료 시까지 미결제 시 자동 취소(재고 반환)</strong>됩니다.
            </div>
            <div>
              <strong class="text-gray-900">제4조 (현장 수령 · 수령 후 교환/환불 정책)</strong><br>
              현장 수령 시 즉시 확인하며, <strong>수령 완료 후 단순 변심 교환·환불 및 부스 철수 후 상품 교환은 불가</strong>합니다. *(명백한 중대 불량·누락은 1:1 문의 증빙 확인 후 환불 검토 · 당일 마감 초과 미수령 건 일괄 마감)*
            </div>
          </div>
        </Flex>

        <!-- 3: 하단 고정 액션 버튼 -->
        <Flex
          dir="col"
          gap="1"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2 transition', boxClass('3')]"
          @click="toggle('3')"
        >
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="3" :inline="false" />
            <span class="text-[0.88rem] font-bold text-gray-700">하단 고정 CTA (가입·결제: 동의하고 닫기 / 설정: 확인)</span>
          </Flex>
          <Grid cols="2" gap="1.5" class="text-center text-[0.95rem] font-bold">
            <div class="rounded border border-gray-300 bg-white py-1.5 text-gray-700">닫기</div>
            <div :class="['rounded border py-1.5', darkBoxClass('3')]">동의하고 닫기</div>
          </Grid>
        </Flex>
      </Flex>
    </Flex>

    <!-- 우측: 개인정보 수집·이용 동의 (개인정보처리방침) 모달 -->
    <Flex dir="col" gap="2" class="rounded-xl border-2 border-gray-800 bg-gray-900/10 p-3">
      <div class="text-center text-[0.88rem] font-bold text-gray-600">
        공통 모달 ② — 개인정보 수집·이용 동의 전문 (필수 3종 · 결제 시 공통 GPS 고지)
      </div>
      <Flex dir="col" gap="2" class="flex-1 rounded-xl border-2 border-gray-800 bg-white p-3.5 shadow-lg">
        <Flex align="bwc" class="border-b border-gray-200 pb-2">
          <span class="text-[1.05rem] font-extrabold text-gray-900">개인정보 수집·이용 동의</span>
          <Flex align="sc" gap="1.5">
            <span class="rounded bg-emerald-50 px-1.5 py-0.5 text-[0.8rem] font-bold text-emerald-700">필수 동의</span>
            <span class="rounded border border-gray-300 px-1.5 py-0.5 text-[0.85rem] font-bold text-gray-600">✕</span>
          </Flex>
        </Flex>

        <!-- 4: 개인정보 수집·이용 요약표 -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['flex-1 cursor-pointer rounded-lg border p-2.5 transition', boxClass('4')]"
          @click="toggle('4')"
        >
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="4" :inline="false" />
            <span class="text-[0.95rem] font-bold text-gray-800">수집 항목 · 목적 · 보유기간 요약표</span>
          </Flex>
          <div class="overflow-hidden rounded border border-gray-300 text-[0.84rem]">
            <div class="grid grid-cols-[7.5rem_1fr] border-b border-gray-200 bg-gray-100 font-bold text-gray-800">
              <div class="border-r border-gray-200 px-2 py-1">구분</div>
              <div class="px-2 py-1">내용</div>
            </div>
            <div class="grid grid-cols-[7.5rem_1fr] border-b border-gray-200 bg-white">
              <div class="border-r border-gray-200 bg-gray-50 px-2 py-1.5 font-bold text-gray-700">필수 수집<br>(회원 3종)</div>
              <div class="px-2 py-1.5 text-gray-700">
                <strong>이름, 이메일, 휴대폰번호(국가번호 포함)</strong><br>
                <span class="text-[0.8rem] text-emerald-700">※ 해외 팬 편의상 국내 통신사 SMS 본인인증 미수집</span>
              </div>
            </div>
            <div class="grid grid-cols-[7.5rem_1fr] border-b border-gray-200 bg-white">
              <div class="border-r border-gray-200 bg-gray-50 px-2 py-1.5 font-bold text-gray-700">결제 시<br>(위치정보)</div>
              <div class="px-2 py-1.5 text-gray-700">
                <strong>기기 GPS 위·경도 좌표</strong> (온라인·현장결제 반경 검증 1회 확인용)<br>
                <span class="text-[0.8rem] text-blue-700">※ 상시 위치 추적 및 별도 저장 없음</span>
              </div>
            </div>
            <div class="grid grid-cols-[7.5rem_1fr] border-b border-gray-200 bg-white">
              <div class="border-r border-gray-200 bg-gray-50 px-2 py-1.5 font-bold text-gray-700">수집 목적</div>
              <div class="px-2 py-1.5 text-gray-700">회원 식별, 현장 픽업 본인 확인, 결제순 호출 푸시, 영수증·교환/환불 및 1:1 CS 응대</div>
            </div>
            <div class="grid grid-cols-[7.5rem_1fr] bg-white">
              <div class="border-r border-gray-200 bg-gray-50 px-2 py-1.5 font-bold text-gray-700">보유 기간</div>
              <div class="px-2 py-1.5 text-gray-700">회원 탈퇴 시 즉시 파기 (단, 관계 법령상 계약·결제·환불 기록은 <strong>5년</strong> 보관)</div>
            </div>
          </div>
        </Flex>

        <!-- 5: 동의 거부 권리 안내 + 동의하고 닫기 -->
        <Flex
          dir="col"
          gap="1.5"
          role="button"
          tabindex="0"
          :class="['cursor-pointer rounded-lg border p-2.5 transition', boxClass('5')]"
          @click="toggle('5')"
        >
          <Flex align="sc" gap="1.5">
            <StoryboardPin description="5" :inline="false" />
            <span class="text-[0.9rem] font-bold text-gray-800">동의 거부 권리 고지 &amp; 자동 체크 연동</span>
          </Flex>
          <div class="rounded bg-amber-50 px-2.5 py-1.5 text-[0.82rem] leading-snug text-amber-900">
            귀하는 개인정보 수집·이용 동의를 거부할 권리가 있습니다. 다만 필수 항목 동의 거부 시 회원가입 및 MD 주문·픽업 이용이 제한됩니다.
          </div>
          <Grid cols="2" gap="1.5" class="text-center text-[0.95rem] font-bold">
            <div class="rounded border border-gray-300 bg-white py-1.5 text-gray-700">닫기</div>
            <div :class="['rounded border py-1.5', darkBoxClass('5')]">동의하고 닫기</div>
          </Grid>
        </Flex>
      </Flex>
    </Flex>
  </Grid>
</template>

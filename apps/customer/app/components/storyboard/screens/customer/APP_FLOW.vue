<script setup lang="ts">
import { Flex } from '~/components/common/Layout'
import type { StoryboardSlideData } from '../../types'
import { useScreenPin } from '../useScreenPin'

defineProps<{ slide: StoryboardSlideData }>()
const { isActive, toggle } = useScreenPin()

function pinFill(pinId: string) {
  return isActive(pinId) ? '#f59e0b' : '#2563eb'
}

function activeStroke(pinId: string, defaultStroke: string) {
  return isActive(pinId) ? '#f59e0b' : defaultStroke
}

function activeStrokeWidth(pinId: string, defaultWidth = 2) {
  return isActive(pinId) ? 3.5 : defaultWidth
}
</script>

<template>
  <Flex dir="col" gap="2" class="flex-1">
    <div class="flex flex-1 flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
      <!-- 상단 타이틀 & 범례 -->
      <Flex align="bwc" wrap gap="2" class="mb-1.5">
        <div class="text-[1.35rem] font-extrabold tracking-tight text-slate-900">
          전체 서비스 핵심 프로세스 플로우차트 (v1.0 · 즉석 픽업 방식)
        </div>
        <div class="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/80 px-2.5 py-1 text-[0.9rem] font-bold text-slate-700">
          <span class="flex items-center gap-1">
            <span class="inline-block h-3 w-3 rounded-[3px] border border-blue-500 bg-blue-100" />
            사용자 페이지
          </span>
          <span class="flex items-center gap-1">
            <span class="inline-block h-3 w-3 rounded-[3px] border border-orange-500 bg-orange-100" />
            관리자·스태프
          </span>
          <span class="flex items-center gap-1">
            <span class="inline-block h-3 w-3 rounded-[3px] border border-purple-500 bg-purple-100" />
            백엔드 / PG
          </span>
          <span class="flex items-center gap-1">
            <span class="inline-block h-3 w-3 rounded-[3px] border border-emerald-500 bg-emerald-100" />
            완료 / 종결
          </span>
          <span class="flex items-center gap-1">
            <span class="inline-block h-3 w-3 rounded-[3px] border border-dashed border-amber-500 bg-amber-50" />
            논의 필요 (미정)
          </span>
        </div>
      </Flex>

      <!-- 반응형 SVG 플로우차트 -->
      <div class="flex flex-1 items-center justify-center overflow-x-auto">
        <svg
          viewBox="0 0 1000 475"
          class="h-auto w-full min-w-[78rem] select-none"
          role="img"
          aria-label="onSiteMD 전체 서비스 핵심 프로세스 플로우차트 v1.0 (즉석 픽업 방식)"
        >
          <defs>
            <marker id="arrow-gray" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#475569" />
            </marker>
            <marker id="arrow-green" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#059669" />
            </marker>
            <marker id="arrow-purple" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#7c3aed" />
            </marker>
            <marker id="arrow-red" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#dc2626" />
            </marker>
          </defs>

          <!-- ROW 1: 가입 · 탐색 · 결제 버튼 2종 분기 → 공통 GPS 체크 -->
          <line x1="194" y1="45" x2="218" y2="45" stroke="#475569" stroke-width="1.8" marker-end="url(#arrow-gray)" />
          <line x1="414" y1="45" x2="438" y2="45" stroke="#475569" stroke-width="1.8" marker-end="url(#arrow-gray)" />
          <line x1="600" y1="45" x2="664" y2="45" stroke="#c2410c" stroke-width="1.9" marker-end="url(#arrow-gray)" />
          <text x="632" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#c2410c">② 현장결제</text>
          <text x="632" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c2410c">(GPS·재고차감)</text>
          <line x1="818" y1="45" x2="836" y2="45" stroke="#475569" stroke-width="1.8" marker-end="url(#arrow-gray)" />

          <line x1="519" y1="81" x2="519" y2="128" stroke="#7c3aed" stroke-width="2" marker-end="url(#arrow-purple)" />
          <text x="509" y="109" text-anchor="end" font-size="10.5" font-weight="800" fill="#6d28d9">① 온라인결제 (GPS 체크)</text>

          <!-- [PIN 1] 진입 · 행사 선택 · 상품 탐색 -->
          <g class="cursor-pointer" @click="toggle('1')">
            <rect
              x="16" y="16" width="178" height="58" rx="10"
              fill="#ecfdf5" :stroke="activeStroke('1', '#10b981')" :stroke-width="activeStrokeWidth('1')"
            />
            <text x="105" y="40" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065f46">필수 3종 가입 · KO/EN</text>
            <text x="105" y="58" text-anchor="middle" font-size="10.3" font-weight="600" fill="#047857">이름·이메일·휴대폰 (APP-01)</text>

            <rect
              x="220" y="16" width="194" height="58" rx="10"
              fill="#eff6ff" :stroke="activeStroke('1', '#3b82f6')" :stroke-width="activeStrokeWidth('1')"
            />
            <text x="317" y="40" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e3a8a">행사 선택 &amp; MD 담기</text>
            <text x="317" y="58" text-anchor="middle" font-size="10.2" font-weight="600" fill="#2563eb">현지 당일 오픈 · 판매재고 (APP-02~07)</text>

            <circle cx="24" cy="18" r="10" :fill="pinFill('1')" stroke="#ffffff" stroke-width="1.5" />
            <text x="24" y="21.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">1</text>
          </g>

          <!-- [PIN 2] 결제 버튼 2종 분기 -->
          <g class="cursor-pointer" @click="toggle('2')">
            <polygon
              points="519,10 600,45 519,80 438,45"
              fill="#ecfdf5" :stroke="activeStroke('2', '#10b981')" :stroke-width="activeStrokeWidth('2')"
            />
            <text x="519" y="41" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">결제 버튼 선택?</text>
            <text x="519" y="56" text-anchor="middle" font-size="10" font-weight="600" fill="#047857">온라인 / 현장 (APP-07 통합)</text>

            <circle cx="448" cy="18" r="10" :fill="pinFill('2')" stroke="#ffffff" stroke-width="1.5" />
            <text x="448" y="21.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">2</text>
          </g>

          <!-- [PIN 4] ② 현장결제 (공통 GPS · 즉시 재고차감 · 타임슬롯 배정) -->
          <g class="cursor-pointer" @click="toggle('4')">
            <rect
              x="666" y="16" width="152" height="58" rx="10"
              fill="#eff6ff" :stroke="activeStroke('4', '#3b82f6')" :stroke-width="activeStrokeWidth('4')"
            />
            <text x="742" y="40" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">현장결제 · 재고선차감</text>
            <text x="742" y="58" text-anchor="middle" font-size="9.4" font-weight="600" fill="#dc2626">타임 내 미결제 자동취소</text>

            <rect
              x="838" y="16" width="146" height="58" rx="10"
              fill="#fff7ed" :stroke="activeStroke('4', '#f97316')" :stroke-width="activeStrokeWidth('4')"
            />
            <text x="911" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">스태프 결제완료</text>
            <text x="911" y="58" text-anchor="middle" font-size="9.6" font-weight="600" fill="#c2410c">ADMIN-06 ① · QR 생성</text>

            <circle cx="674" cy="18" r="10" :fill="pinFill('4')" stroke="#ffffff" stroke-width="1.5" />
            <text x="674" y="21.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">4</text>
          </g>

          <!-- ROW 2: 공통 GPS 예외 요청(미정) · ① 온라인결제 PG 승인 / ② 현장결제 미결제 자동취소 -->
          <line x1="444" y1="166" x2="398" y2="166" stroke="#059669" stroke-width="2" marker-end="url(#arrow-green)" />
          <text x="421" y="159" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">통과</text>
          <line x1="210" y1="166" x2="174" y2="166" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrow-red)" />
          <text x="192" y="159" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">실패/품절</text>

          <line x1="594" y1="166" x2="652" y2="166" stroke="#b45309" stroke-width="1.8" marker-end="url(#arrow-gray)" />
          <text x="623" y="159" text-anchor="middle" font-size="10.2" font-weight="700" fill="#b45309">실패/오류</text>
          <path
            d="M 762 195 L 762 212 L 554 212 L 554 188"
            fill="none"
            stroke="#7c3aed"
            stroke-width="1.6"
            stroke-dasharray="4 3"
            marker-end="url(#arrow-purple)"
          />
          <text x="665" y="208" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6d28d9">예외 승인 시 → 결제 진행</text>

          <!-- Unified Emerald Bus -->
          <path d="M 303 195 L 303 229 L 945 229 L 945 74" fill="none" stroke="#059669" stroke-width="2" />
          <path d="M 276 229 L 276 254" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#arrow-green)" />
          <text x="615" y="224" text-anchor="middle" font-size="10.8" font-weight="800" fill="#047857">
            결제완료(PAID) · 결제순번(#N) 부여 · 실제 1회성 교환 QR 활성화 (APP-10)
          </text>

          <!-- [PIN 3] ① 온라인결제 GPS 체크 · PG 승인 · 예외 요청(미정) -->
          <g class="cursor-pointer" @click="toggle('3')">
            <polygon
              points="519,130 594,166 519,202 444,166"
              fill="#fffbeb" :stroke="activeStroke('3', '#d97706')" :stroke-width="activeStrokeWidth('3')"
            />
            <text x="519" y="162" text-anchor="middle" font-size="11.2" font-weight="800" fill="#92400e">공통 GPS 체크</text>
            <text x="519" y="177" text-anchor="middle" font-size="10.2" font-weight="700" fill="#92400e">온라인 · 현장 공통</text>

            <rect
              x="654" y="137" width="222" height="58" rx="10"
              fill="#fffbeb" :stroke="activeStroke('3', '#d97706')" :stroke-width="activeStrokeWidth('3')"
              stroke-dasharray="6 4"
            />
            <text x="765" y="160" text-anchor="middle" font-size="11.8" font-weight="800" fill="#92400e">GPS 예외 요청 (방식 미정)</text>
            <text x="765" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">요청·승인 방법 추후 논의 필요</text>

            <rect
              x="210" y="137" width="186" height="58" rx="10"
              fill="#f5f3ff" :stroke="activeStroke('3', '#8b5cf6')" :stroke-width="activeStrokeWidth('3')"
            />
            <text x="303" y="161" text-anchor="middle" font-size="12" font-weight="800" fill="#4c1d95">통화별 PG 승인 · 차감</text>
            <text x="303" y="179" text-anchor="middle" font-size="10.2" font-weight="600" fill="#6d28d9">KRW/USD/EUR · 판매재고 차감</text>

            <rect
              x="16" y="137" width="156" height="58" rx="10"
              fill="#fef2f2" :stroke="activeStroke('3', '#ef4444')" :stroke-width="activeStrokeWidth('3')"
            />
            <text x="94" y="161" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">망취소 · 장바구니 복귀</text>
            <text x="94" y="179" text-anchor="middle" font-size="10.2" font-weight="600" fill="#dc2626">초과 판매 원천 차단</text>

            <circle cx="454" cy="138" r="10" :fill="pinFill('3')" stroke="#ffffff" stroke-width="1.5" />
            <text x="454" y="141.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">3</text>
          </g>

          <!-- ROW 3: 픽업 대기 (결제순 호출 · QR 스캔 전 자가 취소 가능) -->
          <line x1="382" y1="286" x2="416" y2="286" stroke="#475569" stroke-width="1.8" marker-end="url(#arrow-gray)" />
          <line x1="552" y1="286" x2="604" y2="286" stroke="#475569" stroke-width="1.8" marker-end="url(#arrow-gray)" />
          <text x="578" y="279" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">취소 요청</text>
          <line x1="774" y1="286" x2="802" y2="286" stroke="#475569" stroke-width="1.8" marker-end="url(#arrow-gray)" />

          <path
            d="M 484 321 L 484 345 L 104 345 L 104 371"
            fill="none"
            stroke="#475569"
            stroke-width="1.8"
            marker-end="url(#arrow-gray)"
          />
          <text x="294" y="339" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">
            픽업 진행 (부스 방문 · 스태프 QR 스캔 시 취소 즉시 잠금)
          </text>

          <!-- [PIN 5] 픽업 대기 · QR 스캔 전 자가 취소 -->
          <g class="cursor-pointer" @click="toggle('5')">
            <rect
              x="170" y="257" width="212" height="58" rx="10"
              fill="#fff7ed" :stroke="activeStroke('5', '#f97316')" :stroke-width="activeStrokeWidth('5')"
            />
            <text x="276" y="281" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9a3412">타임슬롯 호출 (10~11시 100명)</text>
            <text x="276" y="299" text-anchor="middle" font-size="9.8" font-weight="600" fill="#c2410c">온라인: 미방문 유지 / 현장: 자동취소</text>

            <polygon
              points="484,251 552,286 484,321 416,286"
              fill="#fffbeb" :stroke="activeStroke('5', '#d97706')" :stroke-width="activeStrokeWidth('5')"
            />
            <text x="484" y="282" text-anchor="middle" font-size="11.2" font-weight="800" fill="#92400e">QR 스캔 전</text>
            <text x="484" y="297" text-anchor="middle" font-size="11.2" font-weight="800" fill="#92400e">취소 요청?</text>

            <rect
              x="606" y="257" width="168" height="58" rx="10"
              fill="#eff6ff" :stroke="activeStroke('5', '#3b82f6')" :stroke-width="activeStrokeWidth('5')"
            />
            <text x="690" y="281" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">전체/부분 취소 신청</text>
            <text x="690" y="299" text-anchor="middle" font-size="10.2" font-weight="600" fill="#2563eb">APP-12 (QR 스캔 전까지)</text>

            <rect
              x="804" y="257" width="180" height="58" rx="10"
              fill="#f5f3ff" :stroke="activeStroke('5', '#8b5cf6')" :stroke-width="activeStrokeWidth('5')"
            />
            <text x="894" y="281" text-anchor="middle" font-size="12" font-weight="800" fill="#4c1d95">원승인 PG 자동환불</text>
            <text x="894" y="299" text-anchor="middle" font-size="10.2" font-weight="600" fill="#6d28d9">&amp; 판매재고 즉시 원복</text>

            <circle cx="178" cy="259" r="10" :fill="pinFill('5')" stroke="#ffffff" stroke-width="1.5" />
            <text x="178" y="262.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">5</text>
          </g>

          <!-- ROW 4: 즉석 픽업 · QR 스캔 검수 · 수령 완료 · 현장 교환/환불 · 마감 -->
          <line x1="191" y1="402" x2="213" y2="402" stroke="#475569" stroke-width="1.8" marker-end="url(#arrow-gray)" />
          <line x1="389" y1="402" x2="411" y2="402" stroke="#475569" stroke-width="1.8" marker-end="url(#arrow-gray)" />
          <line x1="587" y1="402" x2="609" y2="402" stroke="#059669" stroke-width="2" marker-end="url(#arrow-green)" />
          <line x1="785" y1="402" x2="807" y2="402" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arrow-red)" />

          <!-- [PIN 6] 즉석 픽업 · 수령 완료 · 현장 교환/환불 · 미수령 마감 -->
          <g class="cursor-pointer" @click="toggle('6')">
            <rect
              x="17" y="373" width="174" height="58" rx="10"
              fill="#eff6ff" :stroke="activeStroke('6', '#3b82f6')" :stroke-width="activeStrokeWidth('6')"
            />
            <text x="104" y="397" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">순번 호출 알림 수신</text>
            <text x="104" y="415" text-anchor="middle" font-size="10" font-weight="600" fill="#2563eb">부스 이동 (APP-18)</text>

            <rect
              x="215" y="373" width="174" height="58" rx="10"
              fill="#eff6ff" :stroke="activeStroke('6', '#3b82f6')" :stroke-width="activeStrokeWidth('6')"
            />
            <text x="302" y="397" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">교환 QR 제시</text>
            <text x="302" y="415" text-anchor="middle" font-size="10" font-weight="600" fill="#2563eb">오프라인 캐싱 · #N (APP-10)</text>

            <rect
              x="413" y="373" width="174" height="58" rx="10"
              fill="#fff7ed" :stroke="activeStroke('6', '#f97316')" :stroke-width="activeStrokeWidth('6')"
            />
            <text x="500" y="397" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">스태프 QR 스캔 · 즉석 전달</text>
            <text x="500" y="415" text-anchor="middle" font-size="10" font-weight="600" fill="#c2410c">취소잠금 · 검수 (ADMIN-06 ②)</text>

            <rect
              x="611" y="373" width="174" height="58" rx="10"
              fill="#ecfdf5" :stroke="activeStroke('6', '#10b981')" :stroke-width="activeStrokeWidth('6')"
            />
            <text x="698" y="397" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">수령 완료 (PICKED_UP)</text>
            <text x="698" y="415" text-anchor="middle" font-size="10" font-weight="600" fill="#047857">결제·환불 명세 (APP-10)</text>

            <rect
              x="809" y="373" width="174" height="58" rx="10"
              fill="#fef2f2" :stroke="activeStroke('6', '#ef4444')" :stroke-width="activeStrokeWidth('6')"
            />
            <text x="896" y="397" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">교환·환불 / 미수령 마감</text>
            <text x="896" y="415" text-anchor="middle" font-size="10" font-weight="600" fill="#dc2626">ADMIN-06 ③·05 (3분할 재고)</text>

            <circle cx="25" cy="375" r="10" :fill="pinFill('6')" stroke="#ffffff" stroke-width="1.5" />
            <text x="25" y="378.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">6</text>
          </g>

          <!-- 하단 도표 캡션 -->
          <text x="500" y="462" text-anchor="middle" font-size="12.5" font-weight="800" fill="#334155">
            [그림 1] onSiteMD 전체 서비스 핵심 프로세스 플로우 (온라인·현장 공통 GPS · 주문 시 재고차감 · 타임슬롯 현장 미결제 자동취소)
          </text>
        </svg>
      </div>
    </div>
  </Flex>
</template>

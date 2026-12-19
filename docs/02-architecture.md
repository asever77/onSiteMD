# 02. 시스템 및 프론트엔드 아키텍처 (v1.0)

> **문서 버전**: v1.0 (1차 확정본 — 2원화 모노레포 · 반응형 관리자/스태프 통합 · 결제 시 GPS/예외 QR · 3분할 재고 반영) | **최종 수정일**: 2026. 12. 19

본 문서는 **Vue 3 (`Nuxt` + `Tailwind CSS` + `shadcn-vue` + `Storybook`)** 기반의 **2서비스 모노레포 구조(`apps/customer` + `apps/admin`)**와 **기획 → 디자인 → 개발 AI 연결 파이프라인**을 정의합니다.

---

## 1. 전체 시스템 및 AI 협업 파이프라인

```mermaid
flowchart LR
    subgraph Workflow["AI 연결 워크플로우 (GitHub / GitLab 중심)"]
        P["1. 기획 (docs/*.md)<br/>정책 · 화면명세 · API 스펙"]
        D["2. 디자인 (Figma)<br/>와이어프레임 · 토큰 · UI"]
        U["3. UI 시스템 (Storybook)<br/>shadcn-vue + Tailwind"]
        P --> D
        D -- "Figma MCP / 토큰 동기화" --> U
        P -- "AI 컨텍스트 직접 참조" --> U
    end

    subgraph Monorepo["pnpm + Turborepo 모노레포 (2원화)"]
        UI["packages/ui<br/>공용 컴포넌트 + Storybook<br/>(2탭 환불/교환 · QR 뷰어 · 블러 오버레이)"]
        SH["packages/shared<br/>TS 타입 · i18n · 타임존/통화/세율 유틸 · MSW"]
        C["apps/customer<br/>사용자 페이지<br/>(Nuxt SPA · 모바일 웹 / Capacitor)"]
        A["apps/admin<br/>관리자·스태프 통합 반응형 웹<br/>(PC · 태블릿 · 스마트폰 카메라 QR)"]
        UI --> C & A
        SH --> C & A
    end

    subgraph Backend["백엔드 & 외부 연동 (Backend Team)"]
        API["REST API + WebSocket/SSE<br/>원자적 3분할 재고 · GPS 검증 · RBAC"]
        PG1["KRW 국내 PG"]
        PG2["USD 글로벌 PG (3DS2)"]
        PG3["EUR 글로벌 PG (3DS2)"]
        FCM["FCM Push + S3 Presigned"]
        API --> PG1 & PG2 & PG3 & FCM
    end

    U --> UI
    C & A --> API
```

---

## 2. 모노레포 디렉터리 구조

```text
onSiteMD/
├── docs/                        # 팀 공유 기획·설계·API·결정 문서 (Single Source of Truth)
├── packages/
│   ├── ui/                      # Tailwind CSS + shadcn-vue(Reka UI) + Storybook
│   │   ├── src/components/      # Button, Modal, BlurredQrOverlay, RefundExchangeTabs, OrderTracker 등
│   │   ├── src/tokens/          # 디자인 확정 시 테마만 교체할 CSS 변수 토큰
│   │   └── .storybook/          # 공용 UI 카탈로그 (Pages 배포 가능)
│   ├── shared/                  # 사용자·관리자 공용 로직 & 계약
│   │   ├── src/types/           # 백엔드와 합의한 Domain/API TypeScript 타입 (v2.2)
│   │   ├── src/i18n/            # KO / EN 번역 리소스 & 언어 규칙
│   │   ├── src/utils/           # KRW/USD/EUR + 판매세 계산기, 행사 IANA 타임존 포맷터, QR 파서
│   │   ├── src/api/             # Typed API Client & PG Adapter 인터페이스
│   │   └── src/mocks/           # MSW(Mock Service Worker) 핸들러 & 시나리오 데이터
│   └── config/                  # 공통 ESLint, Prettier, TypeScript, Tailwind 설정
└── apps/
    ├── customer/                # ① 사용자 페이지 (Nuxt SPA — 모바일 웹 / Capacitor 확장 가능)
    └── admin/                   # ② 관리자·스태프 통합 페이지 (Nuxt 전 화면 반응형 웹 — PC/태블릿/모바일)
```

*(※ 구 v3.3의 `apps/staff` 디렉터리는 폐지되고 `apps/admin`의 `ADMIN-06` 현장 작업 모듈로 통합되었습니다.)*

---

## 3. 핵심 기술 스택 선정 근거

| 영역 | 선택 기술 | 선정 이유 |
| :--- | :--- | :--- |
| **코어 프레임워크** | **Vue 3 + Nuxt** | 백엔드 팀 요청 스택 통일, 파일 기반 라우팅, 반응형 SPA/SSR 유연 지원 |
| **스타일 & UI** | **Tailwind CSS + `shadcn-vue`** | 표준 접근성(Reka UI) 컴포넌트 소유, CSS 토큰으로 추후 디자인 일괄 적용 및 반응형(PC·태블릿·모바일) 최적화 |
| **UI 검증·공유** | **Storybook (Vue 3 Vite)** | 공용 핵심 컴포넌트(`블러 더미 QR 오버레이`, `[환불]/[교환]` 2탭 1:1 행 UI, `GPS 예외 요청 QR`, `4단계 트래커`) 독립 검증 |
| **상태 및 서버 캐시** | **Pinia + TanStack Query (Vue Query)** | 클라이언트 상태(장바구니, 언어, 권한 ACL)와 서버 상태(3분할 재고, 주문, GPS 예외 상태) 명확히 분리 |
| **다국어 · 타임존** | **`@nuxtjs/i18n` + `Intl.DateTimeFormat`** | `KO / EN` 자동 감지·수동 전환, 행사별 IANA 타임존(`Asia/Seoul`, `America/Phoenix`, `Europe/Berlin`) 정밀 렌더링 |
| **폼 검증** | **`vee-validate` + `zod`** | 필수 3종 회원가입, 행사/세율 설정, 3분할 재고 모달, `[환불]`/`[교환]` 폼 스키마 타입 안전성 확보 |
| **프론트 선행 개발** | **MSW (Mock Service Worker)** | 백엔드 구축 전에도 GPS 검증/예외 QR, 현장결제 블러 QR 전환, 3분할 재고(`판매→보류`), 2탭 환불/교환 로컬 시뮬레이션 |

---

## 4. 도메인 특화 핵심 기술 전략 (v2.2)

### 4.1 행사별 현지 타임존 · 고정 통화 · 가변 판매세율 (`timezone` · `salesTaxRate`)
- **타임존**: 모든 행사는 IANA 타임존(`event.timezone`)을 보유하며, `eventDate` 당일 오픈 판정, 판매·픽업 마감 카운트다운, 주문 시각, 정산 일자 집계를 **행사 현지 타임존 기준**으로 계산합니다.
- **통화 & 세율**: 행사 설정에 고정된 `currency`(`KRW` / `USD` / `EUR`)와 `salesTaxRate`(예: `10.0`, `9.2`), `taxInclusive`(`true`/`false`)를 기반으로 세전 금액·판매세·세후 최종 결제액을 산출합니다.

### 4.2 결제 시점 GPS 반경 검증 & 고객 요청 QR 1인 예외 승인 (`Exemption GPS`)
- **결제 게이트 (`APP-07/08`)**: 사용자가 `[결제하기]`를 누르면 브라우저 Geolocation API(`navigator.geolocation.getCurrentPosition`)로 좌표를 획득해 서버로 전송, Haversine 반경 검증을 수행합니다. *(이미 해당 행사에 예외 등록된 회원은 위치 조회 실패 시에도 서버에서 예외 통과 처리)*
- **고객 예외 요청 QR**: GPS 반경 외·기기 오류 시 `[현장 GPS 예외 요청]` 클릭 → 서버가 **15분 만료** `PENDING` 토큰 발급 → 화면에 `예외 요청 QR` + 짧은 코드(`G-014`) 표시 → 스태프가 `ADMIN-06` 카메라로 스캔해 1인 승인하면 `GPS_EXEMPTION_APPROVED` 실시간 이벤트(및 수동 `[새로고침]`)로 `[결제 계속하기]`가 즉시 열립니다.

### 4.3 듀얼 결제 (3PG Adapter + 현장결제 블러 QR 오버레이)
- **온라인 카드결제 (`ONLINE`)**: 백엔드가 행사 고정 통화에 맞는 `{ pgProvider: 'KRW_DOMESTIC_PG' | 'USD_GLOBAL_PG' | 'EUR_GLOBAL_PG', pgParams }` 반환 → 프론트 PG 어댑터가 결제 호출 → 승인 확정 순간 `판매 재고` 차감 + 결제순번(`#N`) 부여 + 실제 1회성 교환 QR 발급.
- **현장결제 (`ONSITE`)**:
  - 주문 생성 시 `status: 'PAYMENT_PENDING'`, `pickupQrToken: null` 반환.
  - `APP-10`은 정적 더미 QR 이미지(CSS `blur`) 위에 고대비 **`현장결제 코드(A-042)` 카드**를 전면 오버레이로 표시.
  - `ADMIN-06 ①`에서 스태프가 `[결제완료]` 클릭 → `판매 재고` 원자적 차감 + 결제순번(`#N`) + 실제 1회성 교환 QR 발급 + `ONSITE_PAYMENT_CONFIRMED` 전송 → 고객 화면 블러/오버레이 즉시 해제 및 로컬 암호화 캐시 저장(오프라인 대비 + Screen Wake Lock).

### 4.4 반응형 관리자·스태프 카메라 QR 스캔 & USB 스캐너 (`apps/admin` `ADMIN-06`)
- **모바일·태블릿 카메라 스캔 (HTTPS 필수)**: `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` + `playsinline` + `@zxing/browser` 또는 `html5-qrcode`.
  - 하나의 카메라 스캐너에서 **교환(픽업) QR**, **고객 GPS 예외 요청 QR**, **현장 교환/환불용 주문 QR**을 토큰 프리픽스(`PICKUP:`, `GPS_EXEMPT:`, `ORDER:`)로 자동 분기 처리 가능.
  - 중복 수령(`alreadyPickedUp: true`) 스캔 시 적색 경고 모달 + **Web Audio API 경고음** 출력, 카메라 불가 시 `[주문번호 직접 입력]` 폴백 제공.
- **USB/블루투스 바코드 스캐너 (HID 키보드 웨지)**: PC·태블릿 `ADMIN-06 ①` 현장결제 검색창에서 바코드/QR 스캐너 키보드 입력(Enter 종료) 즉시 인식.

### 4.5 실시간 동기화 (`WebSocket / SSE`)
1. `ONSITE_PAYMENT_CONFIRMED`: 현장결제 완료 → `APP-10` 블러·코드 오버레이 즉시 해제 & 실제 1회성 교환 QR 활성화.
2. `GPS_EXEMPTION_APPROVED`: 스태프 예외 요청 QR 승인 → 해당 고객 1명에게만 `[결제 계속하기]` 즉시 활성화.
3. `ORDER_STATUS_CHANGED`: 패킹 시작(취소 잠금) · 픽업 준비 완료 · 수령 완료 · 교환/환불 완료 상태 실시간 반영.
4. `INVENTORY_UPDATED`: 결제 완료 · `Hold↔Sale` 전환 · 교환/환불 · 강제 품절 시 `판매/보류/불량` 재고 실시간 동기화 *(고객 화면은 `판매 재고` 기준 노출)*.
5. `EVENT_VISIBILITY_UPDATED` / `URGENT_NOTICE_UPDATED`: 행사 노출 변경 및 상단 긴급 공지 배너 실시간 반영.

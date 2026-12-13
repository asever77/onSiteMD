# 02. 시스템 및 프론트엔드 아키텍처

본 문서는 **Vue 3 (`Nuxt` + `Tailwind CSS` + `shadcn-vue` + `Storybook`)** 기반의 3서비스 모노레포 구조와 **기획 → 디자인 → 개발 AI 연결 파이프라인**을 정의합니다.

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

    subgraph Monorepo["pnpm + Turborepo 모노레포"]
        UI["packages/ui<br/>공용 컴포넌트 + Storybook"]
        SH["packages/shared<br/>TS 타입 · i18n · 통화유틸 · MSW"]
        C["apps/customer<br/>고객용 하이브리드 앱<br/>(Nuxt SPA + Capacitor)"]
        S["apps/staff<br/>현장 스태프용 웹<br/>(Nuxt 반응형)"]
        A["apps/admin<br/>관리자 백오피스 웹<br/>(Nuxt PC 대시보드)"]
        UI --> C & S & A
        SH --> C & S & A
    end

    subgraph Backend["백엔드 & 외부 연동 (Backend Team)"]
        API["REST API + WebSocket/SSE<br/>Redis Soft Lock · RDB"]
        PG1["KRW 국내 PG"]
        PG2["USD 글로벌 PG (3DS2)"]
        PG3["EUR 글로벌 PG (3DS2)"]
        FCM["FCM Push + S3 Presigned"]
        API --> PG1 & PG2 & PG3 & FCM
    end

    U --> UI
    C & S & A --> API
```

---

## 2. 모노레포 디렉터리 구조 (Phase 2 구축 목표)

```text
onSiteMD/
├── docs/                        # 팀 공유 기획·설계·API·결정 문서 (Single Source of Truth)
├── packages/
│   ├── ui/                      # Tailwind CSS + shadcn-vue(Reka UI) + Storybook
│   │   ├── src/components/      # Button, Badge, Modal, OrderTracker, CurrencyLockBadge 등
│   │   ├── src/tokens/          # 디자인 확정 시 테마만 교체할 CSS 변수 토큰
│   │   └── .storybook/          # 앱/웹 공용 UI 카탈로그 (Pages 배포 가능)
│   ├── shared/                  # 3개 서비스 공용 로직 & 계약
│   │   ├── src/types/           # 백엔드와 합의한 Domain/API TypeScript 타입
│   │   ├── src/i18n/            # KO / EN 번역 리소스 & 언어 규칙
│   │   ├── src/utils/           # KRW/USD/EUR 포맷터, KST 시각 유틸, QR 페이로드 파서
│   │   ├── src/api/             # Typed API Client & PG Adapter 인터페이스
│   │   └── src/mocks/           # MSW(Mock Service Worker) 핸들러 & 시나리오 데이터
│   └── config/                  # 공통 ESLint, Prettier, TypeScript, Tailwind 설정
└── apps/
    ├── customer/                # ① 고객용 하이브리드 앱 (Nuxt ssr:false + Capacitor)
    │   ├── ios/                 # Capacitor iOS 네이티브 프로젝트 (App Store)
    │   └── android/             # Capacitor Android 네이티브 프로젝트 (Google Play)
    ├── staff/                   # ② 현장 스태프용 웹 (Nuxt 반응형 — 태블릿/키오스크/PC)
    └── admin/                   # ③ 본사 관리자용 웹 (Nuxt PC 백오피스 대시보드)
```

---

## 3. 핵심 기술 스택 선정 근거

| 영역 | 선택 기술 | 선정 이유 |
| :--- | :--- | :--- |
| **코어 프레임워크** | **Vue 3 + Nuxt** | 백엔드 팀 요청 스택 통일, 파일 기반 라우팅, SSR/SPA 모드 선택 가능, 서버 미들웨어 활용 |
| **스타일 & UI** | **Tailwind CSS + `shadcn-vue`** | 디자인이 후순위인 현재 단계에서 표준 접근성(Reka UI) 컴포넌트를 소유하고, 추후 CSS 토큰만으로 디자인 일괄 적용 |
| **UI 검증·공유** | **Storybook (Vue 3 Vite)** | 3개 앱의 공용 컴포넌트(고정 통화 배지, 4단계 트래커, 고대비 QR 등)를 백엔드 없이 독립 검증 및 팀 공유 |
| **하이브리드 앱** | **Capacitor** *(협의 후 확정)* | `apps/customer`의 Vue/Nuxt 코드를 그대로 iOS/Android 앱스토어 배포 + 네이티브 카메라(플래시), FCM 푸시, Apple 로그인, 오프라인 스토리지 지원 |
| **상태 및 서버 캐시** | **Pinia + TanStack Query (Vue Query)** | 클라이언트 상태(장바구니, Pass 타이머, 언어/통화)와 서버 상태(재고/주문 실시간 동기화) 명확히 분리 |
| **다국어 (i18n)** | **`@nuxtjs/i18n`** | `KO / EN` 자동 감지 + 수동 스위처, 통화 상태와 완전 독립 운영 |
| **폼 검증** | **`vee-validate` + `zod`** | 이메일 필수 검증, 1:1 문의/관리자 상품·FAQ CRUD 스키마 타입 안전성 확보 |
| **프론트 선행 개발** | **MSW (Mock Service Worker)** | 백엔드 구축 전에도 5분 Soft Lock, TOTP 검증, 3통화 PG 분기, 패킹 취소 잠금을 로컬에서 실제처럼 시뮬레이션 |

---

## 4. 도메인 특화 핵심 기술 전략

### 4.1 위치 기반 통화 고정 (`KRW / USD / EUR`)
- **원칙**: GPS 정밀 좌표는 수집하지 않으며, 국가코드(`KR` / `EU` 국가 리스트 / 기타)만 판별.
- **프론트 처리**: 앱/웹 초기 부팅 시 서버의 `/api/v1/bootstrap/region` (GeoIP 기반) 호출 → 반환된 `lockedCurrency`를 Pinia에 읽기 전용으로 고정.
- **포맷 규칙**: `Intl.NumberFormat` 기반 유틸(`KRW`: 소수점 0자리 `₩24,000`, `USD`: `$32.00 USD`, `EUR`: `€52.00 EUR`).

### 4.2 3통화 상이한 PG사 분기 (Adapter 패턴)
주문서(`APP-08`) UI가 3개 PG사 SDK 코드에 종속되지 않도록 **전략(Adapter) 패턴**으로 추상화합니다.
1. 프론트가 `/api/v1/orders/prepare` 호출 (Redis 5분 Soft Lock 획득).
2. 백엔드가 고정 통화에 맞는 `{ pgProvider: 'KRW_PG' | 'USD_PG' | 'EUR_PG', merchantId, authParams, signature }` 반환.
3. 프론트는 `pgProvider`에 매핑된 어댑터(`KrwPgAdapter`, `UsdPgAdapter`, `EurPgAdapter`)의 `requestPayment(params)`만 호출.

### 4.3 오프라인 픽업 QR 캐싱 (`APP-10`)
- 공연장 네트워크 마비/로밍 데이터 소진 시에도 픽업 QR을 제시할 수 있어야 합니다.
- 주문 확정 시 발급된 픽업 QR 페이로드(서명된 1회성 토큰)와 주문 요약(주문번호, 부스, 품목 리스트)을 **로컬 스토리지(Capacitor Preferences/SQLite 또는 IndexedDB)**에 암호화 캐싱.
- 화면 진입 시 **Screen Wake Lock API** (또는 Capacitor Brightness 플러그인)로 화면 꺼짐 방지 및 최대 밝기 유도.

### 4.4 실시간 동기화 (WebSocket / SSE)
다음 4가지 이벤트는 새로고침 없이 즉시 UI에 반영되어야 합니다.
1. `ORDER_STATUS_CHANGED`: 스태프가 `준비중`으로 전환 → 고객 앱 `APP-09/10`의 **[주문 취소] 버튼 즉시 잠금**.
2. `STOCK_UPDATED / ITEM_SOLD_OUT`: 스태프가 품절 토글 → 고객 앱 `APP-03/04/07` 즉시 **SOLD OUT** 반영.
3. `NEW_ORDER_CREATED`: 고객 결제 완료 → 스태프 웹 `STAFF-03` 주문 현황판에 실시간 카드 추가.
4. `URGENT_NOTICE_PUBLISHED`: 관리자 긴급 공지 게시 → 고객 앱 상단 배너 즉시 노출.

### 4.5 현장 스태프 하드웨어 대응 (`apps/staff`)
- **입구 키오스크 (`STAFF-02`)**: Fullscreen API + Screen Wake Lock + PIN 해제 잠금 모드. 30초 TOTP 타이머는 서버 시간 오프셋(`serverTimeOffset`)으로 보정.
- **픽업 QR 스캔 (`STAFF-04`)**:
  - **USB 바코드 스캐너 (HID 키보드 웨지 모드)**: 포커스 없이도 고속 연속 입력(Enter 종료)을 감지하는 전역 리스너 구현.
  - **웹캠 스캔**: `@zxing/browser` 또는 `html5-qrcode` fallback + 기기 방전 대비 수동 주문번호/이메일 조회 지원.
  - **중복 수령 경고**: 이미 `PICKED_UP` 상태인 QR 스캔 시 시각적 경고 모달 + **Web Audio API 비프음** 즉시 출력.

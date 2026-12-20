# 03. 아키텍처 · TS 도메인 타입 · API 계약 명세 (v1.0)

> **문서 버전**: v1.0 (구 `02-architecture.md` + `04-api-contract.md` 통합본) | **최종 수정일**: 2026. 12. 20  
> **기획 기준서**: [01-customer-spec.md](./01-customer-spec.md) · [02-admin-spec.md](./02-admin-spec.md) · [04-decisions.md](./04-decisions.md)

본 문서는 **Vue 3 (`Nuxt` + `Tailwind CSS` + `shadcn-vue` + `Storybook`) 2서비스 모노레포 아키텍처**와 **FE(MSW 목업) ↔ BE API 인터페이스 계약 명세**를 단일 문서로 통합 관리합니다. 백엔드 협의 완료된 타입은 `packages/shared/src/types/`로 그대로 코드화합니다.

---

## 1. 시스템 및 모노레포 아키텍처 (`2원화`)

```mermaid
flowchart LR
    subgraph Monorepo["pnpm + Turborepo 모노레포 (2원화)"]
        UI["packages/ui<br/>공용 컴포넌트 + Storybook<br/>(2탭 환불/교환 · QR 뷰어 · 블러 오버레이)"]
        SH["packages/shared<br/>TS 타입 · i18n · 타임존/통화/세율 유틸 · MSW"]
        C["apps/customer<br/>사용자 페이지<br/>(Nuxt SPA · 모바일 웹 / Capacitor)"]
        A["apps/admin<br/>관리자·스태프 통합 반응형 웹<br/>(PC · 태블릿 · 스마트폰 카메라 QR)"]
        UI --> C & A
        SH --> C & A
    end

    subgraph Backend["백엔드 & 외부 연동 (Backend Team)"]
        API["REST API + WebSocket/SSE<br/>원자적 3분할 재고 · 온라인 GPS 검증 · RBAC"]
        PG1["KRW 국내 PG"]
        PG2["USD 글로벌 PG (3DS2)"]
        PG3["EUR 글로벌 PG (3DS2)"]
        FCM["FCM Push + S3 Presigned"]
        API --> PG1 & PG2 & PG3 & FCM
    end

    C & A --> API
```

### 1.1 디렉터리 구조

```text
onSiteMD/
├── docs/                        # 단일 기준 문서 4종 (01~04)
├── packages/
│   ├── ui/                      # Tailwind CSS + shadcn-vue(Reka UI) + Storybook
│   ├── shared/                  # TS 타입 · KO/EN i18n · 통화/세율/타임존 유틸 · API Client · MSW
│   └── config/                  # 공통 ESLint, Prettier, TypeScript, Tailwind 설정
└── apps/
    ├── customer/                # ① 사용자 페이지 (모바일 최우선 반응형 웹 / 하이브리드 확장)
    └── admin/                   # ② 관리자·스태프 통합 페이지 (PC · 태블릿 · 모바일 반응형)
```

### 1.2 핵심 기술 스택

| 영역 | 선택 기술 | 선정 이유 |
| :--- | :--- | :--- |
| **코어 프레임워크** | **Vue 3 + Nuxt** | 백엔드 팀 요청 스택 통일, 파일 기반 라우팅, 반응형 SPA/SSR 유연 지원 |
| **스타일 & UI** | **Tailwind CSS + `shadcn-vue`** | Reka UI 접근성 컴포넌트 소유, 디자인 확정 시 CSS 토큰 일괄 교체 |
| **UI 검증** | **Storybook (Vue 3 Vite)** | 블러 QR 오버레이 · 2탭 환불/교환 1:1 행 UI 등 핵심 컴포넌트 독립 검증 |
| **상태 / 캐시** | **Pinia + TanStack Query** | 클라이언트 상태(장바구니·언어·ACL)와 서버 상태(3분할 재고·주문) 분리 |
| **다국어 · 타임존** | **`@nuxtjs/i18n` + `Intl.DateTimeFormat`** | `KO/EN` 자동감지·수동전환, 행사별 IANA 타임존 정밀 렌더링 |
| **폼 검증 / 목업** | **`vee-validate` + `zod` / MSW** | 타입 안전 검증 및 백엔드 구축 전 로컬 전 시나리오 시뮬레이션 |

### 1.3 도메인 특화 핵심 기술 전략

- **행사 현지 타임존 · 고정 통화 · 가변 판매세율**: 모든 오픈/마감·정산 일자는 `event.timezone`(예: `Asia/Seoul`, `America/Phoenix`, `Europe/Berlin`) 기준 계산. 행사 고정 통화(`KRW`/`USD`/`EUR`) 및 `salesTaxRate`·`taxInclusive` 기준 세전/세액/세후 산출.
- **온라인결제 전용 GPS 검증 (`APP-07`)**:
  - `① 온라인 결제` 클릭 시 `navigator.geolocation.getCurrentPosition` 좌표를 서버로 전송해 Haversine 반경(기본 `300m`) 검증. 실패/오류 시 **GPS 예외 요청** 분기 *(요청·승인 방식 미정 — [04-decisions.md Q6](./04-decisions.md) 참조)*.
  - `② 현장 결제`는 오프라인 결제 데스크 방문 방식이므로 **GPS 체크 없이 바로 진행**.
- **현장결제 블러 더미 QR 오버레이 (`APP-10`)**: `PAYMENT_PENDING` 상태는 반드시 `pickupQrToken: null` 반환. 클라이언트는 정적 더미 QR 이미지(CSS `blur`) 위에 `현장결제 코드(A-042)` 카드 오버레이만 표시. 스태프 `[결제완료]` 시 `ONSITE_PAYMENT_CONFIRMED`로 블러 해제 & 실제 1회성 교환 QR 활성화(로컬 오프라인 캐시 + Screen Wake Lock).
- **스태프 카메라 QR 스캔 & USB 스캐너 (`ADMIN-06`)**: 모바일/태블릿 후면 카메라(`getUserMedia` + `@zxing/browser`/`html5-qrcode`, HTTPS 필수)로 교환 QR 스캔 → **스캔 즉시 고객 취소 잠금**, 중복 수령 시 적색 경고 + Web Audio 경고음, 카메라 불가 시 주문번호 직접 입력 폴백. PC/태블릿 `ADMIN-06 ①`은 USB HID 키보드 웨지 스캐너 지원.

---

## 2. 핵심 결제 · 픽업 · 교환/환불 시퀀스

```mermaid
sequenceDiagram
    autonumber
    actor Fan as 사용자 페이지 (customer)
    participant BE as 백엔드 API + DB/Redis
    participant PG as 통화별 PG (KRW/USD/EUR)
    actor Staff as 관리자·스태프 웹 (admin / ADMIN-06)

    alt ① 온라인 카드결제 (ONLINE — GPS 체크 필수)
        Fan->>BE: POST /events/{eventId}/gps/verify { lat, lng }
        alt 반경 외 / 단말 GPS 오류
            BE-->>Fan: 403 GPS_OUT_OF_RANGE
            Note over Fan,Staff: GPS 예외 요청 분기 (요청·승인 상세 방식 Q6 논의 중)
        end
        Fan->>BE: POST /orders/online/prepare { eventId, items[] }
        BE-->>Fan: 200 { orderId, pgProvider, subtotal, taxAmount, totalAmount, pgParams }
        Fan->>PG: 카드 결제 승인 (3DS2 / 국내 카드창)
        PG-->>Fan: pgAuthToken
        Fan->>BE: POST /orders/{orderId}/confirm { pgAuthToken }
        Note over BE: 판매 재고(saleStock) 원자적 차감 + 결제순번(#N) + 실제 1회성 QR 발급
        BE-->>Fan: 200 { status: "PAID", paymentSeq: 15, pickupQrToken }
    else ② 현장결제 (ONSITE — GPS 무관)
        Fan->>BE: POST /orders/onsite { eventId, items[] }
        Note over BE: 재고 미차감 · pickupQrToken = null (블러 더미 QR + A-042 오버레이)
        BE-->>Fan: 201 { orderId, orderNumber: "A-042", status: "PAYMENT_PENDING", pickupQrToken: null }
        Staff->>BE: POST /admin/onsite/orders/A-042/confirm-payment
        Note over BE: 판매 재고 원자적 차감 + 결제순번(#N) + 실제 1회성 교환 QR 발급
        BE--)Fan: WS/SSE: ONSITE_PAYMENT_CONFIRMED { status: "PAID", paymentSeq: 15, pickupQrToken }
    end

    Staff->>BE: POST /admin/onsite/pickup/verify-qr { pickupQrToken }
    Note over BE: 스캔 즉시 고객 자가 취소 잠금 & 중복 수령 검증
    BE-->>Staff: 200 OK { orderNumber, paymentSeq, items[], alreadyPickedUp: false }
    Staff->>BE: POST /admin/onsite/pickup/complete { orderId }
    BE--)Fan: WS/SSE: ORDER_STATUS_CHANGED ("PICKED_UP", QR 1회성 만료)

    opt 현장 교환 또는 환불 요청 (ADMIN-06 ③ / ADMIN-05)
        Staff->>BE: POST /admin/onsite/orders/{orderId}/exchange { units: [{ unitId, returnCondition: "DEFECTIVE", newSkuId }] }
        Note over BE: 회수(정상→판매+1 / 불량→불량+1) + 출고(판매→보류 순차 차감)
        BE--)Fan: WS/SSE: ORDER_STATUS_CHANGED & INVENTORY_UPDATED
    end
```

---

## 3. 공통 도메인 TypeScript 타입 (`packages/shared`)

```ts
export type Locale = 'KO' | 'EN';
export type LockedCurrency = 'KRW' | 'USD' | 'EUR';
export type PgProvider = 'KRW_DOMESTIC_PG' | 'USD_GLOBAL_PG' | 'EUR_GLOBAL_PG';
export type PaymentMethod = 'ONLINE' | 'ONSITE';
export type AccountRole = 'MASTER' | 'ADMIN' | 'STAFF';
export type ReturnCondition = 'NORMAL' | 'DEFECTIVE';

export type OrderStatus =
  | 'PAYMENT_PENDING'    // 현장결제 대기 (재고 미차감 · 블러 더미 QR + 현장결제 코드 오버레이)
  | 'ONSITE_LOCKED'      // 스태프 수동 안전 홀드 ON (POS 수납 중 임시 재고 제외 · 방치 30분 자동 해제 안전망/연장 가능)
  | 'REORDER_REQUIRED'   // 스태프 재주문 요청됨 (고객 APP_10_02 편집·퀵 상품 고르기 대기)
  | 'PAID'               // 결제완료 / 픽업 대기 (판매 재고 확정 차감 · 결제순번 부여 · 실제 1회성 QR 발급 · QR 스캔 전 취소 가능)
  | 'PICKED_UP'          // 수령완료 (스태프 QR 스캔 즉석 전달 확정 · 1회성 QR 만료)
  | 'PARTIALLY_REFUNDED' // 부분 환불 완료
  | 'REFUNDED'           // 전체 환불 완료
  | 'CANCELLED'          // 주문 취소 완료
  | 'EXPIRED';           // 현장결제 미결제 마감 만료

export interface EventSummary {
  eventId: string;
  nameKo: string;
  nameEn: string;
  eventDate: string;          // 'YYYY-MM-DD' (현지 타임존 기준 오픈일)
  timezone: string;           // IANA e.g. 'Asia/Seoul', 'America/Phoenix', 'Europe/Berlin'
  artists: Array<{ artistId: string; nameKo: string; nameEn: string }>; // 참여 아티스트(1팀=단독, 2팀+=합동)
  isVisibleToUser: boolean;
  isOpenToday: boolean;       // 서버가 timezone 기준으로 판정한 당일 오픈 여부
  currency: LockedCurrency;
  salesTaxRate: number;       // e.g. 10.0, 9.2, 0
  taxInclusive: boolean;      // true: 세금 포함가, false: 세금 별도 가산
  gpsEnabled: boolean;
  gpsRadiusMeter: number;     // default 300
  supportedPayments: PaymentMethod[];
}

export interface SkuInventory {
  skuId: string;
  totalInStock: number;       // 총 입고
  saleStock: number;          // 판매 가능 재고 (고객 노출 기준)
  holdStock: number;          // 보류 재고 (현장 교환 예비 · 한정 물량)
  soldQuantity: number;       // 순판매 수량
  damagedStock: number;       // 불량/분실 수량
  isForceSoldout: boolean;
}

export interface OrderDetailResponse {
  orderId: string;
  orderNumber: string;        // 현장결제 코드 겸용 e.g. 'A-042'
  paymentSeq: number | null;  // PAYMENT_PENDING 시 null, PAID 이후 #1, #2...
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  currency: LockedCurrency;
  subtotalAmount: number;
  salesTaxRate: number;
  taxAmount: number;
  totalAmount: number;
  pgReceiptUrl?: string | null; // 온라인 카드 PG 공식 매출전표 URL (현장결제 시 null)
  pickupQrToken: string | null; // PAYMENT_PENDING 시 반드시 null (보안 무결성)
  gpsStatus: 'VERIFIED' | 'EXEMPTED' | 'NOT_REQUIRED' | 'DISABLED';
  items: Array<{
    orderItemId: string;
    skuId: string;
    productNameKo: string;
    productNameEn: string;
    optionNameKo: string;
    optionNameEn: string;
    unitPrice: number;
    quantity: number;
    units: Array<{            // 1개 = 1행 [환불]/[교환] 2탭 UI 매핑용
      unitId: string;
      status: 'ACTIVE' | 'EXCHANGED' | 'REFUNDED';
    }>;
  }>;
}

export interface RefundRequest {
  reason: string;
  units: Array<{
    unitId: string;
    returnCondition: ReturnCondition; // NORMAL -> saleStock +1, DEFECTIVE -> damagedStock +1
  }>;
  onsitePosCancelConfirmed?: boolean; // 현장결제 건 환불 시 필수
}

export interface ExchangeRequest {
  reason?: string;
  units: Array<{
    unitId: string;
    returnCondition: ReturnCondition; // NORMAL -> 기존 sale +1, DEFECTIVE -> 기존 damaged +1
    newSkuId: string;                 // 동일 단가 · (sale+hold >= 1) 옵션, 출고는 sale -> hold 순차 차감
  }>;
}
```

---

## 4. 서비스별 REST API 엔드포인트 그룹

### A. 인증 · 회원 (`apps/customer`)
| Method | Endpoint | 설명 |
| :--- | :--- | :--- |
| `POST` | `/api/v1/auth/social/{provider}` | 소셜 로그인 (`google` / `apple` / `kakao`, 응답 `isNewUser`로 신규 시 3종 입력 분기) |
| `POST` | `/api/v1/auth/complete-profile` | 소셜 최초 가입 **필수 3종(`이름 · 이메일 · 휴대폰번호`)** 등록 (비밀번호 없음) |
| `POST` | `/api/v1/auth/email/login` | 이메일 + 비밀번호 로그인 (기존 회원 전용, 5회 실패 시 잠금/재설정 유도) |
| `GET` | `/api/v1/auth/email/check` | 이메일 회원가입 시 이메일 중복 여부 확인 (소셜 가입 계정 포함) |
| `POST` | `/api/v1/auth/email/signup` | 이메일 회원가입 (`이메일 · 비밀번호 · 이름 · 휴대폰번호 · 약관동의`, 가입 후 자동 로그인) |
| `POST` | `/api/v1/auth/password/reset-request` | 비밀번호 찾기 — 가입 이메일로 30분 유효 재설정 링크 발송 |
| `PATCH` | `/api/v1/users/me` / `/users/me/locale` | 회원 정보 수정 및 언어(`KO`/`EN`) 저장 |
| `DELETE` | `/api/v1/users/me` | 회원 탈퇴 (진행 중 주문·환불 존재 시 `409 Conflict`) |

### B. 행사 · 상품 · 온라인결제 GPS 검증 (`apps/customer`)
| Method | Endpoint | 설명 |
| :--- | :--- | :--- |
| `GET` | `/api/v1/events` | `isVisibleToUser: true` 노출 행사 목록 (`timezone`, `isOpenToday`, 통화/세율 포함) |
| `GET` | `/api/v1/events/{eventId}/products` | `1차 아티스트 > 2차 굿즈` 카테고리별 상품 목록 (`saleStock` 기준 실시간 품절) |
| `POST` | `/api/v1/events/{eventId}/gps/verify` | 온라인결제 시 기기 GPS 좌표 반경 검증 *(당일 예외 승인 회원은 자동 통과)* |
| `POST` | `/api/v1/events/{eventId}/gps-exemption-requests` | *(Q6 확정 시 세부 스펙 반영)* 온라인결제 GPS 실패 시 예외 요청 |

### C. 듀얼 결제 (`온라인` / `현장결제`) · 주문 · 취소 · 영수증 (`apps/customer`)
| Method | Endpoint | 설명 |
| :--- | :--- | :--- |
| `POST` | `/api/v1/orders/online/prepare` | 온라인 카드결제 주문 생성 & 행사 고정 통화 PG 파라미터 + 현지 판매세 산출 |
| `POST` | `/api/v1/orders/{orderId}/confirm` | PG 최종 승인 확정 → `saleStock` 원자적 차감 + 결제순번(`#N`) + 실제 1회성 교환 QR 발급 |
| `POST` | `/api/v1/orders/onsite` | **현장결제 대기 주문 생성 (GPS 무관)** (`PAYMENT_PENDING`, `pickupQrToken: null`, `orderNumber: 'A-042'`) |
| `PATCH` | `/api/v1/orders/{orderId}/onsite-items` | 현장결제 대기 상품 수정·퀵 담기 (기존 코드 `A-042` 유지 · 스태프 화면 실시간 갱신) |
| `GET` | `/api/v1/orders` / `/orders/{orderId}` | 내 주문 목록 및 통합 주문·결제 상세 *(현지 타임존 · `Sales Tax Rate` 세전/세액/세후 · 교환/부분환불 · 온라인 `pgReceiptUrl` 포함)* |
| `POST` | `/api/v1/orders/{orderId}/cancel` | `PAYMENT_PENDING` 또는 `PAID`(QR 스캔 전) 주문 고객 취소 (온라인 건 원승인 PG 취소 + `saleStock` 원복) |

### D. 1:1 문의 · 공지/FAQ · 알림함 (`apps/customer`)
| Method | Endpoint | 설명 |
| :--- | :--- | :--- |
| `POST` | `/api/v1/uploads/presigned-url` | 증빙 사진 업로드용 S3 Presigned URL 발급 (최대 3장) |
| `GET/POST/PATCH/DELETE` | `/api/v1/inquiries` | 1:1 문의 CRUD (`답변완료` 시 수정/삭제 `403`) |
| `GET` | `/api/v1/notices-faqs` | 설정 언어 기준 긴급 공지 배너 + 일반 공지 + FAQ 조회 |
| `GET/PATCH` | `/api/v1/notifications` | 최근 30일 푸시 히스토리(결제순 호출 · 현장결제 완료 · 환불 · CS 답변) 조회/읽음 처리 |

### E. 관리자 · 스태프 통합 백오피스 & 현장 작업 (`apps/admin` — `/api/v1/admin/...`)
*(세부 엔드포인트 및 권한별 ACL 전체 목록은 [02-admin-spec.md](./02-admin-spec.md) 참조)*

| 영역 | Method | 핵심 Endpoint | 설명 |
| :--- | :---: | :--- | :--- |
| **통합 인증** | `POST` | `/api/v1/admin/auth/login`, `/auth/me` | 마스터/관리자/스태프 단일 로그인 및 메뉴·세부탭 ACL/랜딩 정보 반환 |
| **대시보드** | `GET` | `/api/v1/admin/dashboard/summary` | 행사 현지 타임존 기준 매출(세전/세후)·주문/픽업/GPS예외·3분할 재고 임박 |
| **행사·GPS·세율** | `CRUD` | `/api/v1/admin/events`, `/events/{id}/visibility`, `/events/{id}/gps-exemptions` | 행사·타임존·통화·`salesTaxRate` 관리 및 온라인 GPS 예외 허용·해제 |
| **상품·3분할 재고** | `CRUD/POST` | `/api/v1/admin/artists`, `/goods-categories`, `/products`, `/inventory/{skuId}/warehousing`, `/convert-qty`, `/damaged`, `/toggle-soldout` | 아티스트·공용 굿즈 마스터, 행사 연동 상품 및 **`판매/보류/불량` 3분할 재고 (`Hold ↔ Sale` 전환 포함)** 제어 |
| **주문·2탭 환불/교환·정산** | `GET/POST` | `/api/v1/admin/orders`, `/orders/{id}/refund`, `/orders/{id}/exchange`, `/events/{id}/noshow-refund`, `/events/{id}/revenue/matrix`, `/revenue/export.xlsx` | 주문 조회, **1:1 행 단위 `[환불]`/`[교환]`**, 미수령 일괄 마감, **상품·일자별 정산 엑셀(`.xlsx`)** |
| **현장 스태프 작업 (`ADMIN-06`)** | `GET/POST` | `/api/v1/admin/onsite/orders/{code}`, `/hold` (수동 ON·30분/연장), `/release-hold`, `/request-reorder`, `/confirm-payment`, `/pickup/verify-qr`, `/pickup/complete`, `/onsite/orders/{id}/exchange`, `/refund` | 현장결제 코드 조회·스태프 수동 안전 홀드(30분)·재주문 요청·결제완료(교환 QR 생성), 카메라 QR 즉석 픽업, **현장 2탭 교환/환불** |
| **결제순 푸시·공지·회원·계정·CS·약관** | `CRUD/POST` | `/api/v1/admin/seq-pushes`, `/urgent-notices`, `/members`, `/accounts`, `/inquiries`, `/settings/terms` | 결제순 구간 푸시, 회원·GPS예외·구매이력, 통합 ACL 계정, CS 게시판, 약관 CMS |

---

## 5. 실시간 통신 이벤트 (`WebSocket` 또는 `SSE`)

| 이벤트명 | 수신 대상 | 페이로드 예시 |
| :--- | :--- | :--- |
| `ONSITE_REORDER_REQUESTED` | `customer` | `{ orderId, orderNumber: "A-042", shortageItems: [{ skuId, requestedQty, availableQty }] }` *(고객 `APP_10_02` 퀵 상품 고르기 자동 오픈)* |
| `ONSITE_ORDER_UPDATED` | `admin` | `{ orderId, orderNumber: "A-042", items[], totalAmount }` *(스태프 `ADMIN-06 ①` 화면 실시간 갱신 · 필요 시 수동 홀드 ON)* |
| `ONSITE_PAYMENT_CONFIRMED` | `customer`, `admin` | `{ orderId, orderNumber: "A-042", paymentSeq: 15, status: "PAID", pickupQrToken }` *(전역 주황 바 소멸 · 블러 해제 → 실제 교환 QR 활성)* |
| `ORDER_STATUS_CHANGED` | `customer`, `admin` | `{ orderId, status: "PAID" \| "PICKED_UP" \| "PARTIALLY_REFUNDED" \| "REFUNDED", pickupScanLocked?: boolean, updatedAt }` |
| `INVENTORY_UPDATED` | `customer`, `admin` | `{ productId, skuId, saleStock, holdStock, damagedStock, isForceSoldout }` *(고객 앱은 `saleStock` 기준 품절 표시)* |
| `EVENT_VISIBILITY_UPDATED` | `customer` | `{ eventId, isVisibleToUser, displayOrder }` |
| `URGENT_NOTICE_UPDATED` | `customer` | `{ noticeId, active, titleKo, titleEn, bodyKo, bodyEn }` |
| `GPS_EXEMPTION_APPROVED` | `customer`, `admin` | *(Q6 확정 시 반영)* `{ eventId, memberId, approvedAt }` |

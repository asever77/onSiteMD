# 04. 백엔드 ↔ 프론트엔드 API 협의 명세 (v1.0)

> **문서 버전**: v1.0 (1차 확정본 — `07-admin-spec.md` · `08-customer-spec.md` 완전 동기화) | **최종 수정일**: 2026. 12. 19

본 문서는 프론트엔드 선행 개발(MSW Mock)과 백엔드 API 설계를 병행하기 위한 **인터페이스 계약 명세**입니다.  
백엔드 팀과 리뷰 후 확정된 타입은 모노레포의 `packages/shared/src/types/`로 그대로 코드화합니다.

---

## 1. 핵심 결제 · GPS 예외 · 현장결제 · 픽업 · 교환/환불 시퀀스 (v2.2)

```mermaid
sequenceDiagram
    autonumber
    actor Fan as 사용자 페이지 (customer)
    participant BE as 백엔드 API + DB/Redis
    participant PG as 통화별 PG (KRW/USD/EUR)
    actor Staff as 관리자·스태프 웹 (admin / ADMIN-06)

    Fan->>BE: POST /events/{eventId}/gps/verify { lat, lng }
    alt 반경 외 / 단말 GPS 오류
        BE-->>Fan: 403 GPS_OUT_OF_RANGE
        Fan->>BE: POST /events/{eventId}/gps-exemption-requests
        BE-->>Fan: 201 { requestCode: "G-014", qrToken, expiresAt(+15m) }
        Staff->>BE: POST /admin/events/{eventId}/gps-exemptions/approve-qr { qrToken }
        BE--)Fan: WS/SSE: GPS_EXEMPTION_APPROVED (1인 한정 결제 활성화)
    end

    alt ① 온라인 카드결제 (ONLINE)
        Fan->>BE: POST /orders/online/prepare { eventId, items[] }
        BE-->>Fan: 200 { orderId, pgProvider, subtotal, taxAmount, totalAmount, pgParams }
        Fan->>PG: 카드 결제 승인 (3DS2 / 국내 카드창)
        PG-->>Fan: pgAuthToken
        Fan->>BE: POST /orders/{orderId}/confirm { pgAuthToken }
        Note over BE: 판매 재고(saleStock) 원자적 차감 + 결제순번(#N) 부여 + 1회성 QR 발급
        BE-->>Fan: 200 { status: "PAID", paymentSeq: 15, pickupQrToken }
    else ② 현장결제 (ONSITE)
        Fan->>BE: POST /orders/onsite { eventId, items[] }
        Note over BE: 재고 미차감 · pickupQrToken = null (클라이언트 블러 더미 QR + A-042 오버레이)
        BE-->>Fan: 201 { orderId, orderNumber: "A-042", status: "PAYMENT_PENDING", pickupQrToken: null }
        Staff->>BE: POST /admin/onsite/orders/A-042/confirm-payment
        Note over BE: 판매 재고 원자적 차감 + 결제순번(#N) + 실제 1회성 교환 QR 발급
        BE--)Fan: WS/SSE: ONSITE_PAYMENT_CONFIRMED { status: "PAID", paymentSeq: 15, pickupQrToken }
    end

    Staff->>BE: PATCH /admin/onsite/orders/{orderId}/status { status: "PACKING" }
    BE--)Fan: WS/SSE: ORDER_STATUS_CHANGED (고객 취소 즉시 잠금)
    Staff->>BE: PATCH /admin/onsite/orders/{orderId}/status { status: "READY" }
    BE--)Fan: FCM Push (KO/EN) + WS/SSE

    Staff->>BE: POST /admin/onsite/pickup/verify-qr { pickupQrToken }
    BE-->>Staff: 200 { orderNumber, paymentSeq, items[], alreadyPickedUp: false }
    Staff->>BE: POST /admin/onsite/pickup/complete { orderId }
    BE--)Fan: WS/SSE: ORDER_STATUS_CHANGED ("PICKED_UP", QR 1회성 만료)

    opt 현장 교환 또는 환불 요청 (ADMIN-06 ④ / ADMIN-05)
        Staff->>BE: POST /admin/onsite/orders/{orderId}/exchange { units: [{ unitId, returnCondition: "DEFECTIVE", newSkuId }] }
        Note over BE: 회수(정상→판매+1 / 불량→불량+1) + 출고(판매→보류 순차 차감)
        BE--)Fan: WS/SSE: ORDER_STATUS_CHANGED & INVENTORY_UPDATED
    end
```

---

## 2. 공통 도메인 TypeScript 타입 (`packages/shared`)

```ts
export type Locale = 'KO' | 'EN';
export type LockedCurrency = 'KRW' | 'USD' | 'EUR';
export type PgProvider = 'KRW_DOMESTIC_PG' | 'USD_GLOBAL_PG' | 'EUR_GLOBAL_PG';
export type PaymentMethod = 'ONLINE' | 'ONSITE';
export type AccountRole = 'MASTER' | 'ADMIN' | 'STAFF';
export type ReturnCondition = 'NORMAL' | 'DEFECTIVE';

export type OrderStatus =
  | 'PAYMENT_PENDING'    // 현장결제 대기 (재고 미차감 · 블러 더미 QR + 현장결제 코드 오버레이)
  | 'PAID'               // 결제완료 (판매 재고 차감 · 결제순번 부여 · 실제 1회성 QR 발급 · 고객 취소 가능)
  | 'PACKING'            // 준비중 (패킹 시작 → 고객 취소 잠금)
  | 'READY'              // 픽업대기 (FCM 호출 완료)
  | 'PICKED_UP'          // 수령완료 (1회성 QR 만료)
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

export interface GpsExemptionRequestResponse {
  requestId: string;
  requestCode: string;        // e.g. 'G-014'
  qrToken: string;            // 스태프 ADMIN-06 카메라 스캔용 토큰
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'EXPIRED';
  expiresAtIso: string;       // 생성 + 15분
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
  pickupQrToken: string | null; // PAYMENT_PENDING 시 반드시 null (보안 무결성)
  gpsStatus: 'VERIFIED' | 'EXEMPTED' | 'DISABLED';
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

## 3. 서비스별 REST API 엔드포인트 그룹

### A. 인증 · 회원 (`apps/customer`)
| Method | Endpoint | 설명 |
| :--- | :--- | :--- |
| `POST` | `/api/v1/auth/social/{provider}` / `/auth/login` | 소셜/이메일 로그인 (신규 회원 시 필수 3종 입력 여부 반환) |
| `POST` | `/api/v1/auth/complete-profile` | 최초 가입 **필수 3종(`이름 · 이메일 · 휴대폰번호`)** 등록 |
| `PATCH` | `/api/v1/users/me` / `/users/me/locale` | 회원 정보 수정 및 언어(`KO`/`EN`) 저장 |
| `DELETE` | `/api/v1/users/me` | 회원 탈퇴 (진행 중 주문·환불 존재 시 `409 Conflict`) |

### B. 행사 · 상품 · 결제 시 GPS 검증 & 예외 요청 (`apps/customer`)
| Method | Endpoint | 설명 |
| :--- | :--- | :--- |
| `GET` | `/api/v1/events` | `isVisibleToUser: true` 노출 행사 목록 (`timezone`, `isOpenToday`, 통화/세율 포함) |
| `GET` | `/api/v1/events/{eventId}/products` | `1차 아티스트 > 2차 굿즈` 카테고리별 상품 목록 (`saleStock` 기준 실시간 품절) |
| `POST` | `/api/v1/events/{eventId}/gps/verify` | 결제 시점 기기 GPS 좌표 반경 검증 *(당일 예외 승인 회원은 자동 통과)* |
| `POST` | `/api/v1/events/{eventId}/gps-exemption-requests` | GPS 실패 시 **`예외 요청 QR` + 코드(`G-014`, 15분 만료)** 발급 |
| `GET` | `/api/v1/events/{eventId}/gps-exemption-requests/me` | 내 GPS 예외 요청 승인 상태 폴링/새로고침 |

### C. 듀얼 결제 (`온라인` / `현장결제`) · 주문 · 취소 · 영수증 (`apps/customer`)
| Method | Endpoint | 설명 |
| :--- | :--- | :--- |
| `POST` | `/api/v1/orders/online/prepare` | 온라인 카드결제 주문 생성 & 행사 고정 통화 PG 파라미터 + 현지 판매세 산출 |
| `POST` | `/api/v1/orders/{orderId}/confirm` | PG 최종 승인 확정 → `saleStock` 원자적 차감 + 결제순번(`#N`) + 실제 1회성 교환 QR 발급 |
| `POST` | `/api/v1/orders/onsite` | **현장결제 대기 주문 생성** (`PAYMENT_PENDING`, `pickupQrToken: null`, `orderNumber: 'A-042'`) |
| `GET` | `/api/v1/orders` / `/orders/{orderId}` | 내 주문 목록 및 상세 *(현장결제 대기 시 `pickupQrToken: null` → 결제완료 시 실제 토큰 반환)* |
| `GET` | `/api/v1/orders/{orderId}/receipt` | 국/영문 전자영수증 (현지 타임존 · `Sales Tax Rate` 세전/세액/세후 · 교환/부분환불 내역) |
| `POST` | `/api/v1/orders/{orderId}/cancel` | `PAYMENT_PENDING` 또는 `PAID` 주문 고객 취소 (온라인 건 원승인 PG 취소 + `saleStock` 원복) |

### D. 1:1 문의 · 공지/FAQ · 알림함 (`apps/customer`)
| Method | Endpoint | 설명 |
| :--- | :--- | :--- |
| `POST` | `/api/v1/uploads/presigned-url` | 증빙 사진 업로드용 S3 Presigned URL 발급 (최대 3장) |
| `GET/POST/PATCH/DELETE` | `/api/v1/inquiries` | 1:1 문의 CRUD (`답변완료` 시 수정/삭제 `403`) |
| `GET` | `/api/v1/notices-faqs` | 설정 언어 기준 긴급 공지 배너 + 일반 공지 + FAQ 조회 |
| `GET/PATCH` | `/api/v1/notifications` | 최근 30일 푸시 히스토리(결제순 호출 · 현장결제 완료 · 픽업 · 환불 · CS 답변) 조회/읽음 처리 |

### E. 관리자 · 스태프 통합 백오피스 & 현장 작업 (`apps/admin` — `/api/v1/admin/...`)
*(세부 엔드포인트 전체 목록은 [07-admin-spec.md §7.1](file:///c:/Users/조현민/OneDrive/문서/Project/onSiteMD/CODE-APP/docs/07-admin-spec.md#L665-L693) 참조)*

| 영역 | Method | 핵심 Endpoint | 설명 |
| :--- | :---: | :--- | :--- |
| **통합 인증** | `POST` | `/api/v1/admin/auth/login`, `/auth/me` | 마스터/관리자/스태프 단일 로그인 및 메뉴·세부탭 ACL/랜딩 정보 반환 |
| **대시보드** | `GET` | `/api/v1/admin/dashboard/summary` | 행사 현지 타임존 기준 매출(세전/세후)·주문/픽업/GPS예외·3분할 재고 임박 |
| **행사·GPS·세율** | `CRUD` | `/api/v1/admin/events`, `/events/{id}/visibility`, `/events/{id}/gps-exemptions`, `/gps-exemptions/approve-qr` | 행사·타임존·통화·`salesTaxRate` 관리 및 **GPS 예외 대기열·QR 스캔 승인·수동 등록·해제** |
| **상품·3분할 재고** | `CRUD/POST` | `/api/v1/admin/categories`, `/products`, `/inventory/{skuId}/warehousing`, `/convert-qty`, `/damaged`, `/toggle-soldout` | 카테고리·상품 및 **`판매/보류/불량` 3분할 재고 (`Hold ↔ Sale` 전환 포함)** 제어 |
| **주문·2탭 환불/교환·정산** | `GET/POST` | `/api/v1/admin/orders`, `/orders/{id}/refund`, `/orders/{id}/exchange`, `/events/{id}/noshow-refund`, `/events/{id}/revenue/matrix`, `/revenue/export.xlsx` | 주문 조회, **1:1 행 단위 `[환불]`/`[교환]`**, 미수령 일괄 마감, **상품·일자별 정산 엑셀(`.xlsx`)** |
| **현장 스태프 작업 (`ADMIN-06`)** | `GET/POST/PATCH` | `/api/v1/admin/onsite/pending-payments`, `/orders/{orderNumber}/confirm-payment`, `/packing-queue`, `/pickup/verify-qr`, `/pickup/complete`, `/onsite/orders/{id}/exchange`, `/onsite/orders/{id}/refund` | 현장결제 완료(실제 QR 생성), 패킹 주문판, 카메라 QR 픽업, **현장 2탭 교환/환불** |
| **결제순 푸시·공지·회원·계정·CS·약관** | `CRUD/POST` | `/api/v1/admin/seq-pushes`, `/urgent-notices`, `/members`, `/accounts`, `/inquiries`, `/settings/terms` | 결제순 구간 푸시, 회원·GPS예외·구매이력, 통합 ACL 계정, CS 게시판, 약관 CMS |

---

## 4. 실시간 통신 이벤트 (`WebSocket` 또는 `SSE`)

| 이벤트명 | 수신 대상 | 페이로드 예시 |
| :--- | :--- | :--- |
| `GPS_EXEMPTION_APPROVED` | `customer`, `admin` | `{ eventId, memberId, requestId, requestCode: "G-014", approvedAt }` *(해당 고객 1명 `[결제 계속하기]` 즉시 활성)* |
| `ONSITE_PAYMENT_CONFIRMED` | `customer`, `admin` | `{ orderId, orderNumber: "A-042", paymentSeq: 15, status: "PAID", pickupQrToken }` *(블러 해제 → 실제 교환 QR 활성)* |
| `ORDER_STATUS_CHANGED` | `customer`, `admin` | `{ orderId, status: "PACKING" \| "READY" \| "PICKED_UP" \| "PARTIALLY_REFUNDED" \| "REFUNDED", updatedAt }` |
| `INVENTORY_UPDATED` | `customer`, `admin` | `{ productId, skuId, saleStock, holdStock, damagedStock, isForceSoldout }` *(고객 앱은 `saleStock` 기준 품절 표시)* |
| `EVENT_VISIBILITY_UPDATED` | `customer` | `{ eventId, isVisibleToUser, displayOrder }` |
| `URGENT_NOTICE_UPDATED` | `customer` | `{ noticeId, active, titleKo, titleEn, bodyKo, bodyEn }` |

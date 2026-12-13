# 04. 백엔드 ↔ 프론트엔드 API 협의 명세 (Draft v1)

본 문서는 프론트엔드 선행 개발(MSW Mock)과 백엔드 API 설계를 병행하기 위한 **인터페이스 계약 초안**입니다.
백엔드 팀과 리뷰 후 확정된 타입은 추후 모노레포의 `packages/shared/src/types/`로 그대로 코드화합니다.

---

## 1. 핵심 결제·픽업 시퀀스 (Pass → 5분 락 → 3PG → 취소잠금 → 픽업)

```mermaid
sequenceDiagram
    autonumber
    actor Fan as 고객 앱 (customer)
    participant BE as 백엔드 API + Redis
    participant PG as 통화별 PG (KRW/USD/EUR)
    actor Staff as 스태프 웹 (staff)

    Fan->>BE: POST /pass/verify (30초 TOTP 페이로드)
    BE-->>Fan: 200 OK { purchasePassJwt, expiresAt(+2h) }

    Fan->>BE: POST /orders/prepare (Header: X-Purchase-Pass)
    Note over BE: Redis 5분 Soft Lock 획득<br/>고정 통화(KRW/USD/EUR) 기반 PG 파라미터 생성
    BE-->>Fan: 200 OK { orderId, lockExpiresAt(+5m), pgProvider, pgParams }

    Fan->>PG: 카드 결제 요청 (3DS2 / 국내 카드창)
    PG-->>Fan: 결제 인증 완료 토큰
    Fan->>BE: POST /orders/{orderId}/confirm (pgAuthToken)
    BE->>PG: 최종 승인 요청
    PG-->>BE: 승인 완료 (approvalNo, cardBrand)
    BE-->>Fan: 200 OK { status: "PAID", pickupQrToken (오프라인 캐시용) }
    BE--)Staff: WS/SSE: NEW_ORDER_CREATED

    Staff->>BE: PATCH /staff/orders/{orderId}/status { status: "PACKING" }
    BE--)Fan: WS/SSE: ORDER_STATUS_CHANGED (취소 버튼 즉시 잠금)

    Staff->>BE: PATCH /staff/orders/{orderId}/status { status: "READY" }
    BE--)Fan: FCM Push (고객 설정 언어 KO/EN) + WS/SSE

    Staff->>BE: POST /staff/pickup/verify { pickupQrToken }
    BE-->>Staff: 200 OK { orderItems[], alreadyPickedUp: false }
    Staff->>BE: POST /staff/pickup/{orderId}/complete
    Note over BE: 상태 PICKED_UP 확정 & 1회성 QR 즉시 만료
    BE--)Fan: WS/SSE: ORDER_STATUS_CHANGED ("PICKED_UP")
```

---

## 2. 공통 도메인 TypeScript 타입 초안 (`packages/shared`)

```ts
export type Locale = 'KO' | 'EN';
export type LockedCurrency = 'KRW' | 'USD' | 'EUR';
export type PgProvider = 'KRW_DOMESTIC_PG' | 'USD_GLOBAL_PG' | 'EUR_GLOBAL_PG';

export type OrderStatus =
  | 'PAID'       // 결제완료 (고객 취소 가능)
  | 'PACKING'    // 준비중 (패킹 시작 → 고객 취소 잠금)
  | 'READY'      // 픽업대기 (FCM 호출 완료)
  | 'PICKED_UP'  // 수령완료 (1회성 QR 만료)
  | 'CANCELLED'; // 전체 취소 완료

export type StaffRole =
  | 'CHECKIN_KIOSK' // 입구 TOTP 키오스크 전용
  | 'PACKING_PICKUP' // 패킹·픽업·현장 재고/교환
  | 'CS_SETTLEMENT'  // CS·환불·정산·공지
  | 'SUPER_ADMIN';   // 행사/상품/스태프 마스터 포함 전체 권한

export interface RegionBootstrapResponse {
  detectedCountry: string;          // e.g. 'KR', 'DE', 'US'
  lockedCurrency: LockedCurrency;   // 변경 불가 고정 통화
  pgProvider: PgProvider;           // 자동 매핑 PG 식별자
  suggestedLocale: Locale;          // 초기 제안 언어 (사용자 수동 변경 가능)
  serverTimeIso: string;            // TOTP/카운트다운 오차 보정용 서버 시각
}

export interface PurchasePass {
  token: string;                    // JWT (X-Purchase-Pass 헤더 전송)
  eventId: string;
  issuedAtKst: string;
  expiresAtIso: string;             // 발급 + 7,200초
}

export interface OrderPrepareResponse {
  orderId: string;
  orderNumber: string;              // e.g. 'A-042'
  lockExpiresAtIso: string;         // Redis 5분 Soft Lock 만료 시각
  currency: LockedCurrency;
  totalAmount: number;
  pgProvider: PgProvider;
  pgParams: Record<string, string>; // PG SDK별 서명키/가맹점 MID 등
}
```

---

## 3. 서비스별 REST API 엔드포인트 그룹 (초안)

### A. 공통 / 인증 / 지역 (`customer`)
| Method | Endpoint | 설명 |
| :--- | :--- | :--- |
| `GET` | `/api/v1/bootstrap/region` | GeoIP/국가코드 기반 **고정 통화(`KRW/USD/EUR`)** 및 서버 시각 반환 |
| `POST` | `/api/v1/auth/social/{provider}` | Google / Apple / Kakao OAuth 로그인 |
| `PATCH` | `/api/v1/users/me/locale` | 사용자 수동 언어 설정(`KO` / `EN`) 저장 (푸시 알림 언어 동기화) |
| `DELETE` | `/api/v1/users/me` | 회원 탈퇴 (진행 중 주문/환불 존재 시 `409 Conflict` 반환) |

### B. 행사 · 상품 · Purchase Pass (`customer`)
| Method | Endpoint | 설명 |
| :--- | :--- | :--- |
| `GET` | `/api/v1/events` | 진행 중 / 예정 행사 목록 (KST 운영시간 포함) |
| `GET` | `/api/v1/events/{eventId}/products` | 카테고리별 상품 목록 (고정 통화 가격, `max_per_user`, 실시간 품절 여부) |
| `POST` | `/api/v1/pass/verify` | 입구 30초 TOTP QR 페이로드 검증 → 2시간 `Purchase Pass` 발급 |
| `GET` | `/api/v1/pass/status` | 현재 활성 Pass 잔여 시간 조회 |

### C. 장바구니 · 5분 Soft Lock · 3PG 결제 · 취소 · 영수증 (`customer`)
| Method | Endpoint | 설명 |
| :--- | :--- | :--- |
| `POST` | `/api/v1/orders/prepare` | **Redis 5분 Soft Lock 획득** + 고정 통화별 PG 파라미터 발급 (`X-Purchase-Pass` 필수) |
| `POST` | `/api/v1/orders/{orderId}/release-lock` | 결제 이탈/실패 시 Redis 락 즉시 해제 |
| `POST` | `/api/v1/orders/{orderId}/confirm` | PG 최종 승인 확정 + 오프라인 캐시용 1회성 픽업 QR 토큰 발급 |
| `GET` | `/api/v1/orders` | 내 주문 목록 (상태 필터, 승인 통화/카드 브랜드 포함) |
| `GET` | `/api/v1/orders/{orderId}/receipt` | 국/영문 전자영수증 조회 (과세/면세 VAT, PG사, 승인번호, 부분취소 내역) |
| `POST` | `/api/v1/orders/{orderId}/cancel` | `PAID` 상태 주문 전체/부분 취소 (원승인 PG 자동 라우팅 + 재고 원복) |

### D. 1:1 문의 · 공지/FAQ · 알림함 (`customer`)
| Method | Endpoint | 설명 |
| :--- | :--- | :--- |
| `POST` | `/api/v1/uploads/presigned-url` | 불량 증빙 사진 업로드용 S3 Presigned URL 발급 (최대 3장) |
| `GET/POST/PATCH/DELETE` | `/api/v1/inquiries` | 1:1 문의 CRUD (답변완료 시 수정/삭제 `403` 차단) |
| `GET` | `/api/v1/notices-faqs` | 설정 언어 기준 긴급 공지 배너 + 일반 공지 + FAQ 조회 |
| `GET/PATCH` | `/api/v1/notifications` | 최근 30일 FCM 푸시 히스토리 조회 및 모두 읽음 처리 |

### E. 현장 스태프 오퍼레이션 (`staff`)
| Method | Endpoint | 설명 |
| :--- | :--- | :--- |
| `POST` | `/api/v1/staff/auth/login` | 사번/이메일 + 비밀번호 + **현장 2차 PIN** 로그인 (RBAC 권한 반환) |
| `GET` | `/api/v1/staff/events/{eventId}/totp-qr` | 입구 키오스크 30초 TOTP 페이로드 & 실시간 체크인 집계(`KO/EN`) |
| `POST` | `/api/v1/staff/events/{eventId}/totp-rotate` | 시드 유출 의심 시 즉시 강제 회전 |
| `GET` | `/api/v1/staff/orders` | 실시간 주문 현황판 (상태·통화 필터, 주문번호 검색) |
| `PATCH` | `/api/v1/staff/orders/{orderId}/status` | `PACKING`(취소 잠금) / `READY`(국/영 픽업 푸시) 전환 + 재호출 푸시 |
| `POST` | `/api/v1/staff/pickup/verify` | 픽업 QR 검증 (중복 수령 시 `alreadyPickedUp: true` + 이전 수령 시각 반환) |
| `POST` | `/api/v1/staff/pickup/{orderId}/complete` | 수령 완료 확정(`PICKED_UP`) 및 QR 만료 |
| `GET/PATCH` | `/api/v1/staff/inventory` | 옵션별 RDB/선점중/가용재고 조회, 증감, 원클릭 `SOLD OUT` 토글, `Redis↔RDB` 동기화 |
| `POST` | `/api/v1/staff/orders/{orderId}/exchange` | 현장 불량 1:1 정상품 교환 기록 |

### F. 백오피스 관리자 (`admin`)
| Method | Endpoint | 설명 |
| :--- | :--- | :--- |
| `CRUD` | `/api/v1/admin/events`, `/booths` | 행사·운영시간(KST)·부스 마스터 관리 |
| `CRUD` | `/api/v1/admin/categories`, `/products` | 카테고리 정렬, 상품/SKU, 통화별 고정가(`KRW/USD/EUR`), 1인 한도 관리 |
| `CRUD` | `/api/v1/admin/staff-accounts` | 스태프 계정, RBAC 역할, 2차 PIN 초기화 |
| `POST` | `/api/v1/admin/refunds/partial` | 원승인 통화 PG 부분 환불 실행 |
| `POST` | `/api/v1/admin/events/{eventId}/noshow-refund` | `20:00 KST` 마감 후 미수령 건 통화별 일괄 환불 & 정산 대사 |
| `GET/POST` | `/api/v1/admin/inquiries` | 1:1 문의 조회(영문 원문 + 한국어 번역 병기) 및 템플릿 답변 등록 |
| `CRUD` | `/api/v1/admin/notices`, `/faqs` | 국/영 긴급 공지 배너 실시간 게시(전체 Pass 푸시 옵션) 및 FAQ 관리 |
| `GET` | `/api/v1/admin/audit-logs` | `staff_id` 기준 전 작업 감사 로그 조회 |

---

## 4. 실시간 통신 이벤트 (`WebSocket` 또는 `SSE`)

| 이벤트명 | 수신 대상 | 페이로드 예시 |
| :--- | :--- | :--- |
| `ORDER_CREATED` | `staff` | `{ orderId, orderNumber, currency, itemsCount, createdAt }` |
| `ORDER_STATUS_CHANGED` | `customer`, `staff` | `{ orderId, status: 'PACKING' \| 'READY' \| 'PICKED_UP', updatedAt }` |
| `INVENTORY_UPDATED` | `customer`, `staff` | `{ productId, skuId, availableStock, isForcedSoldOut }` |
| `URGENT_NOTICE_UPDATED` | `customer` | `{ noticeId, active, titleKo, titleEn, bodyKo, bodyEn }` |
| `CHECKIN_METRICS_UPDATED` | `staff` (키오스크) | `{ totalIssued, activePassCount, koCount, enCount }` |

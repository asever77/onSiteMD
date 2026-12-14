# 06. FE ↔ BE 1차 API 및 협업 협의 아젠다

> 본 문서는 백엔드 팀과 1차 킥오프/API 협의 시 바로 공유하고, 결정 사항을 체크하기 위한 회의 아젠다입니다.
> 미팅 확정 내용은 [`05-decisions.md`](./05-decisions.md) 및 [`04-api-contract.md`](./04-api-contract.md)에 최종 반영합니다.

---

## 0. 미팅 목적
- `docs/`에 정리된 v3.3 기준 기획/API 초안 리뷰 및 **FE 선행 개발(MSW)을 위한 최소 인터페이스 계약 확정**
- Phase 2 착수 전 블로커 항목(PG, 실시간 통신, 인증, 테스트 환경) 결정

### 사전 참고 문서
- 전체 정책/플로우: [`01-project-overview.md`](./01-project-overview.md)
- 시스템/FE 아키텍처: [`02-architecture.md`](./02-architecture.md)
- 전체 화면 명세(32종): [`03-screens-spec.md`](./03-screens-spec.md)
- API/타입 초안: [`04-api-contract.md`](./04-api-contract.md)
- 의사결정 및 미결정 체크리스트: [`05-decisions.md`](./05-decisions.md)

---

## 1. API 공통 규약 및 인증 (착수 전 필수 합의)

- [ ] **공통 응답 / 에러 포맷**
  - 성공 응답 래핑 여부 (예: `{ data, meta }` vs 리소스 바로 반환)
  - 에러 응답 규격 및 **에러 코드 체계** (`KO/EN` 다국어 에러 메시지 매핑용 — 예: `PASS_EXPIRED`, `LOCK_EXPIRED`, `ORDER_ALREADY_PACKING`, `ALREADY_PICKED_UP`, `ACTIVE_ORDER_EXISTS`)
  - 필드 네이밍 (`camelCase` vs `snake_case`), 날짜 포맷 (ISO 8601 UTC 기준 + KST 표기), 페이지네이션 규격 (Cursor vs Offset)
- [ ] **인증·인가 방식**
  - 고객 소셜 로그인(Google / Apple / Kakao) 후 토큰 전달 방식: `Authorization: Bearer` vs `HttpOnly Cookie` + Refresh Token 갱신 흐름
  - 현장 `Purchase Pass`(2시간 JWT) 전달 헤더: `X-Purchase-Pass` 사용 여부
  - 스태프 2차 PIN 로그인 및 RBAC 역할 Enum 확정 (`CHECKIN_KIOSK` / `PACKING_PICKUP` / `CS_SETTLEMENT` / `SUPER_ADMIN`)
- [ ] **API 문서화 도구**
  - Swagger(OpenAPI 3.0) 제공 여부 및 갱신 시점 (TS 타입 자동 생성/동기화 가능 여부)

---

## 2. 도메인 핵심 연동 스펙 확정 (`05-decisions.md` 기반)

### ① 3통화 PG사 및 결제 시퀀스 (`Q2`)
- [ ] `KRW` / `USD` / `EUR` 각각 확정(또는 후보) PG사 및 MID 구조 (USD/EUR 멀티통화 단일 PG 여부)
- [ ] **결제창 호출 방식**: 리다이렉트 방식 vs 인앱 SDK 팝업 방식
  - *(체크포인트: 고객 앱이 하이브리드 WebView 기반일 경우 해외 카드 3DS2 팝업 호환성 확인 필요)*
- [ ] `POST /orders/prepare` (Redis 5분 Soft Lock) → PG 인증 → `POST /orders/{id}/confirm` / 이탈 시 `release-lock` 흐름 및 락 만료 직전 경합 처리 확인

### ② 위치 기반 고정 통화 판별 & 테스트 환경 (`Q3`)
- [ ] 접속 국가 판별 방식 (Cloudflare `CF-IPCountry` / CloudFront / MaxMind 등) 및 `GET /api/v1/bootstrap/region` 응답 스펙 (`serverTimeIso` 포함 여부)
- [ ] **개발/QA 테스트 편의 기능**: 한국에서 `USD` / `EUR` 화면과 PG 흐름을 테스트할 수 있도록 Dev/Staging 환경 전용 **국가 오버라이드 헤더** (예: `X-Debug-Country: US | DE | KR`) 지원 가능 여부

### ③ 실시간 통신 프로토콜 (`Q4`)
- [ ] **SSE vs WebSocket** 중 선택 (인증 토큰 전달 방식 및 재연결 전략 포함)
- [ ] 5종 이벤트 페이로드 확인:
  - `ORDER_CREATED`
  - `ORDER_STATUS_CHANGED` (패킹 시작 시 취소 즉시 잠금)
  - `INVENTORY_UPDATED` (품절 즉시 반영)
  - `URGENT_NOTICE_UPDATED`
  - `CHECKIN_METRICS_UPDATED`

### ④ TOTP QR & 오프라인 픽업 QR 스펙 (`Q6`)
- [ ] 입구 키오스크 30초 TOTP QR 페이로드 포맷 및 서버 시간 보정(`serverTimeIso`), 네트워크 지연 유예(10초) 기준
- [ ] 고객 앱 오프라인 캐싱용 픽업 QR 페이로드 형식 (서명된 1회성 토큰 등) 및 스태프 스캔(`STAFF-04`) 시 온라인 전제 여부

### ⑤ 파일 업로드 및 푸시 알림
- [ ] 1:1 문의 사진 첨부(`APP-15`, 최대 3장): S3 Presigned URL 발급 API 규격 (허용 MIME 타입, 최대 파일 용량, 업로드 완료 후 URL 전달 방식)
- [ ] FCM 디바이스 토큰 등록/갱신 API 및 푸시 딥링크 페이로드 규격 (`APP-10` 주문상세, `APP-16` 문의상세 등)

---

## 3. 협업 방식 · MVP 범위 · 개발 환경

- [ ] **1차 오픈(MVP) 범위 확인 (`Q1`, `Q5`)**
  - 고객 앱(`apps/customer`) 하이브리드(Nuxt SPA + Capacitor) 방식 합의
  - 관리자 백오피스(`ADMIN-01~07`) 중 1차 오픈에 UI로 반드시 구현할 범위 vs DB 시드로 대체할 범위
- [ ] **병렬 개발 및 연동 순서**
  - 우선 구현할 핵심 API 순서 합의:
    1. `region bootstrap` + 로그인 + 행사/상품 목록
    2. TOTP QR 발급/검증 (`Purchase Pass`)
    3. 5분 Soft Lock + 3PG 결제 + 주문 목록/취소/영수증
    4. 스태프 현황판(`PACKING`/`READY`) + 실시간 이벤트 + 픽업 스캔 + 재고/품절
    5. 1:1 문의 / 공지·FAQ / 관리자 정산·일괄환불
  - FE는 합의된 스펙 기반으로 **MSW 목업 선행 개발** → BE Dev 서버 오픈 API부터 순차 연동
- [ ] **개발 환경 세팅 요청**
  - Dev API Base URL & CORS 허용 Origin (`http://localhost:3000~3002` 등)
  - 테스트용 계정(고객/스태프/관리자) 및 PG 샌드박스 테스트 카드 정보 공유 시점
  - API 스펙 변경 시 공유 채널 (GitHub/GitLab Issue 또는 PR 리뷰 기준)

---

## 4. 미팅 결과 메모 (협의 후 작성)

| 항목 | 확정 내용 | 담당자 | 비고 |
| :--- | :--- | :--- | :--- |
| 공통 응답/에러 포맷 | | | |
| 인증 토큰 전달 방식 | | | |
| 3통화 PG사 및 결제창 방식 | | | |
| GeoIP & 테스트 헤더 | | | |
| 실시간 프로토콜 (SSE/WS) | | | |
| 오프라인 픽업 QR 스펙 | | | |
| MVP 1차 범위 | | | |

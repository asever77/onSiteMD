# 06. FE ↔ BE 1차 API 및 협업 협의 아젠다 (v1.0)

> **문서 버전**: v1.0 (1차 확정 기획 기준) | **최종 수정일**: 2026. 12. 19  
> 본 문서는 백엔드 팀과 1차 킥오프/API 협의 시 바로 공유하고 결정 사항을 체크하기 위한 회의 아젠다입니다.  
> 미팅 확정 내용은 [`05-decisions.md`](./05-decisions.md) 및 [`04-api-contract.md`](./04-api-contract.md)에 반영합니다.

---

## 0. 미팅 목적
- `docs/`에 1차 확정된 **v1.0 기획서 세트(2원화: `apps/customer` + `apps/admin`)** 리뷰 및 **FE 선행 개발(MSW)을 위한 최소 인터페이스 계약 확정**
- 스토리보드 → 목업 코드 → 개발 착수 전 블로커 항목(PG/판매세, 실시간 통신, GPS 예외 QR, 3분할 재고 동시성, 정산 엑셀) 결정

### 사전 참고 문서 (v1.0 확정본)
- 전체 정책/플로우: [`01-project-overview.md`](./01-project-overview.md)
- 시스템/FE 아키텍처 (2원화): [`02-architecture.md`](./02-architecture.md)
- 전체 화면 IA 요약: [`03-screens-spec.md`](./03-screens-spec.md)
- API/타입 명세: [`04-api-contract.md`](./04-api-contract.md)
- 의사결정(ADR) 및 오픈 질문: [`05-decisions.md`](./05-decisions.md)
- 관리자·스태프 통합 상세 기획서: [`07-admin-spec.md`](./07-admin-spec.md)
- 사용자 페이지 상세 기획서: [`08-customer-spec.md`](./08-customer-spec.md)

---

## 1. API 공통 규약 및 인증 (착수 전 필수 합의)

- [ ] **공통 응답 / 에러 포맷**
  - 성공 응답 래핑 여부 (`{ data, meta }` vs 리소스 직접 반환)
  - 다국어(`KO/EN`) 매핑용 **표준 에러 코드 체계**: `GPS_OUT_OF_RANGE`, `GPS_EXEMPTION_EXPIRED`, `INSUFFICIENT_SALE_STOCK`, `INSUFFICIENT_EXCHANGE_STOCK`, `ORDER_ALREADY_PACKING`, `ALREADY_PICKED_UP`, `EVENT_NOT_OPEN_TODAY`, `ACTIVE_ORDER_EXISTS`
  - 필드 네이밍(`camelCase` vs `snake_case`), 시각 포맷(ISO 8601 UTC + 행사 `timezone` 변환 규칙), 페이지네이션 규격
- [ ] **인증 · 인가 방식**
  - 사용자 페이지(`apps/customer`): 소셜(Google/Apple/Kakao)·이메일 로그인 + **필수 3종(`이름·이메일·휴대폰번호`)** 미입력 회원 처리 흐름, 토큰 전달 방식(`Bearer` vs `HttpOnly Cookie`)
  - 관리자·스태프 통합 페이지(`apps/admin`): 단일 로그인(`/api/v1/admin/auth/login`), 5회 실패 15분 잠금 · 8시간 세션, **`ADMIN_MENU_PERMISSION`(메뉴·`ADMIN-06` 4개 세부탭·교환/환불·GPS예외 승인 분리 ACL)** 응답 규격 및 공용기기 4자리 PIN 전환 방식
- [ ] **API 문서화 도구**: OpenAPI 3.0(Swagger) 제공 여부 및 TS 타입 자동 동기화 방식

---

## 2. 도메인 핵심 연동 스펙 확정 (`05-decisions.md` 기반)

### ① 3통화 PG사 · 현지 판매세율(`salesTaxRate`) · 결제 시점 재고 차감 (`Q2`)
- [ ] `KRW` / `USD` / `EUR` 각각 확정 PG사 및 결제창 호출 방식(리다이렉트 vs SDK 팝업 — 모바일 웹/WebView 3DS2 호환성 확인)
- [ ] **현지 판매세 반올림 규칙**: `taxInclusive: false`(미국 등 세금 별도 가산) 행사에서 세전 금액 × `salesTaxRate` 계산의 반올림 규칙(`HALF_UP`, 소수점 2자리) 확정 및 POS `\$0.01` 단수 오차 처리 확인
- [ ] **결제 시점 원자적 차감**: 온라인 PG 승인 확정 및 `ADMIN-06 ①` 현장결제 `[결제완료]` 시 `saleStock` 동시성 제어(DB 비관적 락 / Redis) 및 초과 판매 차단

### ② 결제 시점 GPS 검증 & 고객 예외 요청 QR 1인 현장 승인
- [ ] `POST /events/{id}/gps/verify` Haversine 반경 검증 + 당일 승인된 `EVENT_GPS_EXEMPTION` 자동 통과 처리
- [ ] `POST /events/{id}/gps-exemption-requests` 발급 포맷(`requestCode: G-014`, `qrToken`, **15분 자동 만료**) 및 `ADMIN-06` 스태프 스캔 승인(`/gps-exemptions/approve-qr`) → `GPS_EXEMPTION_APPROVED` 실시간 이벤트 발송 확인
- [ ] **개발/QA 테스트 편의**: 사무실에서 해외/원격 행사 GPS 및 타임존 당일 오픈을 테스트하기 위한 Dev/Staging 전용 테스트 옵션(GPS 검증 우회 계정 또는 테스트 좌표 허용)

### ③ 현장결제 블러 더미 QR 오버레이 & 오프라인 교환 QR 보안 (`Q4`)
- [ ] `PAYMENT_PENDING` 상태 응답에서 `pickupQrToken: null` 엄격 보장(결제 전 실제 QR 토큰 미노출)
- [ ] `ADMIN-06 ①` `[결제완료]` 시 `ONSITE_PAYMENT_CONFIRMED` 실시간 전송 + 실제 1회성 교환 QR 토큰(JWS/HMAC 서명) 발급 및 오프라인 캐시 저장 규격

### ④ 3분할 재고 (`판매/보류/불량`) & 1:1 행 단위 `[환불]`/`[교환]` 2탭 API
- [ ] `ORDER_ITEM` 하위의 1개=1행 단위(`units[]`) 모델링 방식 확정 (혼합 환불 `정상 N개 + 불량 M개` 및 4가지 교환 케이스 자동 분기)
- [ ] 교환 출고 시 **`saleStock → holdStock` 순차 차감** 트랜잭션 무결성 및 `Hold ↔ Sale` 수량 전환 로그 규격
- [ ] `ADMIN-05 ③` **상품·일자별 세금 포함 정산 엑셀(`.xlsx`)** 생성 주체 확정 (`Q5`: 백엔드 스트리밍 vs 프론트 생성)

### ⑤ 실시간 통신 프로토콜 (`Q3`) · 파일 업로드 · 푸시 알림
- [ ] **SSE vs WebSocket** 선택 및 6종 실시간 이벤트(`GPS_EXEMPTION_APPROVED`, `ONSITE_PAYMENT_CONFIRMED`, `ORDER_STATUS_CHANGED`, `INVENTORY_UPDATED`, `EVENT_VISIBILITY_UPDATED`, `URGENT_NOTICE_UPDATED`) + 수동 `[새로고침]` 폴백 규격 확인
- [ ] 1:1 문의 사진(최대 3장) · 상품/행사 배너 이미지 S3 Presigned URL 업로드 규격
- [ ] 결제순 구간 커스텀 푸시(`ADMIN-07`) 대상자 산정(취소/수령완료 제외) 및 시스템 자동 푸시 6종 딥링크 규격

---

## 3. 협업 순서 · 개발 환경

- **진행 단계**: **① v1.0 기획서 확정(완료)** → **② 스토리보드(와이어프레임) 작성** → **③ MSW 기반 목업 코드 구현** → **④ 백엔드 API 순차 연동**
- [ ] **개발 환경 세팅 요청**: Dev API Base URL, CORS 허용 Origin, 테스트 계정(고객/마스터/관리자/스태프), PG 샌드박스 테스트 카드 공유 시점

---

## 4. 미팅 결과 메모 (협의 후 작성)

| 항목 | 확정 내용 | 담당자 | 비고 |
| :--- | :--- | :--- | :--- |
| 공통 응답/에러 포맷 | | | |
| 인증 · 메뉴/현장탭 ACL 방식 | | | |
| 3통화 PG사 · 판매세 반올림 | | | |
| 실시간 프로토콜 (SSE/WS) | | | |
| 오프라인 교환 QR & GPS 예외 QR 토큰 | | | |
| 정산 엑셀(`.xlsx`) 생성 주체 | | | |
| 사용자 채널 배포 형태 (웹/PWA/Capacitor) | | | |

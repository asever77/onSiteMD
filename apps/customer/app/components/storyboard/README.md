# Storyboard JSON 작성 가이드 (`sample.json`)

스토리보드 화면을 직접 작성·수정할 때 참고하는 JSON 스키마 및 작성 매뉴얼입니다.

---

## 1. 전체 구조 한눈에 보기

`sample.json`은 **문서 전체 공통 설정(`common`)**과 **개별 슬라이드 배열(`slides`)**로 구성됩니다.

```json
{
  "common": {
    "logo": "Storyboard",
    "docTitle": "ON-SITE MD 관리자페이지(Back-Office) 화면설계서 v1.1",
    "badge": "Confidential",
    "updateCodeLabel": "Update Code"
  },
  "slides": [
    {
      "id": "slide-admin-00",
      "flow": { "...": "좌측 User Flow (생략 또는 null 가능)" },
      "content": {
        "screenId": "ADMIN_00_01",
        "pageTitle": "ADMIN-00 관리자 로그인",
        "badge": "확정",
        "screenState": "기본 상태 / 잠금 / 스태프 분기 / PW 변경"
      },
      "description": { "...": "우측 명세표 및 하단 Dev/API 피드백" }
    }
  ]
}
```

### 화면 영역 매핑

```
┌─────────────────────────────────────────────────────────────────────────┐
│  [common.logo] | [common.docTitle] · [content.pageTitle]   [badge]      │  ← 헤더
├──────────────┬───────────────────────────────────────┬──────────────────┤
│              │ [content.screenId] [screenState]      │ Update Code | p  │
│    flow      ├───────────────────────────────────────┼──────────────────┤
│ (선택 영역)   │                                       │ No. | 요소 | 설명 │
│              │    screens/<screenId>.vue             │  (specs[])       │
│  flow: null  │    와이어프레임 자동 렌더링 영역        ├──────────────────┤
│  이면 숨김   │                                       │ feedback         │
└──────────────┴───────────────────────────────────────┴──────────────────┘
```

---

## 2. `common` — 문서 공통 설정

모든 슬라이드에 공통으로 들어가는 헤더 로고·문서 제목·기본 배지를 **한 번만** 정의합니다.

| 필드 | 필수 | 기본값 | 설명 |
|---|:---:|---|---|
| `logo` | 선택 | `"Storyboard"` | 헤더 좌측 로고/서비스명 |
| `docTitle` | **필수** | - | 헤더 중앙 문서 전체 제목 |
| `badge` | 선택 | 없음 | 슬라이드별 `content.badge`가 없을 때 대신 표시할 기본 배지 (예: `"Confidential"`) |
| `updateCodeLabel` | 선택 | `"Update Code"` | 우측 상단 코드 라벨 기본값 |

> **참고**: 특정 슬라이드 1장만 로고나 문서 제목을 다르게 쓰고 싶다면, 해당 슬라이드 안에 선택적으로 `"header": { "logo": "...", "docTitle": "..." }`를 넣어 덮어쓸 수 있습니다.

---

## 3. `content` — 화면 메타 & 와이어프레임 자동 연결

| 필드 | 필수 | 설명 |
|---|:---:|---|
| `screenId` | **필수** | 화면 고유 ID (예: `"ADMIN_00_01"`). **`screens/<screenId>.vue` 파일과 자동 연결됩니다.** |
| `pageTitle` | **필수** | 현재 화면 제목. 좌측 슬라이드 목록과 상단 헤더에 표시됩니다. |
| `badge` | 선택 | 이 화면의 상태 배지 (예: `"확정"`, `"검토중"`, `"수정필요"`). 생략하면 `common.badge`를 사용합니다. |
| `screenState` | 선택 | 중앙 콘텐츠 상단에 붉은 글씨로 표시되는 화면 상태 요약 문구 |

---

## 4. `flow` — 좌측 User Flow 작성법

좌측 플로우 차트 영역을 정의합니다.

- **플로우가 필요 없는 슬라이드(표지, 목차 등)**: `"flow": null`로 지정하거나 `flow` 키를 생략하면 좌측 영역이 숨겨지고 중앙 콘텐츠 영역이 넓게 확장됩니다.
- **줄바꿈**: 문자열 안에 `\n`을 넣으면 해당 위치에서 줄바꿈됩니다.

| 필드 | 필수 | 기본값 | 설명 |
|---|:---:|---|---|
| `title` | 선택 | `"User Flow"` | 좌측 상단 플로우 영역 제목 |
| `nodes` | **필수** | - | 위에서 아래로 화살표로 자동 연결되는 노드 배열 |

### `nodes[].type` 3가지 모양과 사용 시점

#### ① `pill` — 시작 / 종료 / 진입점 (검은색 둥근 알약 모양)
흐름의 **출발점**이나 **최종 도착점**을 표시할 때 사용합니다.

```
     ╭─────────────────╮
     │ admin.onsite.kr │
     │      접속       │
     ╰─────────────────╯
```

```json
{
  "type": "pill",
  "label": "admin.onsite-md.kr\n접속"
}
```

#### ② `step` — 화면 / 단계 / 사용자 액션 (사각형 박스)
일반적인 **화면 이동, 입력 단계, 처리 액션**을 표시할 때 사용합니다.

```
   ┌ - - - - - - - - - - - - - - - ┐  ← active: true 시 붉은 점선 강조
   │  ┌──────────────┐   ┌────────┐│
   │  │ ADMIN-01     │ → │ 30초   ││  ← branch: 우측 보조 분기/설명
   │  │ 대시보드     │   │ 자동갱신││
   │  └──────────────┘   └────────┘│
   └ - - - - - - - - - - - - - - - ┘
```

| 필드 | 필수 | 설명 |
|---|:---:|---|
| `label` | **필수** | 박스 안에 표시할 텍스트 (`\n` 줄바꿈 가능) |
| `active` | 선택 | `true`면 현재 보고 있는 화면임을 **붉은 점선 박스 + 붉은 테두리**로 강조 |
| `branch` | 선택 | 박스 우측에 `→ [문구]` 형태로 붙는 보조 분기/주기/예외 설명 |
| `nextLabel` | 선택 | 다음 노드로 내려가는 화살표 위에 표시할 녹색 라벨 |

```json
{
  "type": "step",
  "label": "ADMIN-01\n통합 운영 대시보드",
  "active": true,
  "branch": "30초 자동갱신"
}
```

#### ③ `decision` — 조건 분기 / 체크 (회색 마름모 모양)
**로그인 검증, 권한 분기, YES/NO 판단**처럼 조건에 따라 흐름이 갈라질 때 사용합니다.

```
            ◇
         ╱     ╲
       ╱ 계정·PW ╲
       ╲  일치?  ╱
         ╲     ╱
            ◇
    (5회 실패) [15분 자동잠금]   ← noBadge(빨간 배지) + noText(분기 결과)
            │
          일치                   ← nextLabel(아래 정상 통과 조건, 녹색)
            ▼
```

| 필드 | 필수 | 설명 |
|---|:---:|---|
| `label` | **필수** | 마름모 안에 표시할 조건 질문 (`\n` 줄바꿈 가능) |
| `active` | 선택 | `true`면 붉은 점선 박스로 강조 |
| `noBadge` | 선택 | 마름모 아래 **빨간 알약 배지** (예: `"5회 실패"`, `"스태프"`, `"YES"`) |
| `noText` | 선택 | 배지 옆에 붙는 **분기 결과 박스** (예: `"15분 자동잠금\n(마스터 해제)"`) |
| `nextLabel` | 선택 | 다음 단계로 내려가는 화살표 위에 표시되는 **녹색 통과 조건** (예: `"일치"`, `"NO"`, `"MASTER/ADMIN"`) |

```json
{
  "type": "decision",
  "label": "계정·PW\n일치?",
  "noBadge": "5회 실패",
  "noText": "15분 자동잠금\n(마스터 해제)",
  "nextLabel": "일치"
}
```

---

## 5. `description` — 우측 명세표 & 피드백

| 필드 | 필수 | 기본값 | 설명 |
|---|:---:|---|---|
| `updateCodeLabel` | 선택 | `common.updateCodeLabel` 또는 `"Update Code"` | 우측 상단 파란 라벨 텍스트 |
| `updateCode` | **필수** | - | 슬라이드 버전/업데이트 코드 (예: `"1.1_261218"`) |
| `page` | **필수** | - | 페이지 번호. 숫자 `1`을 넣으면 자동으로 `"p 01"`로 표시됩니다. |
| `specs` | **필수** | - | 번호별 상세 설명 배열 |
| `feedback` | 선택 | - | 하단 `Dev / API` 또는 피드백 메모 영역 |

### `specs[]` 항목 작성법

| 필드 | 필수 | 설명 |
|---|:---:|---|
| `no` | **필수** | 숫자로 시작하면 클릭·핀 연동되는 **번호 행**(`"1"`, `"2"`, `"3-1"`), 문자로 시작하면 **메타 행**(`"UX"`, `"기본값"`, `"개요"`, `"규칙"`)으로 자동 판별됩니다. |
| `element` | **필수** | UI 요소명 (예: `"비밀번호 입력"`) |
| `description` | **필수** | 설명 본문. **문자열** 또는 **문자열 배열(불릿 리스트)** 모두 가능 |
| `bullets` | 선택 | 문자열 `description` 아래에 추가 불릿 목록을 붙이고 싶을 때 사용 |
| `relatedNos` | 선택 | 하나의 설명 행에 하위 번호 핀을 함께 묶을 때 사용 (예: `["3-1"]`) |
| `isMeta` | 선택 | `true`/`false`로 메타 행 여부를 수동 강제 지정 |
| `updatedAt` | 선택 | **해당 항목 개별 수정일** (예: `"2026-12-18"`). 입력 시 설명 셀 우측 하단에 `수정 2026-12-18` 배지가 표시됩니다. |

#### 인라인 강조 문법 (`description`, `bullets`, `feedback` 공통 지원)
- `**강조 텍스트**` → **굵은 글씨**
- `` `코드 또는 ID` `` → `코드 배지`
- `\n` → 줄바꿈

```json
{
  "no": "3",
  "element": "비밀번호 입력",
  "relatedNos": ["3-1"],
  "description": "마스킹 처리 + 우측 눈 아이콘 클릭 시 평문 토글.\n`3-1` **5회 연속 실패 시 15분 자동 잠금**(`423 Locked`).",
  "bullets": [
    "정지된 계정(`SUSPENDED`)은 별도 정지 안내 출력."
  ],
  "updatedAt": "2026-12-18"
}
```

### `feedback` 작성법 (수정일 포함)

| 필드 | 필수 | 설명 |
|---|:---:|---|
| `label` | 선택 | 좌측 강조 라벨 (기본값: `"Dev / API"`) |
| `text` | 선택 | 단일 문단 형태의 메모 |
| `items` | 선택 | 항목별 리스트 (`{ "label"?: string, "text": string, "updatedAt"?: string }`) |
| `updatedAt` | 선택 | **피드백 영역 전체 수정일** (예: `"2026-12-18"`). 우측 하단에 표시됩니다. |

> `feedback.updatedAt`(영역 전체 수정일)과 `feedback.items[].updatedAt`(개별 항목 수정일) 둘 다 선택적으로 사용할 수 있습니다.

```json
"feedback": {
  "label": "Dev / API",
  "updatedAt": "2026-12-18",
  "items": [
    {
      "label": "API",
      "text": "`POST /api/v1/admin/auth/login` 호출.",
      "updatedAt": "2026-12-18"
    },
    {
      "label": "권한",
      "text": "`READ` 이상 권한 필요."
    }
  ]
}
```

---

## 6. 새 슬라이드 추가용 최소 템플릿 (복사해서 사용)

`sample.json`의 `slides` 배열 안에 아래 블록을 복사해 채워 넣으면 바로 화면에 추가됩니다.

```json
{
  "id": "slide-new-01",
  "flow": {
    "title": "User Flow",
    "nodes": [
      { "type": "pill", "label": "이전 화면" },
      { "type": "step", "label": "현재 화면\n(SCREEN-01)", "active": true },
      { "type": "decision", "label": "검증\n통과?", "noBadge": "실패", "noText": "에러 토스트", "nextLabel": "성공" },
      { "type": "pill", "label": "다음 화면" }
    ]
  },
  "content": {
    "screenId": "SCREEN_01_01",
    "pageTitle": "SCREEN-01 새 화면 제목",
    "badge": "검토중",
    "screenState": "기본 상태"
  },
  "description": {
    "updateCode": "1.0_261218",
    "page": 2,
    "specs": [
      {
        "no": "UX",
        "element": "화면 구성",
        "description": "화면 목적과 전체 구성 요약."
      },
      {
        "no": "1",
        "element": "주요 요소명",
        "description": "동작 규칙 설명 (**강조**, `코드` 사용 가능).",
        "updatedAt": "2026-12-18"
      }
    ],
    "feedback": {
      "label": "Dev / API",
      "updatedAt": "2026-12-18",
      "items": [
        {
          "label": "API",
          "text": "`GET /api/v1/...`"
        }
      ]
    }
  }
}
```

---

## 7. 와이어프레임 화면(`.vue`) 자동 연결 방법

1. `app/components/storyboard/screens/` 폴더 안에 **`content.screenId`와 동일한 파일명**으로 `.vue` 파일을 생성합니다.
   - 예: `"screenId": "SCREEN_01_01"` → `app/components/storyboard/screens/SCREEN_01_01.vue`
   - 하위 폴더 정리도 가능합니다 (`screens/admin/ADMIN_01_01.vue`도 파일명 기준으로 자동 인식).
2. 별도 `import`나 등록 작업 없이 저장 즉시 중앙 슬롯에 표시됩니다.
3. 와이어프레임 내부에서 `<StoryboardPin description="1" />`을 배치하면 우측 `specs`의 `"no": "1"` 행과 자동으로 양방향 클릭 하이라이트가 연동됩니다. (예시: `screens/ADMIN_00_01.vue`)


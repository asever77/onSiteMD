/** 문서 전체 공통 헤더/기본 설정 (sample.json 최상위 common 영역) */
export interface StoryboardCommonData {
  /** 좌측 공통 로고 텍스트 (기본값: 'Storyboard') */
  logo?: string
  /** 문서 전체 공통 제목 */
  docTitle: string
  /** 슬라이드별 content.badge 미지정 시 사용할 기본 배지 (선택) */
  badge?: string
  /** 우측 상단 업데이트 코드 라벨 기본값 (기본값: 'Update Code') */
  updateCodeLabel?: string
}

export interface StoryboardHeaderData {
  /** 좌측 로고 텍스트 (기본값: 'Storyboard') */
  logo?: string
  /** 문서 전체 제목 */
  docTitle: string
  /** 현재 페이지/화면 제목 */
  pageTitle: string
  /** 우측 배지 텍스트 (예: 'Confidential') */
  badge?: string
}

export type StoryboardFlowNodeType = 'pill' | 'step' | 'decision'

export interface StoryboardFlowNode {
  /** 노드 유형: pill(시작/종료), step(화면/단계), decision(분기 마름모) */
  type: StoryboardFlowNodeType
  /** 노드 표시 문구 (줄바꿈은 '\n' 사용) */
  label: string
  /** 현재 화면 강조 여부 (붉은 점선 박스) */
  active?: boolean
  /** step 우측 보조 분기 문구 (예: '30초 자동갱신') */
  branch?: string
  /** decision 분기 배지 문구 (예: 'YES', 'READ', '5회 실패') */
  noBadge?: string
  /** decision 분기 결과 박스 문구 (줄바꿈은 '\n' 사용) */
  noText?: string
  /** 다음 노드로 내려가는 화살표 위 녹색 라벨 (예: '일치', 'WRITE', 'NO') */
  nextLabel?: string
}

export interface StoryboardFlowData {
  /** 좌측 플로우 헤더 제목 (기본값: 'User Flow') */
  title?: string
  /** 위에서 아래로 연결되는 플로우 노드 목록 */
  nodes: StoryboardFlowNode[]
}

export type StoryboardLayerType = 'WEB' | 'NATIVE' | 'BRIDGE'

export interface StoryboardContentMeta {
  /** 화면 ID (예: 'ADMIN_00_01') — screens/<screenId>.vue 와이어프레임과 자동 매핑 */
  screenId: string
  /** 현재 페이지/화면 제목 (헤더 영역에 표시) */
  pageTitle: string
  /** 우측 상태 배지 (예: '확정', '검토중', 'Confidential' — 생략 시 common.badge 사용) */
  badge?: string
  /** 화면 상태 요약 (예: '기본 상태 / 잠금 / 스태프 분기 / PW 변경') */
  screenState?: string
  /** 구현 영역 구분 (프론트 앱용: WEB / NATIVE / BRIDGE) */
  layer?: StoryboardLayerType
}

export interface StoryboardSpecItem {
  /** 번호 또는 메타 구분 (예: '1', '2', '3-1', 'UX', '기본값') */
  no: string | number
  /** 요소명 */
  element: string
  /** 상세 설명 (문자열은 '\n', **굵게**, `코드` 지원 / 배열은 불릿 목록으로 렌더) */
  description: string | string[]
  /** 본문 아래 추가 불릿 목록 */
  bullets?: string[]
  /** 메타 행 여부 (미지정 시 숫자로 시작하지 않으면 자동으로 메타 행 처리) */
  isMeta?: boolean
  /** 이 설명 행과 함께 연결할 하위/관련 번호 목록 (예: ['3-1']) */
  relatedNos?: (string | number)[]
  /** 개별 항목 수정일 (예: '2026-12-18') */
  updatedAt?: string
}

export interface StoryboardFeedbackItem {
  /** 강조 라벨 (예: 'API', '감사 로그') */
  label?: string
  /** 본문 텍스트 (**굵게**, `코드` 지원) */
  text: string
  /** 개별 피드백 항목 수정일 (예: '2026-12-18') */
  updatedAt?: string
}

export interface StoryboardFeedbackData {
  /** 좌측 라벨 (기본값: 'Dev / API') */
  label?: string
  /** 단일 텍스트 설명 */
  text?: string
  /** 줄 단위 항목 목록 */
  items?: StoryboardFeedbackItem[]
  /** 피드백 영역 전체 수정일 (예: '2026-12-18') */
  updatedAt?: string
}

export interface StoryboardDescriptionData {
  /** 우측 상단 코드 라벨 (기본값: 'Update Code') */
  updateCodeLabel?: string
  /** 업데이트 코드 (예: '1.1_261218') */
  updateCode: string
  /** 페이지 번호 (예: 3 -> 'p 03' 또는 'p 03') */
  page: string | number
  /** 번호별 명세 목록 */
  specs: StoryboardSpecItem[]
  /** 하단 Dev / API / 피드백 영역 */
  feedback?: StoryboardFeedbackData
}

export interface StoryboardSlideData {
  /** 슬라이드 고유 ID (선택) */
  id?: string
  /** 1. 제목 영역 개별 덮어쓰기 (선택 — 기본은 common + content.pageTitle/badge 조합 사용) */
  header?: Partial<StoryboardHeaderData>
  /** 2. 좌측 플로우 영역 (생략하거나 null이면 내용 영역이 넓게 확장됨) */
  flow?: StoryboardFlowData | null
  /** 3. 중앙 내용 영역 메타 정보 (실제 와이어프레임 요소는 screens/<screenId>.vue 자동 매핑) */
  content: StoryboardContentMeta
  /** 4. 우측 설명 영역 */
  description: StoryboardDescriptionData
}

/** sample.json 최상위 문서 구조 (공통 설정 + 슬라이드 배열) */
export interface StoryboardDocumentData {
  /** 문서 공통 헤더/기본 설정 */
  common: StoryboardCommonData
  /** 슬라이드 목록 */
  slides: StoryboardSlideData[]
}

export type InlineTextToken =
  | { type: 'text', value: string }
  | { type: 'bold', value: string }
  | { type: 'code', value: string }

/**
 * JSON 문자열 내 **bold** 와 `code` 인라인 마크업을 안전하게 토큰화합니다.
 */
export function parseInlineTokens(input: string): InlineTextToken[] {
  const tokens: InlineTextToken[] = []
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: input.slice(lastIndex, match.index) })
    }
    const raw = match[0]
    if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push({ type: 'bold', value: raw.slice(2, -2) })
    }
    else if (raw.startsWith('`') && raw.endsWith('`')) {
      tokens.push({ type: 'code', value: raw.slice(1, -1) })
    }
    lastIndex = match.index + raw.length
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', value: input.slice(lastIndex) })
  }

  return tokens
}

/**
 * 메타 행 여부 판별: 명시값이 없으면 숫자로 시작하지 않는 경우(UX, 개요, 기본값 등) 메타로 처리합니다.
 */
export function isMetaSpecItem(item: StoryboardSpecItem): boolean {
  if (typeof item.isMeta === 'boolean') return item.isMeta
  return !/^\d/.test(String(item.no).trim())
}

/**
 * 페이지 번호 포맷터: 3 -> 'p 03', 'p 03' -> 'p 03'
 */
export function formatStoryboardPage(page: string | number): string {
  if (typeof page === 'number') {
    return `p ${String(page).padStart(2, '0')}`
  }
  const trimmed = page.trim()
  if (/^\d+$/.test(trimmed)) {
    return `p ${trimmed.padStart(2, '0')}`
  }
  return trimmed
}


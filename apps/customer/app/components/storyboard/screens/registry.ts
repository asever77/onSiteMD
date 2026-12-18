// ============================================================================
// 스토리보드 화면(와이어프레임) 자동 매핑 레지스트리
//
// 사용 규칙 (파일명 기반 자동 연결):
// - 이 폴더(`screens/`) 안에 JSON의 `content.screenId`와 동일한 이름으로
//   `.vue` 파일을 만들면 별도 등록 코드 없이 자동으로 연결됩니다.
//   예) `screens/ADMIN_00_01.vue`        → screenId: "ADMIN_00_01"
//   예) `screens/admin/ADMIN_01_01.vue`  → screenId: "ADMIN_01_01" (하위 폴더 정리도 지원)
// ============================================================================
import { defineAsyncComponent, markRaw, type AsyncComponentLoader, type Component } from 'vue'

// [Vite 내장 기능: import.meta.glob]
// 빌드 타임에 `screens/` 하위 모든 `.vue` 파일을 스캔하여
// `{ './ADMIN_00_01.vue': () => import('./ADMIN_00_01.vue'), ... }` 형태의 지연 로더 맵을 자동 생성합니다.
const screenModules = import.meta.glob<Component>('./**/*.vue')

// [사용자 정의 함수] 파일 경로('./admin/ADMIN_00_01.vue')에서 확장자를 뺀 파일명('ADMIN_00_01') 추출
function extractScreenId(filePath: string): string | null {
  const fileName = filePath.split('/').pop()
  if (!fileName || !fileName.endsWith('.vue')) return null
  return fileName.slice(0, -'.vue'.length)
}

/**
 * screenId → 비동기 Vue 컴포넌트 매핑 테이블
 * - defineAsyncComponent : [Vue 내장 함수] 해당 슬라이드를 선택할 때만 화면 컴포넌트를 지연 로딩
 * - markRaw              : [Vue 내장 함수] 컴포넌트 객체가 불필요하게 반응형 Proxy로 감싸지는 것을 방지
 */
export const STORYBOARD_SCREEN_REGISTRY: Record<string, Component> = Object.fromEntries(
  Object.entries(screenModules)
    .map(([filePath, loader]) => {
      const screenId = extractScreenId(filePath)
      if (!screenId) return null
      return [
        screenId,
        markRaw(defineAsyncComponent(loader as AsyncComponentLoader<Component>)),
      ] as const
    })
    .filter((entry): entry is readonly [string, Component] => entry !== null),
)

/** 현재 등록된 모든 와이어프레임 screenId 목록 */
export const registeredScreenIds: string[] = Object.keys(STORYBOARD_SCREEN_REGISTRY)

/**
 * [사용자 정의 함수] JSON의 screenId에 매칭되는 와이어프레임 컴포넌트를 반환합니다.
 * 아직 구현되지 않은 화면이면 null을 반환합니다.
 */
export function getStoryboardScreen(screenId: string | null | undefined): Component | null {
  if (!screenId) return null
  return STORYBOARD_SCREEN_REGISTRY[screenId.trim()] ?? null
}

/**
 * [사용자 정의 함수] 해당 screenId의 와이어프레임 컴포넌트 파일이 존재하는지 확인합니다.
 */
export function hasStoryboardScreen(screenId: string | null | undefined): boolean {
  return getStoryboardScreen(screenId) !== null
}


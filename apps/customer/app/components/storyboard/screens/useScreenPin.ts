import { useStoryboardContext, type DescriptionId } from '../context'

/**
 * 스토리보드 와이어프레임 화면 공용 핀 인터랙션 헬퍼
 * - 우측 설명표(StoryboardDescription)와 양방향 클릭 하이라이트를 동기화합니다.
 */
export function useScreenPin() {
  const ctx = useStoryboardContext()

  function isActive(id: DescriptionId): boolean {
    return ctx?.isPinActive(id) ?? false
  }

  function toggle(id: DescriptionId) {
    ctx?.toggleDescription(id)
  }

  function boxClass(id: DescriptionId, extra = ''): string {
    const state = isActive(id)
      ? 'border-amber-500 bg-amber-50/85 ring-2 ring-amber-300/80'
      : 'border-gray-300 bg-white hover:border-blue-400'
    return `${state} ${extra}`.trim()
  }

  function darkBoxClass(id: DescriptionId, extra = ''): string {
    const state = isActive(id)
      ? 'border-amber-500 bg-amber-500 text-white ring-2 ring-amber-300'
      : 'border-gray-900 bg-gray-900 text-white hover:bg-gray-800'
    return `${state} ${extra}`.trim()
  }

  function dangerBoxClass(id: DescriptionId, extra = ''): string {
    const state = isActive(id)
      ? 'border-amber-500 bg-amber-100 text-amber-900 ring-2 ring-amber-300/80'
      : 'border-red-200 bg-red-50 text-red-700 hover:border-red-400'
    return `${state} ${extra}`.trim()
  }

  return {
    isActive,
    toggle,
    boxClass,
    darkBoxClass,
    dangerBoxClass,
  }
}

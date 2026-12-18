import { computed, inject, provide, toValue, type ComputedRef, type InjectionKey, type MaybeRefOrGetter, type Ref } from 'vue'
import type { StoryboardSpecItem } from './types'

export type DescriptionId = string | number

export interface StoryboardContext {
  /** 현재 활성화된 설명 번호 (정규화된 문자열 또는 null) */
  activeDescription: ComputedRef<string | null>
  /** 설명 번호 직접 선택 (null 전달 시 해제) */
  selectDescription: (id: DescriptionId | null) => void
  /** 설명 번호 토글 (이미 활성화된 번호를 다시 클릭하면 해제) */
  toggleDescription: (id: DescriptionId) => void
  /** 선택 해제 */
  clearDescription: () => void
  /** 콘텐츠 쪽 핀/요소(description prop)가 현재 활성화 상태인지 판별 */
  isPinActive: (pinId: DescriptionId) => boolean
  /** 우측 설명 테이블의 특정 행이 현재 활성화 상태인지 판별 */
  isSpecRowActive: (item: StoryboardSpecItem) => boolean
}

export const STORYBOARD_CONTEXT_KEY: InjectionKey<StoryboardContext> = Symbol('storyboard-context')

function normalizeId(id: DescriptionId | null | undefined): string | null {
  if (id === null || id === undefined || id === '') return null
  return String(id).trim()
}

function getBaseNo(id: string): string {
  return id.split('-')[0] ?? id
}

export function provideStoryboardContext(
  activeModel: Ref<DescriptionId | null | undefined>,
  specs: ComputedRef<StoryboardSpecItem[]>,
): StoryboardContext {
  const activeDescription = computed(() => normalizeId(activeModel.value))

  const specNoSet = computed(() => {
    return new Set(specs.value.map(s => String(s.no).trim()))
  })

  const relatedToSpecMap = computed(() => {
    const map = new Map<string, string>()
    for (const item of specs.value) {
      const mainNo = String(item.no).trim()
      if (item.relatedNos) {
        for (const rel of item.relatedNos) {
          map.set(String(rel).trim(), mainNo)
        }
      }
    }
    return map
  })

  function selectDescription(id: DescriptionId | null) {
    activeModel.value = normalizeId(id)
  }

  function toggleDescription(id: DescriptionId) {
    const normalized = normalizeId(id)
    if (!normalized) return
    activeModel.value = activeDescription.value === normalized ? null : normalized
  }

  function clearDescription() {
    activeModel.value = null
  }

  function isSpecRowActive(item: StoryboardSpecItem): boolean {
    const active = activeDescription.value
    if (!active) return false

    const itemNo = String(item.no).trim()
    if (itemNo === active) return true

    if (item.relatedNos?.some(rel => String(rel).trim() === active)) {
      return true
    }

    // 예: 콘텐츠에서 '3-1'을 클릭했는데 명세표에 '3-1' 행이 따로 없으면 '3' 행을 매칭
    if (!specNoSet.value.has(active) && !relatedToSpecMap.value.has(active)) {
      return itemNo === getBaseNo(active)
    }

    return false
  }

  function isPinActive(pinId: DescriptionId): boolean {
    const active = activeDescription.value
    const normalizedPin = normalizeId(pinId)
    if (!active || !normalizedPin) return false

    if (normalizedPin === active) return true

    // 우측 명세표에서 '3' 행을 클릭했을 때 '3'에 종속된 하위 핀('3-1')도 함께 강조
    const mappedParent = relatedToSpecMap.value.get(normalizedPin)
    if (mappedParent && mappedParent === active) return true

    if (!specNoSet.value.has(normalizedPin) && getBaseNo(normalizedPin) === active) {
      return true
    }

    return false
  }

  const context: StoryboardContext = {
    activeDescription,
    selectDescription,
    toggleDescription,
    clearDescription,
    isPinActive,
    isSpecRowActive,
  }

  provide(STORYBOARD_CONTEXT_KEY, context)
  return context
}

/**
 * StoryboardSlide 내부의 모든 콘텐츠/설명 하위 컴포넌트에서
 * 번호(description) 연결 상태를 구독하고 토글할 수 있는 컴포저블입니다.
 */
export function useStoryboardContext(): StoryboardContext | null {
  return inject(STORYBOARD_CONTEXT_KEY, null)
}

/**
 * 앞으로 만들 콘텐츠(와이어프레임) 하위 컴포넌트에서
 * `description` prop 하나만으로 우측 설명표와 양방향 연동할 수 있는 헬퍼입니다.
 *
 * 사용 예시:
 * const { isActive, toggle } = useStoryboardDescription(() => props.description)
 */
export function useStoryboardDescription(
  description: MaybeRefOrGetter<DescriptionId | null | undefined>,
) {
  const ctx = useStoryboardContext()

  const normalizedId = computed(() => normalizeId(toValue(description)))

  const isActive = computed(() => {
    const id = normalizedId.value
    if (!id || !ctx) return false
    return ctx.isPinActive(id)
  })

  function toggle() {
    const id = normalizedId.value
    if (!id || !ctx) return
    ctx.toggleDescription(id)
  }

  function select() {
    const id = normalizedId.value
    if (!id || !ctx) return
    ctx.selectDescription(id)
  }

  return {
    descriptionId: normalizedId,
    isActive,
    toggle,
    select,
    activeDescription: computed(() => ctx?.activeDescription.value ?? null),
  }
}

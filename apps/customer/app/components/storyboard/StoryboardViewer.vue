<!--
  StoryboardViewer 컴포넌트
  08-admin-storyboard.html과 동일한 상단 컨트롤 바 + 전체 펼치기 / 슬라이드 보기 / 확대·축소·화면 맞춤 / 검색 / PDF 인쇄 뷰어입니다.
  - 상단 바: 문서 제목·총 페이지 수 | 이전/선택/다음 페이지 이동 | 키워드 검색 | 확대·축소·화면 맞춤 | 전체 펼치기 / 슬라이드 보기 | JSON 편집 | PDF/인쇄
  - 키보드 단축키: ← (이전 슬라이드), → (다음 슬라이드), + / - (확대/축소), 0 (100% 초기화)
-->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Flex, Grid } from '~/components/common/Layout'
import type { DescriptionId } from './context'
import { getStoryboardScreen, hasStoryboardScreen } from './screens/registry'
import StoryboardPin from './StoryboardPin.vue'
import StoryboardSlide from './StoryboardSlide.vue'
import {
  formatStoryboardPage,
  type StoryboardCommonData,
  type StoryboardDocumentData,
  type StoryboardSlideData,
} from './types'

const props = withDefaults(
  defineProps<{
    /** sample.json 형태의 스토리보드 문서 전체 데이터 (common + slides) */
    document: StoryboardDocumentData
    /** 상단 바 좌측 표시 제목 (생략 시 document.common.docTitle 사용) */
    viewerTitle?: string
    /** 초기 보기 모드: 'all'(전체 펼치기) | 'single'(슬라이드 보기) */
    initialMode?: 'all' | 'single'
  }>(),
  {
    initialMode: 'all',
  },
)

// ============================================================================
// 1. 반응형 상태 — [Vue 내장 함수: ref()]
// ============================================================================

const initialDoc = structuredClone(props.document)

// 문서 공통 헤더 설정 및 슬라이드 목록 (원본 보호를 위해 깊은 복사)
const common = ref<StoryboardCommonData>(initialDoc.common)
const slides = ref<StoryboardSlideData[]>(initialDoc.slides)

// 현재 선택된 슬라이드 인덱스 (0부터 시작)
const selectedIndex = ref(0)

// 보기 모드: 'all'(전체 펼치기) | 'single'(슬라이드 1장씩 보기)
const viewMode = ref<'all' | 'single'>(props.initialMode)

// 상단 키워드 검색어
const searchQuery = ref('')

// 각 슬라이드별 활성화된 설명 번호 (전체 펼치기 시 슬라이드끼리 간섭되지 않도록 독립 저장)
const activeDescriptions = ref<Record<string, DescriptionId | null>>({})

// 각 슬라이드 DOM 엘리먼트 참조 (전체 펼치기 모드에서 부드러운 스크롤 이동용)
const slideElements = ref<Record<number, HTMLElement | null>>({})

// JSON 실시간 편집 패널 상태
const showJsonEditor = ref(false)
const jsonText = ref('')
const jsonError = ref<string | null>(null)

// 확대/축소 및 화면 맞춤 상수·상태
const MIN_ZOOM_PERCENT = 30
const MAX_ZOOM_PERCENT = 200
const ZOOM_STEP_PERCENT = 10
const MIN_ZOOM = MIN_ZOOM_PERCENT / 100
const MAX_ZOOM = MAX_ZOOM_PERCENT / 100
// A4 가로 출력물 비율 (297mm × 210mm, 142rem × 100.4rem)
const A4_SLIDE_WIDTH_REM = 142
const A4_ASPECT_RATIO = 297 / 210
const A4_SLIDE_HEIGHT_REM = A4_SLIDE_WIDTH_REM / A4_ASPECT_RATIO

const manualZoom = ref(1)
const fitMode = ref(false)
const viewerBarEl = ref<HTMLElement | null>(null)
const slidesWrapEl = ref<HTMLElement | null>(null)
const slideScalerElements = ref<Record<number, HTMLElement | null>>({})
const slideSizes = ref<Record<number, { width: number, height: number }>>({})
const containerMetrics = ref({
  availWidth: 0,
  availHeight: 0,
  rootFontSize: 10,
})

let containerResizeObserver: ResizeObserver | null = null
let slideResizeObserver: ResizeObserver | null = null
const scalerElToIndex = new WeakMap<HTMLElement, number>()

// ============================================================================
// 2. 계산된 상태 — [Vue 내장 함수: computed()]
// ============================================================================

const totalSlides = computed(() => slides.value.length)

const currentSlide = computed<StoryboardSlideData | undefined>(
  () => slides.value[selectedIndex.value] ?? slides.value[0],
)

const displayTitle = computed(() =>
  props.viewerTitle || common.value.docTitle || common.value.logo || 'Storyboard',
)

// [사용자 정의 함수] 슬라이드 1장의 모든 텍스트를 검색용 소문자 문자열로 합침
function buildSlideSearchText(slide: StoryboardSlideData): string {
  const parts: string[] = [
    slide.id ?? '',
    slide.content.screenId,
    slide.content.pageTitle,
    slide.content.badge ?? '',
    slide.content.screenState ?? '',
    slide.description.updateCode,
    String(slide.description.page),
  ]

  if (slide.flow?.nodes) {
    for (const node of slide.flow.nodes) {
      parts.push(node.label, node.branch ?? '', node.noBadge ?? '', node.noText ?? '', node.nextLabel ?? '')
    }
  }

  for (const spec of slide.description.specs) {
    parts.push(
      String(spec.no),
      spec.element,
      Array.isArray(spec.description) ? spec.description.join(' ') : spec.description,
      ...(spec.bullets ?? []),
      spec.updatedAt ?? '',
    )
  }

  if (slide.description.feedback) {
    parts.push(
      slide.description.feedback.label ?? '',
      slide.description.feedback.text ?? '',
      slide.description.feedback.updatedAt ?? '',
    )
    for (const item of slide.description.feedback.items ?? []) {
      parts.push(item.label ?? '', item.text, item.updatedAt ?? '')
    }
  }

  return parts.join(' ').toLowerCase()
}

// 검색어에 일치하는 슬라이드 인덱스 Set
const matchedIndexes = computed<Set<number>>(() => {
  const q = searchQuery.value.trim().toLowerCase()
  const matched = new Set<number>()
  slides.value.forEach((slide, idx) => {
    if (!q || buildSlideSearchText(slide).includes(q)) {
      matched.add(idx)
    }
  })
  return matched
})

const isSearching = computed(() => searchQuery.value.trim().length > 0)

// 중앙 카운터 텍스트 (08-admin-storyboard.html과 동일 형식)
const pageCounterText = computed(() => {
  if (isSearching.value) {
    return `검색 ${matchedIndexes.value.size} / ${totalSlides.value}`
  }
  if (viewMode.value === 'single') {
    return `${selectedIndex.value + 1} / ${totalSlides.value}`
  }
  return `전체 ${totalSlides.value}p`
})

// 확대/축소 기준 A4 가로 슬라이드 너비 (142rem)
const baseSlideWidthPx = computed(() => {
  return Math.round(A4_SLIDE_WIDTH_REM * containerMetrics.value.rootFontSize)
})

// 화면 맞춤 계산 대상 슬라이드 인덱스
const targetFitSlideIndex = computed(() => {
  if (isSlideVisible(selectedIndex.value)) return selectedIndex.value
  for (let i = 0; i < slides.value.length; i++) {
    if (isSlideVisible(i)) return i
  }
  return 0
})

// 화면 맞춤 배율 (현재 가용 너비·높이에 A4 슬라이드 전체가 들어오도록 계산)
const fitZoomScale = computed(() => {
  const { availWidth, availHeight, rootFontSize } = containerMetrics.value
  if (availWidth <= 0 || availHeight <= 0) return 1

  const targetSize = slideSizes.value[targetFitSlideIndex.value]
  const slideW = targetSize?.width || baseSlideWidthPx.value
  const slideH = targetSize?.height || (A4_SLIDE_HEIGHT_REM * rootFontSize)

  const raw = Math.min(availWidth / slideW, availHeight / slideH)
  const floored = Math.floor(raw * 100) / 100
  return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, floored))
})

const zoomScale = computed(() => (fitMode.value ? fitZoomScale.value : manualZoom.value))
const zoomPercent = computed(() => Math.round(zoomScale.value * 100))
const isZoomed = computed(() => Math.abs(zoomScale.value - 1) > 0.001)

const slideScalerStyle = computed(() => {
  if (!isZoomed.value) return undefined
  return {
    width: `${baseSlideWidthPx.value}px`,
    transform: `scale(${zoomScale.value})`,
    transformOrigin: 'top left',
  }
})

// ============================================================================
// 3. 감시자 — [Vue 내장 함수: watch()]
// ============================================================================

// 선택된 슬라이드가 바뀌면 JSON 편집기 텍스트 동기화
watch(
  selectedIndex,
  () => {
    if (currentSlide.value) {
      jsonText.value = JSON.stringify(currentSlide.value, null, 2)
    }
    jsonError.value = null
  },
  { immediate: true },
)

// 검색어 입력 시 '슬라이드 보기' 모드였다면 자동으로 '전체 펼치기' 모드로 전환
watch(searchQuery, (val) => {
  if (val.trim() && viewMode.value === 'single') {
    viewMode.value = 'all'
  }
})

// 보기 모드·선택 슬라이드·검색 결과 변경 시 가시 슬라이드 크기 재측정
watch([viewMode, selectedIndex, searchQuery], async () => {
  await nextTick()
  measureContainer()
  measureVisibleSlides()
})

// ============================================================================
// 4. 사용자 정의 헬퍼 & 이벤트 핸들러
// ============================================================================

function getSlideKey(slide: StoryboardSlideData, idx: number): string {
  return slide.id || `${slide.content.screenId}-${idx}`
}

function getActiveDescription(slide: StoryboardSlideData, idx: number): DescriptionId | null {
  return activeDescriptions.value[getSlideKey(slide, idx)] ?? null
}

function setActiveDescription(slide: StoryboardSlideData, idx: number, val: DescriptionId | null) {
  activeDescriptions.value[getSlideKey(slide, idx)] = val
}

function setSlideElement(idx: number, el: unknown) {
  slideElements.value[idx] = el instanceof HTMLElement ? el : null
}

function resolveElement(el: unknown): HTMLElement | null {
  if (el instanceof HTMLElement) return el
  if (el && typeof el === 'object' && '$el' in el) {
    const domEl = (el as { $el?: unknown }).$el
    return domEl instanceof HTMLElement ? domEl : null
  }
  return null
}

function setViewerBarRef(el: unknown) {
  viewerBarEl.value = resolveElement(el)
}

function setSlidesWrapRef(el: unknown) {
  const nextEl = resolveElement(el)
  if (slidesWrapEl.value === nextEl) return
  if (slidesWrapEl.value && containerResizeObserver) {
    containerResizeObserver.unobserve(slidesWrapEl.value)
  }
  slidesWrapEl.value = nextEl
  if (nextEl && containerResizeObserver) {
    containerResizeObserver.observe(nextEl)
  }
}

function setSlideScalerElement(idx: number, el: unknown) {
  const nextEl = el instanceof HTMLElement ? el : null
  const prevEl = slideScalerElements.value[idx] ?? null
  if (prevEl === nextEl) return

  if (prevEl && slideResizeObserver) {
    slideResizeObserver.unobserve(prevEl)
  }
  slideScalerElements.value[idx] = nextEl
  if (nextEl) {
    scalerElToIndex.set(nextEl, idx)
    slideResizeObserver?.observe(nextEl)
  }
}

function measureContainer() {
  if (typeof window === 'undefined') return
  const rootFontSize = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 10
  const wrap = slidesWrapEl.value
  let availWidth = window.innerWidth - 32
  if (wrap) {
    const cs = getComputedStyle(wrap)
    const padX = (Number.parseFloat(cs.paddingLeft) || 0) + (Number.parseFloat(cs.paddingRight) || 0)
    availWidth = Math.max(200, wrap.clientWidth - padX - 4)
  }

  const navRect = viewerBarEl.value?.getBoundingClientRect()
  const topOffset = navRect ? Math.max(navRect.bottom, navRect.height) : 56
  const availHeight = Math.max(240, window.innerHeight - topOffset - 36)

  containerMetrics.value = { availWidth, availHeight, rootFontSize }
}

function measureSlideSize(idx: number) {
  const el = slideScalerElements.value[idx]
  if (!el) return
  const width = el.offsetWidth
  const height = el.offsetHeight
  if (width > 0 && height > 0) {
    const prev = slideSizes.value[idx]
    if (!prev || prev.width !== width || prev.height !== height) {
      slideSizes.value[idx] = { width, height }
    }
  }
}

function measureVisibleSlides() {
  slides.value.forEach((_, idx) => {
    if (isSlideVisible(idx)) {
      measureSlideSize(idx)
    }
  })
}

function getSlideStageStyle(idx: number) {
  if (!isZoomed.value) return undefined
  const size = slideSizes.value[idx]
  const baseW = size?.width || baseSlideWidthPx.value
  const scaledW = Math.round(baseW * zoomScale.value)
  if (!size?.height) {
    return { width: `${scaledW}px` }
  }
  return {
    width: `${scaledW}px`,
    height: `${Math.round(size.height * zoomScale.value)}px`,
  }
}

function zoomIn() {
  const current = zoomPercent.value
  const next = Math.min(
    MAX_ZOOM_PERCENT,
    Math.floor(current / ZOOM_STEP_PERCENT) * ZOOM_STEP_PERCENT + ZOOM_STEP_PERCENT,
  )
  fitMode.value = false
  manualZoom.value = next / 100
}

function zoomOut() {
  const current = zoomPercent.value
  const next = Math.max(
    MIN_ZOOM_PERCENT,
    Math.ceil(current / ZOOM_STEP_PERCENT) * ZOOM_STEP_PERCENT - ZOOM_STEP_PERCENT,
  )
  fitMode.value = false
  manualZoom.value = next / 100
}

function resetZoom() {
  fitMode.value = false
  manualZoom.value = 1
}

async function toggleFitToScreen() {
  if (fitMode.value) {
    fitMode.value = false
    manualZoom.value = 1
    return
  }
  measureContainer()
  measureVisibleSlides()
  fitMode.value = true
  await nextTick()
  measureContainer()
  measureVisibleSlides()
}

// 슬라이드 가시성 판별 (검색 필터 + 전체 펼치기 / 슬라이드 보기)
function isSlideVisible(idx: number): boolean {
  if (!matchedIndexes.value.has(idx)) return false
  if (viewMode.value === 'single') return idx === selectedIndex.value
  return true
}

// 슬라이드별 핀 데모 목록 생성 (screens/<screenId>.vue 미구현 시 폴백용)
function getDemoPins(slide: StoryboardSlideData) {
  const pins: { id: string, label: string }[] = []
  for (const spec of slide.description.specs) {
    if (/^\d/.test(String(spec.no).trim())) {
      pins.push({ id: String(spec.no), label: spec.element })
      if (spec.relatedNos?.length) {
        for (const rel of spec.relatedNos) {
          pins.push({ id: String(rel), label: `${spec.element} (하위)` })
        }
      }
    }
  }
  return pins
}

// 특정 인덱스로 페이지 이동
async function goToIndex(targetIdx: number, behavior: ScrollBehavior = 'smooth') {
  if (totalSlides.value === 0) return
  const clamped = Math.max(0, Math.min(totalSlides.value - 1, targetIdx))
  selectedIndex.value = clamped

  await nextTick()
  if (viewMode.value === 'all') {
    slideElements.value[clamped]?.scrollIntoView({ behavior, block: 'start' })
  }
  else {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
}

function goPrev() {
  goToIndex(selectedIndex.value - 1)
}

function goNext() {
  goToIndex(selectedIndex.value + 1)
}

function handleSelectChange(event: Event) {
  const value = Number((event.target as HTMLSelectElement).value)
  if (!Number.isNaN(value)) {
    goToIndex(value)
  }
}

async function setViewMode(mode: 'all' | 'single') {
  viewMode.value = mode
  await nextTick()
  if (mode === 'all') {
    slideElements.value[selectedIndex.value]?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }
  else {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
}

function handlePrint() {
  window.print()
}

// JSON 편집 적용 / 원본 복원
function applyJsonChanges() {
  try {
    const parsed = JSON.parse(jsonText.value) as StoryboardSlideData
    if (!parsed.content || !parsed.description) {
      throw new Error('content, description 필드가 모두 필요합니다.')
    }
    slides.value[selectedIndex.value] = parsed
    jsonError.value = null
  }
  catch (err) {
    jsonError.value = err instanceof Error ? err.message : '유효한 JSON 형식이 아닙니다.'
  }
}

function resetSampleJson() {
  const original = props.document.slides[selectedIndex.value]
  if (!original) return
  slides.value[selectedIndex.value] = structuredClone(original)
  jsonText.value = JSON.stringify(original, null, 2)
  jsonError.value = null
}

// ============================================================================
// 5. 키보드 단축키 (← / → / + / - / 0) — [Vue 생명주기 훅: onMounted / onBeforeUnmount]
// ============================================================================

function handleKeydown(e: KeyboardEvent) {
  const tagName = (e.target as HTMLElement | null)?.tagName
  if (tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT') return
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    goNext()
  }
  else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    goPrev()
  }
  else if (!e.ctrlKey && !e.metaKey && !e.altKey) {
    if (e.key === '+' || e.key === '=') {
      e.preventDefault()
      zoomIn()
    }
    else if (e.key === '-') {
      e.preventDefault()
      zoomOut()
    }
    else if (e.key === '0') {
      e.preventDefault()
      resetZoom()
    }
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('resize', measureContainer)

  if (typeof ResizeObserver !== 'undefined') {
    containerResizeObserver = new ResizeObserver(() => {
      measureContainer()
    })
    if (slidesWrapEl.value) {
      containerResizeObserver.observe(slidesWrapEl.value)
    }

    slideResizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const target = entry.target as HTMLElement
        const idx = scalerElToIndex.get(target)
        if (idx !== undefined) {
          measureSlideSize(idx)
        }
      }
    })
    Object.entries(slideScalerElements.value).forEach(([key, el]) => {
      if (el) {
        scalerElToIndex.set(el, Number(key))
        slideResizeObserver?.observe(el)
      }
    })
  }

  measureContainer()
  measureVisibleSlides()
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('resize', measureContainer)
  containerResizeObserver?.disconnect()
  slideResizeObserver?.disconnect()
})
</script>

<template>
  <Flex
    dir="col"
    class="sb-viewer min-h-[calc(100vh-5.6rem)] w-full bg-zinc-600 print:min-h-0 print:bg-white"
  >
    <!-- ======================================================================
         상단 스티키 뷰어 컨트롤 바 (08-admin-storyboard.html 동일 UI)
         ====================================================================== -->
    <Flex
      :ref="setViewerBarRef"
      tag="nav"
      wrap
      align="bwc"
      gap="3"
      class="sticky top-0 z-30 border-b border-zinc-700 bg-zinc-900 px-4 py-2 text-zinc-100 shadow-md print:hidden"
    >
      <!-- 좌측: 문서 제목 + 총 페이지 배지 -->
      <Flex align="sc" gap="2" class="min-w-0">
        <span class="truncate text-[1.3rem] font-bold tracking-tight text-white">
          {{ displayTitle }}
        </span>
        <span class="shrink-0 rounded-full bg-blue-600 px-2 py-0.5 text-[1rem] font-bold text-white">
          {{ totalSlides }}p
        </span>
      </Flex>

      <!-- 중앙: 이전 / 페이지 선택 드롭다운 / 다음 / 카운터 -->
      <Flex align="sc" gap="2">
        <button
          type="button"
          title="이전 페이지 (←)"
          :disabled="selectedIndex <= 0"
          class="cursor-pointer rounded-[0.5rem] border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-[1.1rem] font-semibold text-zinc-200 transition hover:bg-zinc-700 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          @click="goPrev"
        >
          ◀ 이전
        </button>

        <select
          :value="selectedIndex"
          aria-label="슬라이드 페이지 선택"
          class="max-w-[34rem] cursor-pointer rounded-[0.5rem] border border-zinc-700 bg-zinc-800 px-2 py-1 text-[1.1rem] text-zinc-100 focus:border-blue-500 focus:outline-none"
          @change="handleSelectChange"
        >
          <option
            v-for="(slide, idx) in slides"
            :key="getSlideKey(slide, idx)"
            :value="idx"
          >
            {{ formatStoryboardPage(slide.description.page) }} · {{ slide.content.screenId }} — {{ slide.content.pageTitle }}{{ hasStoryboardScreen(slide.content.screenId) ? ' ●' : '' }}
          </option>
        </select>

        <button
          type="button"
          title="다음 페이지 (→)"
          :disabled="selectedIndex >= totalSlides - 1"
          class="cursor-pointer rounded-[0.5rem] border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-[1.1rem] font-semibold text-zinc-200 transition hover:bg-zinc-700 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          @click="goNext"
        >
          다음 ▶
        </button>

        <span class="min-w-[6rem] text-center text-[1.1rem] text-zinc-400">
          {{ pageCounterText }}
        </span>
      </Flex>

      <!-- 우측: 검색 / 확대·축소·화면 맞춤 / 전체 펼치기 / 슬라이드 보기 / JSON 편집 / PDF·인쇄 -->
      <Flex wrap align="sc" gap="2">
        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="화면/API/키워드 검색..."
            class="w-[19rem] rounded-[0.5rem] border border-zinc-700 bg-zinc-800 py-1 pr-6 pl-2.5 text-[1.1rem] text-zinc-100 placeholder:text-zinc-400 focus:border-blue-500 focus:outline-none"
          >
          <button
            v-if="searchQuery"
            type="button"
            title="검색어 지우기"
            class="absolute top-1/2 right-1.5 -translate-y-1/2 cursor-pointer rounded px-1 text-[1rem] text-zinc-400 hover:text-white"
            @click="searchQuery = ''"
          >
            ✕
          </button>
        </div>

        <!-- 확대 / 축소 / 배율 초기화 -->
        <Flex
          align="sc"
          class="overflow-hidden rounded-[0.5rem] border border-zinc-700 bg-zinc-800"
        >
          <button
            type="button"
            title="축소 (-)"
            aria-label="축소"
            :disabled="zoomPercent <= MIN_ZOOM_PERCENT"
            class="cursor-pointer px-2 py-1 text-[1.15rem] font-bold text-zinc-200 transition hover:bg-zinc-700 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            @click="zoomOut"
          >
            −
          </button>

          <button
            type="button"
            title="100% 원본 크기로 초기화 (0)"
            aria-label="배율 100%로 초기화"
            class="min-w-[4.8rem] cursor-pointer border-x border-zinc-700 px-2 py-1 text-center font-mono text-[1.05rem] font-semibold text-zinc-100 tabular-nums transition hover:bg-zinc-700 hover:text-white"
            @click="resetZoom"
          >
            {{ zoomPercent }}%
          </button>

          <button
            type="button"
            title="확대 (+)"
            aria-label="확대"
            :disabled="zoomPercent >= MAX_ZOOM_PERCENT"
            class="cursor-pointer px-2 py-1 text-[1.15rem] font-bold text-zinc-200 transition hover:bg-zinc-700 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            @click="zoomIn"
          >
            +
          </button>
        </Flex>

        <button
          type="button"
          :title="fitMode ? '화면 맞춤 해제 (100% 원본 크기)' : '현재 화면 크기에 슬라이드 맞춤'"
          :class="[
            'cursor-pointer rounded-[0.5rem] border px-2.5 py-1 text-[1.1rem] font-semibold transition',
            fitMode
              ? 'border-blue-500 bg-blue-600 text-white'
              : 'border-zinc-700 bg-zinc-800 text-zinc-200 hover:bg-zinc-700 hover:text-white',
          ]"
          @click="toggleFitToScreen"
        >
          화면 맞춤
        </button>

        <button
          type="button"
          :class="[
            'cursor-pointer rounded-[0.5rem] border px-2.5 py-1 text-[1.1rem] font-semibold transition',
            viewMode === 'all'
              ? 'border-blue-500 bg-blue-600 text-white'
              : 'border-zinc-700 bg-zinc-800 text-zinc-200 hover:bg-zinc-700 hover:text-white',
          ]"
          @click="setViewMode('all')"
        >
          전체 펼치기
        </button>

        <button
          type="button"
          :class="[
            'cursor-pointer rounded-[0.5rem] border px-2.5 py-1 text-[1.1rem] font-semibold transition',
            viewMode === 'single'
              ? 'border-blue-500 bg-blue-600 text-white'
              : 'border-zinc-700 bg-zinc-800 text-zinc-200 hover:bg-zinc-700 hover:text-white',
          ]"
          @click="setViewMode('single')"
        >
          슬라이드 보기
        </button>

        <button
          type="button"
          :class="[
            'cursor-pointer rounded-[0.5rem] border px-2.5 py-1 text-[1.1rem] font-semibold transition',
            showJsonEditor
              ? 'border-amber-500 bg-amber-600 text-white'
              : 'border-zinc-700 bg-zinc-800 text-zinc-200 hover:bg-zinc-700 hover:text-white',
          ]"
          @click="showJsonEditor = !showJsonEditor"
        >
          JSON 편집
        </button>

        <button
          type="button"
          title="A4 가로 비율로 인쇄 / PDF 저장"
          class="cursor-pointer rounded-[0.5rem] border border-emerald-500 bg-emerald-600 px-2.5 py-1 text-[1.1rem] font-semibold text-white transition hover:bg-emerald-700"
          @click="handlePrint"
        >
          PDF / 인쇄
        </button>
      </Flex>
    </Flex>

    <!-- ======================================================================
         JSON 실시간 확인 / 편집 패널 (선택 시 토글)
         ====================================================================== -->
    <div
      v-if="showJsonEditor && currentSlide"
      class="mx-auto mt-4 w-[min(142rem,calc(100%-3.2rem))] rounded-lg border border-zinc-700 bg-card p-4 shadow-lg print:hidden"
    >
      <Flex wrap align="bwc" gap="2" class="mb-2">
        <div>
          <h2 class="text-sm font-bold">
            현재 슬라이드 JSON 데이터 ({{ currentSlide.content.screenId }} · {{ currentSlide.content.pageTitle }})
          </h2>
          <p class="text-xs text-muted-foreground">
            JSON을 수정하고 적용하면 제목영역 · 플로우영역 · 설명영역이 즉시 반영됩니다.
          </p>
        </div>
        <Flex align="sc" gap="2">
          <button
            type="button"
            class="cursor-pointer rounded border px-2.5 py-1 text-xs font-medium hover:bg-muted"
            @click="resetSampleJson"
          >
            원본 복원
          </button>
          <button
            type="button"
            class="cursor-pointer rounded bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700"
            @click="applyJsonChanges"
          >
            JSON 적용
          </button>
        </Flex>
      </Flex>

      <p
        v-if="jsonError"
        class="mb-2 rounded border border-red-300 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700"
      >
        {{ jsonError }}
      </p>

      <textarea
        v-model="jsonText"
        rows="12"
        spellcheck="false"
        class="w-full rounded-md border bg-zinc-950 p-3 font-mono text-xs text-zinc-100 focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />
    </div>

    <!-- ======================================================================
         본문 슬라이드 리스트 영역
         - 전체 펼치기: 모든 슬라이드 세로 나열
         - 슬라이드 보기: 현재 슬라이드만 표시 (인쇄 시에는 전체 슬라이드 출력)
         ====================================================================== -->
    <Flex
      :ref="setSlidesWrapRef"
      dir="col"
      align="ss"
      gap="6"
      class="sb-slides-wrap w-full overflow-x-auto px-4 pt-5 pb-12 print:block print:overflow-visible print:p-0"
    >
      <!-- 검색 결과 없음 안내 -->
      <Flex
        v-if="isSearching && matchedIndexes.size === 0"
        dir="col"
        align="cc"
        gap="3"
        class="mx-auto my-12 rounded-lg border border-zinc-500 bg-zinc-800/80 px-10 py-8 text-center text-zinc-200 print:hidden"
      >
        <p class="text-sm font-bold">
          "{{ searchQuery }}" 에 일치하는 슬라이드가 없습니다.
        </p>
        <button
          type="button"
          class="cursor-pointer rounded bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          @click="searchQuery = ''"
        >
          검색 초기화
        </button>
      </Flex>

      <div
        v-for="(slide, idx) in slides"
        :key="getSlideKey(slide, idx)"
        :ref="el => setSlideElement(idx, el)"
        :class="[
          'sb-slide-item min-w-full scroll-mt-[5.6rem]',
          isSlideVisible(idx) ? 'flex' : 'hidden print:flex',
        ]"
      >
        <div
          :class="[
            'sb-slide-stage mx-auto shrink-0',
            !isZoomed && 'w-[142rem]',
          ]"
          :style="getSlideStageStyle(idx)"
        >
          <div
            :ref="el => setSlideScalerElement(idx, el)"
            class="sb-slide-scaler w-full"
            :style="slideScalerStyle"
          >
            <StoryboardSlide
              :common="common"
              :data="slide"
              :active-description="getActiveDescription(slide, idx)"
              @update:active-description="val => setActiveDescription(slide, idx, val)"
            >
              <!--
                매핑된 와이어프레임 화면(screens/<screenId>.vue)이 있으면 자동 렌더링,
                아직 구현되지 않은 화면이면 핀 연동 데모 폴백 렌더링
              -->
              <template
                v-if="getStoryboardScreen(slide.content.screenId) || getDemoPins(slide).length > 0"
                #default="{ isPinActive, toggleDescription }"
              >
                <component
                  :is="getStoryboardScreen(slide.content.screenId)"
                  v-if="getStoryboardScreen(slide.content.screenId)"
                  :slide="slide"
                />

                <Flex
                  v-else
                  dir="col"
                  gap="4"
                  class="flex-1 justify-between rounded border-[1.5px] border-dashed border-gray-300 bg-gray-50/70 p-5"
                >
                  <div>
                    <div class="text-xs font-bold text-gray-800">
                      내용 영역 (미구현 화면 · 핀 연동 데모)
                    </div>
                    <p class="mt-1 text-[1.1rem] text-gray-500">
                      <code>app/components/storyboard/screens/{{ slide.content.screenId }}.vue</code>
                      파일을 생성하면 이 자리에 실제 와이어프레임 화면이 자동으로 연결됩니다.
                    </p>

                    <Grid cols="2" gap="2.5" class="mt-4">
                      <Flex
                        v-for="pin in getDemoPins(slide)"
                        :key="pin.id"
                        align="sc"
                        gap="2"
                        role="button"
                        tabindex="0"
                        :class="[
                          'cursor-pointer rounded border px-3 py-2.5 text-left transition-all duration-150',
                          isPinActive(pin.id)
                            ? 'border-amber-500 bg-amber-50 shadow-sm ring-2 ring-amber-300/70'
                            : 'border-gray-300 bg-white hover:border-blue-400 hover:bg-blue-50/40',
                        ]"
                        @click="toggleDescription(pin.id)"
                        @keydown.enter.prevent="toggleDescription(pin.id)"
                        @keydown.space.prevent="toggleDescription(pin.id)"
                      >
                        <StoryboardPin :description="pin.id" :inline="false" />
                        <div class="min-w-0">
                          <div class="truncate text-[1.1rem] font-bold text-gray-800">
                            {{ pin.label }}
                          </div>
                          <div class="font-mono text-[0.95rem] text-gray-400">
                            description="{{ pin.id }}"
                          </div>
                        </div>
                      </Flex>
                    </Grid>
                  </div>

                  <div class="rounded border border-blue-200 bg-blue-50/70 px-3 py-2 text-[1.05rem] text-blue-900">
                    <strong>Tip:</strong>
                    <code>screens/ADMIN_00_01.vue</code>를 참고해 새 화면 파일을 만들고
                    <code>&lt;StoryboardPin description="번호" /&gt;</code> 또는
                    <code>useStoryboardContext()</code>를 사용하면 우측 설명표와 자동으로 양방향 연동됩니다.
                  </div>
                </Flex>
              </template>
            </StoryboardSlide>
          </div>
        </div>
      </div>
    </Flex>
  </Flex>
</template>

<style scoped>
@media print {
  @page {
    size: A4 landscape;
    margin: 5mm;
  }

  .sb-slide-item {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 287mm !important;
    height: 197mm !important;
    min-width: 0 !important;
    margin: 0 auto !important;
    padding: 0 !important;
    break-after: page;
    page-break-after: always;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .sb-slide-item:last-child {
    break-after: auto;
    page-break-after: auto;
  }

  .sb-slide-stage {
    width: auto !important;
    height: auto !important;
    min-width: 0 !important;
    max-width: none !important;
    margin: 0 !important;
  }

  .sb-slide-scaler {
    width: 142rem !important;
    transform: none !important;
    zoom: 0.74 !important;
  }
}
</style>

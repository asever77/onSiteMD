<!--
  StoryboardViewer 컴포넌트
  08-admin-storyboard.html과 동일한 상단 컨트롤 바 + 전체 펼치기 / 슬라이드 보기 / 검색 / PDF 인쇄 뷰어입니다.
  - 상단 바: 문서 제목·총 페이지 수 | 이전/선택/다음 페이지 이동 | 키워드 검색 | 전체 펼치기 / 슬라이드 보기 | JSON 편집 | PDF/인쇄
  - 키보드 단축키: ← (이전 슬라이드), → (다음 슬라이드)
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
// 5. 키보드 단축키 (← / →) — [Vue 생명주기 훅: onMounted / onBeforeUnmount]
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
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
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

      <!-- 우측: 검색 / 전체 펼치기 / 슬라이드 보기 / JSON 편집 / PDF·인쇄 -->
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
      dir="col"
      align="sc"
      gap="6"
      class="sb-slides-wrap w-full overflow-x-auto px-4 pt-5 pb-12 print:block print:overflow-visible print:p-0"
    >
      <!-- 검색 결과 없음 안내 -->
      <Flex
        v-if="isSearching && matchedIndexes.size === 0"
        dir="col"
        align="cc"
        gap="3"
        class="my-12 rounded-lg border border-zinc-500 bg-zinc-800/80 px-10 py-8 text-center text-zinc-200 print:hidden"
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
          'sb-slide-item w-full scroll-mt-[5.6rem] justify-center',
          isSlideVisible(idx) ? 'flex' : 'hidden print:flex',
        ]"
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
    </Flex>
  </Flex>
</template>

<style scoped>
@media print {
  @page {
    size: 15.5in 9.2in landscape;
    margin: 0.15in;
  }

  .sb-slide-item {
    display: flex !important;
    margin: 0 !important;
    padding: 0 !important;
  }
}
</style>

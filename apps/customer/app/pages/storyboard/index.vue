<!--
  <script setup lang="ts">
  [Vue 문법] Vue 3 Composition API의 축약 문법입니다.
  이 안에서 선언한 변수, 함수, import한 컴포넌트는 별도 return 없이 <template>에서 바로 사용할 수 있습니다.
-->
<script setup lang="ts">
// [Vue 내장 함수(API)] Vue가 기본 제공하는 반응형/감시 도구들
// - ref      : 값이 바뀌면 화면을 자동으로 다시 그리게 만드는 반응형 상태 생성 함수
// - computed : 다른 반응형 상태를 기반으로 계산된 값을 자동 갱신(캐싱)해 주는 함수
// - watch    : 특정 반응형 상태의 변화를 감시하다가 바뀔 때마다 콜백을 실행하는 함수
import { computed, ref, watch } from 'vue'

// [프로젝트 내부 컴포넌트 / 타입] 이 프로젝트에서 직접 만든 공통 레이아웃 / 스토리보드 컴포넌트와 TypeScript 타입
import { Flex, Grid } from '~/components/common/Layout'
import {
  getStoryboardScreen,
  hasStoryboardScreen,
  StoryboardPin,
  StoryboardSlide,
  type DescriptionId,
  type StoryboardSlideData,
} from '~/components/storyboard'

// [샘플 데이터] 정적 JSON 파일 (원본 데이터로 유지하고 직접 수정하지 않음)
import sampleSlidesRaw from '~/components/storyboard/sample.json'

// ============================================================================
// 1. 반응형 상태 정의 — [Vue 내장 함수: ref()] 사용
//    * 주의: <script> 안에서는 `변수명.value`로 읽고 써야 하며,
//            <template> 안에서는 Vue가 자동으로 풀어주므로 `.value` 없이 `변수명`만 씁니다.
// ============================================================================

// 전체 슬라이드 목록 상태
// - ref(...)           : [Vue 내장 함수] 배열을 반응형 상태로 감쌈
// - structuredClone(...) : [JS/브라우저 기본 함수] 원본 JSON이 수정되지 않도록 깊은 복사(Deep Copy)
// - as StoryboardSlideData[] : [TypeScript 문법] JSON 데이터를 스토리보드 타입으로 단언
// as는 타입단언(Type Assertion) 
const slides = ref<StoryboardSlideData[]>(
  structuredClone(sampleSlidesRaw) as StoryboardSlideData[],
)

// 현재 선택된 슬라이드의 배열 인덱스 (0부터 시작)
const selectedIndex = ref(0)

// 현재 활성화(강조)된 설명 항목 ID (선택된 항목이 없으면 null)
const activeDescription = ref<DescriptionId | null>(null)

// 내용 영역에 핀 연동 데모 UI를 보여줄지 여부 (true: 데모 표시, false: 빈 슬롯 표시)
const showPinDemo = ref(true)

// 상단 JSON 편집기 패널을 열지 여부
const showJsonEditor = ref(false)

// JSON 편집기 <textarea>에 표시되고 편집되는 문자열
const jsonText = ref('')

// JSON 파싱/검증 실패 시 표시할 에러 메시지 (정상일 때는 null)
const jsonError = ref<string | null>(null)

// ============================================================================
// 2. 계산된 상태 정의 — [Vue 내장 함수: computed()] 사용
//    * 의존하는 ref 값이 바뀔 때만 자동으로 다시 계산됩니다.
// ============================================================================

// [Vue 내장 함수: computed] 현재 슬라이드 객체 1개 반환
// slides 또는 selectedIndex가 바뀌면 자동으로 최신 슬라이드를 가리킵니다.
const currentSlide = computed<StoryboardSlideData>(
  () => slides.value[selectedIndex.value] ?? slides.value[0]!,
)

// [Vue 내장 함수: computed] 현재 슬라이드의 screenId에 자동 매핑된 와이어프레임 컴포넌트
// screens/<screenId>.vue 파일이 있으면 해당 컴포넌트를 반환하고, 없으면 null을 반환합니다.
const currentScreenComponent = computed(() =>
  getStoryboardScreen(currentSlide.value.content.screenId),
)

// [Vue 내장 함수: computed] 현재 슬라이드의 설명표(specs)에서 숫자로 시작하는 번호들을 뽑아
// 데모용 핀 목록을 자동으로 생성합니다.
const demoPins = computed(() => {
  const pins: { id: string, label: string }[] = []
  for (const spec of currentSlide.value.description.specs) {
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
})

// ============================================================================
// 3. 상태 변화 감시 — [Vue 내장 함수: watch()] 사용
// ============================================================================

// [Vue 내장 함수: watch] selectedIndex(선택된 슬라이드 번호)가 바뀔 때마다 실행됩니다.
// - activeDescription 초기화, JSON 편집기 텍스트를 새 슬라이드 데이터로 동기화, 에러 초기화
// - { immediate: true }: 페이지가 처음 열릴 때도 즉시 1회 실행하라는 Vue 옵션
watch(
  selectedIndex,
  () => {
    activeDescription.value = null
    // [JS 기본 함수: JSON.stringify] 객체를 들여쓰기(2칸)된 JSON 문자열로 변환
    jsonText.value = JSON.stringify(currentSlide.value, null, 2)
    jsonError.value = null
  },
  { immediate: true },
)

// ============================================================================
// 4. 이벤트 핸들러 — [사용자 정의 함수] (개발자가 직접 만든 일반 함수)
//    * <template>에서 @click="함수명" 형태로 버튼 클릭 시 호출됩니다.
// ============================================================================

// [사용자 정의 함수] JSON 편집기에서 수정한 내용을 현재 슬라이드에 반영
function applyJsonChanges() {
  try {
    // [JS 기본 함수: JSON.parse] 문자열을 JavaScript 객체로 변환
    const parsed = JSON.parse(jsonText.value) as StoryboardSlideData
    if (!parsed.header || !parsed.content || !parsed.description) {
      throw new Error('header, content, description 필드가 모두 필요합니다.')
    }
    // 반응형 ref 배열의 현재 항목을 교체 → Vue가 감지하여 화면을 즉시 갱신
    slides.value[selectedIndex.value] = parsed
    jsonError.value = null
  }
  catch (err) {
    jsonError.value = err instanceof Error ? err.message : '유효한 JSON 형식이 아닙니다.'
  }
}

// [사용자 정의 함수] 현재 슬라이드를 sample.json의 초기 원본 데이터로 되돌림
function resetSampleJson() {
  const original = (sampleSlidesRaw as StoryboardSlideData[])[selectedIndex.value]
  if (!original) return
  // 원본을 또 한 번 깊은 복사해서 넣어야 이후 재편집 시에도 원본이 안전함
  slides.value[selectedIndex.value] = structuredClone(original)
  jsonText.value = JSON.stringify(original, null, 2)
  jsonError.value = null
}
</script>

<!--
  <template>
  [Vue 문법] 화면에 실제로 렌더링될 HTML 구조를 작성하는 영역입니다.
  주요 기호 정리:
  - {{ 값 }}        : 텍스트 출력 (보간법)
  - :속성="값"      : HTML 속성이나 자식 컴포넌트 prop에 JS 표현식 바인딩 (v-bind 축약)
  - @이벤트="동작"  : 클릭/키보드 등 이벤트 리스너 연결 (v-on 축약)
  - v-if / v-for    : 조건부 렌더링 / 반복 렌더링
  - v-model         : 입력값과 ref 상태를 양방향으로 자동 동기화
-->
<template>
  <div class="space-y-4 w-full">
    <!--
      JSON 실시간 확인 / 편집 패널
      [Vue 문법] v-if="showJsonEditor": showJsonEditor가 true일 때만 DOM에 렌더링
    -->
    <div
      v-if="showJsonEditor"
      class="rounded-lg border bg-card p-4 shadow-sm"
    >
      <Flex wrap align="bwc" gap="2" class="mb-2">
        <div>
          <h2 class="text-sm font-bold">
            슬라이드 JSON 데이터 ({{ currentSlide.content.screenId }})
          </h2>
          <p class="text-xs text-muted-foreground">
            JSON을 수정하고 적용하면 제목영역 · 플로우영역 · 설명영역이 즉시 반영됩니다.
          </p>
        </div>
        <Flex align="sc" gap="2">
          <!-- @click으로 [사용자 정의 함수] resetSampleJson / applyJsonChanges 호출 -->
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

      <!-- jsonError에 에러 메시지가 있을 때만 경고 박스 표시 -->
      <p
        v-if="jsonError"
        class="mb-2 rounded border border-red-300 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700"
      >
        {{ jsonError }}
      </p>

      <!-- [Vue 문법] v-model="jsonText": 사용자가 입력하는 텍스트와 jsonText 상태를 양방향 동기화 -->
      <textarea
        v-model="jsonText"
        rows="12"
        spellcheck="false"
        class="w-full rounded-md border bg-zinc-950 p-3 font-mono text-xs text-zinc-100 focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />
    </div>
    <Grid cols="30rem_1fr" gap="3">
      <Flex dir="col" gap="1">
        <!--
          [Vue 문법]
          - v-for="(slide, idx) in slides" : slides 배열을 순회하며 버튼 반복 생성
          - :key="..."                     : Vue가 각 항목을 효율적으로 추적하기 위한 고유 키
          - :class="[...]"                 : 조건(selectedIndex === idx)에 따라 CSS 클래스 동적 적용
          - @click="selectedIndex = idx"   : 클릭 시 선택된 슬라이드 인덱스 변경
        -->
        <button
          v-for="(slide, idx) in slides"
          :key="slide.id || idx"
          type="button"
          :class="[
            'flex justify-between items-center cursor-pointer rounded border px-2.5 py-1 text-[1.1rem] font-normal transition text-left',
            selectedIndex === idx
              ? 'border-blue-500 bg-blue-600 text-white'
              : 'border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white',
          ]"
          @click="selectedIndex = idx"
        >
          <span><b>[{{ slide.content.screenId }}]</b> · {{ slide.header.pageTitle }}</span>
          <span
            v-if="hasStoryboardScreen(slide.content.screenId)"
            class="inline-block size-1.5 rounded-full bg-emerald-400 align-middle"
            title="와이어프레임 화면 연결됨"
          />
        </button>
      </Flex>
      <!-- 스토리보드 슬라이드 렌더 영역 -->
      <!--
        [커스텀 컴포넌트] StoryboardSlide
        - v-model:active-description="activeDescription"
          : [Vue 문법] 자식 컴포넌트(StoryboardSlide)와 부모(이 페이지)가 activeDescription 값을 양방향 공유
        - :data="currentSlide"
          : [Vue 문법] computed로 계산된 현재 슬라이드 데이터를 자식 컴포넌트의 data prop으로 전달
      -->
      <StoryboardSlide
        v-model:active-description="activeDescription"
        :data="currentSlide"
      >
        <!--
          [Vue 문법: Scoped Slot (범위 슬롯) + 동적 컴포넌트 <component :is>]
          1) screens/<screenId>.vue 파일이 있으면:
            <component :is="currentScreenComponent" :slide="currentSlide" /> 로 실제 와이어프레임 렌더링
          2) 아직 화면 파일이 없고 demoPins가 있으면:
            임시 핀 연동 데모 UI 렌더링
          3) showPinDemo가 false이거나 둘 다 없으면:
            슬롯이 비어 StoryboardSlide 기본 플레이스홀더 표시
        -->
        <template
          v-if="showPinDemo && (currentScreenComponent || demoPins.length > 0)"
          #default="{ isPinActive, toggleDescription }"
        >
          <!-- [Vue 내장 동적 컴포넌트] screenId에 자동 매핑된 실제 와이어프레임 화면 -->
          <component
            :is="currentScreenComponent"
            v-if="currentScreenComponent"
            :slide="currentSlide"
          />

          <!-- 아직 screens/<screenId>.vue 파일이 없는 화면용 데모 폴백 -->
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
                <code>app/components/storyboard/screens/{{ currentSlide.content.screenId }}.vue</code>
                파일을 생성하면 이 자리에 실제 와이어프레임 화면이 자동으로 연결됩니다.
              </p>

              <!--
                demoPins(computed 배열)를 순회하며 데모 핀 카드 생성
                - @keydown.enter.prevent / @keydown.space.prevent
                  : [Vue 이벤트 수식어] Enter/Space 키 입력 시 기본 동작(스크롤 등)을 막고 토글 실행
              -->
              <Grid cols="2" gap="2.5" class="mt-4">
                <Flex
                  v-for="pin in demoPins"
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
                  <!-- [커스텀 컴포넌트] 번호 핀 뱃지 표시 -->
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
    </Grid>
  </div>
</template>


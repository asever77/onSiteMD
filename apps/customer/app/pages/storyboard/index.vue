<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  StoryboardPin,
  StoryboardSlide,
  type DescriptionId,
  type StoryboardSlideData,
} from '~/components/storyboard'
import sampleSlidesRaw from '~/components/storyboard/sample.json'

const slides = ref<StoryboardSlideData[]>(
  structuredClone(sampleSlidesRaw) as StoryboardSlideData[],
)

const selectedIndex = ref(0)
const activeDescription = ref<DescriptionId | null>(null)
const showPinDemo = ref(true)
const showJsonEditor = ref(false)
const jsonText = ref('')
const jsonError = ref<string | null>(null)

const currentSlide = computed<StoryboardSlideData>(
  () => slides.value[selectedIndex.value] ?? slides.value[0]!,
)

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

watch(
  selectedIndex,
  () => {
    activeDescription.value = null
    jsonText.value = JSON.stringify(currentSlide.value, null, 2)
    jsonError.value = null
  },
  { immediate: true },
)

function applyJsonChanges() {
  try {
    const parsed = JSON.parse(jsonText.value) as StoryboardSlideData
    if (!parsed.header || !parsed.content || !parsed.description) {
      throw new Error('header, content, description 필드가 모두 필요합니다.')
    }
    slides.value[selectedIndex.value] = parsed
    jsonError.value = null
  }
  catch (err) {
    jsonError.value = err instanceof Error ? err.message : '유효한 JSON 형식이 아닙니다.'
  }
}

function resetSampleJson() {
  const original = (sampleSlidesRaw as StoryboardSlideData[])[selectedIndex.value]
  if (!original) return
  slides.value[selectedIndex.value] = structuredClone(original)
  jsonText.value = JSON.stringify(original, null, 2)
  jsonError.value = null
}
</script>

<template>
  <div class="space-y-4">
    <!-- 상단 샘플 컨트롤 바 -->
    <div
      class="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-zinc-900 px-4 py-2.5 text-zinc-100 shadow-sm"
    >
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-sm font-bold text-white">Storyboard Component Sample</span>
        <span class="rounded-full bg-blue-600 px-2 py-0.5 text-[1rem] font-bold text-white">
          JSON Driven
        </span>

        <div class="ml-2 flex items-center gap-1.5">
          <button
            v-for="(slide, idx) in slides"
            :key="slide.id || idx"
            type="button"
            :class="[
              'cursor-pointer rounded border px-2.5 py-1 text-xs font-semibold transition',
              selectedIndex === idx
                ? 'border-blue-500 bg-blue-600 text-white'
                : 'border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white',
            ]"
            @click="selectedIndex = idx"
          >
            {{ slide.content.screenId }} · {{ slide.header.pageTitle }}
          </button>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2 text-xs">
        <button
          type="button"
          :class="[
            'cursor-pointer rounded border px-2.5 py-1 font-semibold transition',
            showPinDemo
              ? 'border-amber-500 bg-amber-500/20 text-amber-300'
              : 'border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700',
          ]"
          @click="showPinDemo = !showPinDemo"
        >
          {{ showPinDemo ? '핀 연동 데모 ON' : '빈 슬롯 상태 보기' }}
        </button>

        <button
          type="button"
          :class="[
            'cursor-pointer rounded border px-2.5 py-1 font-semibold transition',
            showJsonEditor
              ? 'border-emerald-500 bg-emerald-600 text-white'
              : 'border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700',
          ]"
          @click="showJsonEditor = !showJsonEditor"
        >
          {{ showJsonEditor ? 'JSON 편집기 닫기' : 'JSON 데이터 보기 / 편집' }}
        </button>
      </div>
    </div>

    <!-- JSON 실시간 확인 / 편집 패널 -->
    <div
      v-if="showJsonEditor"
      class="rounded-lg border bg-card p-4 shadow-sm"
    >
      <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-sm font-bold">
            슬라이드 JSON 데이터 ({{ currentSlide.content.screenId }})
          </h2>
          <p class="text-xs text-muted-foreground">
            JSON을 수정하고 적용하면 제목영역 · 플로우영역 · 설명영역이 즉시 반영됩니다.
          </p>
        </div>
        <div class="flex items-center gap-2">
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
        </div>
      </div>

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

    <!-- 스토리보드 슬라이드 렌더 영역 -->
    <div class="overflow-x-auto rounded-lg bg-zinc-600/90 p-5">
      <div class="flex justify-center">
        <StoryboardSlide
          v-model:active-description="activeDescription"
          :data="currentSlide"
        >
          <!--
            내용(Content) 영역은 추후 개별 와이어프레임 요소 컴포넌트를 배치할 슬롯입니다.
            아래는 빈 슬롯 상태와 description prop 핀 연동 동작을 바로 테스트해 볼 수 있는 샘플 토글입니다.
          -->
          <template v-if="showPinDemo && demoPins.length > 0" #default="{ isPinActive, toggleDescription }">
            <div class="flex flex-1 flex-col justify-between gap-4 rounded border-[1.5px] border-dashed border-gray-300 bg-gray-50/70 p-5">
              <div>
                <div class="text-xs font-bold text-gray-800">
                  내용 영역 (추후 와이어프레임 컴포넌트 배치 예정)
                </div>
                <p class="mt-1 text-[1.1rem] text-gray-500">
                  아래 번호 핀(<code>&lt;StoryboardPin description="..." /&gt;</code>) 또는 우측 설명표의 번호 행을 클릭하면 양쪽이 서로 연결되어 활성화됩니다.
                </p>

                <div class="mt-4 grid grid-cols-2 gap-2.5">
                  <div
                    v-for="pin in demoPins"
                    :key="pin.id"
                    role="button"
                    tabindex="0"
                    :class="[
                      'flex cursor-pointer items-center gap-2 rounded border px-3 py-2.5 text-left transition-all duration-150',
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
                  </div>
                </div>
              </div>

              <div class="rounded border border-blue-200 bg-blue-50/70 px-3 py-2 text-[1.05rem] text-blue-900">
                <strong>Tip:</strong>
                우측 상단 <code>빈 슬롯 상태 보기</code> 버튼을 누르면 기본 슬롯 플레이스홀더를 확인할 수 있으며,
                앞으로 만들 와이어프레임 요소 컴포넌트는
                <code>useStoryboardDescription(() =&gt; props.description)</code>
                또는 <code>&lt;StoryboardPin :description="props.description" /&gt;</code>를 통해 그대로 연결됩니다.
              </div>
            </div>
          </template>
        </StoryboardSlide>
      </div>
    </div>
  </div>
</template>


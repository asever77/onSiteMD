<script setup lang="ts">
import { computed } from 'vue'
import { useStoryboardContext } from './context'
import type { StoryboardContentMeta } from './types'

const props = withDefaults(
  defineProps<{
    meta: StoryboardContentMeta
    wide?: boolean
  }>(),
  {
    wide: false,
  },
)

const ctx = useStoryboardContext()

const activeDescription = computed(() => ctx?.activeDescription.value ?? null)

function selectDescription(id: string | number | null) {
  ctx?.selectDescription(id)
}

function toggleDescription(id: string | number) {
  ctx?.toggleDescription(id)
}

function clearDescription() {
  ctx?.clearDescription()
}

function isPinActive(id: string | number) {
  return ctx?.isPinActive(id) ?? false
}
</script>

<template>
  <main
    :class="[
      'flex min-w-0 flex-1 flex-col bg-white',
      props.wide ? 'px-5 py-3.5' : 'px-4 pt-3 pb-3.5',
    ]"
  >
    <!-- 상단 화면 ID / 상태 메타 바 -->
    <div
      class="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-gray-200 pb-1.5"
    >
      <div class="flex flex-wrap items-center gap-2.5">
        <span
          class="rounded-[0.3rem] border border-gray-300 bg-gray-100 px-[0.7rem] py-0.5 font-mono text-xs font-extrabold text-gray-800"
        >
          {{ meta.screenId }}
        </span>
        <span
          v-if="meta.screenState"
          class="text-[1.15rem] font-bold text-red-500"
        >
          {{ meta.screenState }}
        </span>
      </div>

      <!-- 활성화된 설명 번호 인디케이터 -->
      <div
        v-if="activeDescription"
        class="flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[1.05rem] font-bold text-amber-800"
      >
        <span>선택됨: #{{ activeDescription }}</span>
        <button
          type="button"
          class="ml-0.5 rounded-full px-1 text-amber-600 transition hover:bg-amber-200/70 hover:text-amber-900"
          title="선택 해제"
          @click="clearDescription"
        >
          ✕
        </button>
      </div>
    </div>

    <!-- 실제 와이어프레임 요소가 들어갈 캔버스 스테이지 (Slot) -->
    <div class="flex flex-1 flex-col gap-2.5">
      <slot
        :active-description="activeDescription"
        :select-description="selectDescription"
        :toggle-description="toggleDescription"
        :clear-description="clearDescription"
        :is-pin-active="isPinActive"
      >
        <!-- 슬롯이 비어있을 때 표시되는 기본 플레이스홀더 -->
        <div
          class="flex flex-1 flex-col items-center justify-center rounded border-[1.5px] border-dashed border-gray-300 bg-gray-50/70 p-8 text-center"
        >
          <p class="text-xs font-bold text-gray-500">
            콘텐츠 영역 (Slot)
          </p>
          <p class="mt-1 text-[1.1rem] text-gray-400">
            이 영역에 와이어프레임 요소 컴포넌트를 배치하고
            <code class="rounded bg-gray-200/70 px-1 py-0.5 font-mono text-[1rem] text-gray-600">description</code>
            prop으로 우측 설명과 연결할 수 있습니다.
          </p>
        </div>
      </slot>
    </div>
  </main>
</template>


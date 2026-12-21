<script setup lang="ts">
import { computed } from 'vue'
import { Flex } from '~/components/common/Layout'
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

const LAYER_META = {
  NATIVE: {
    label: 'NATIVE APP',
    className: 'border-violet-300 bg-violet-100 text-violet-900',
  },
  BRIDGE: {
    label: 'WEB + NATIVE BRIDGE',
    className: 'border-amber-300 bg-amber-100 text-amber-950',
  },
  WEB: {
    label: 'WEB (WebView)',
    className: 'border-sky-300 bg-sky-50 text-sky-900',
  },
} as const

const layerBadge = computed(() => (props.meta.layer ? LAYER_META[props.meta.layer] : null))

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
  <Flex
    tag="main"
    dir="col"
    :class="[
      'min-h-0 min-w-0 flex-1 bg-white',
      props.wide ? 'px-5 py-3.5' : 'px-4 pt-3 pb-3.5',
    ]"
  >
    <!-- 상단 화면 ID / 상태 메타 바 -->
    <Flex
      wrap
      align="bwc"
      gap="2"
      class="mb-2.5 border-b border-dashed border-gray-200 pb-1.5"
    >
      <Flex wrap align="sc" gap="2.5">
        <span
          class="rounded-[0.3rem] border border-gray-300 bg-gray-100 px-[0.7rem] py-0.5 font-mono text-xs font-extrabold text-gray-800"
        >
          {{ meta.screenId }}
        </span>
        <span
          v-if="layerBadge"
          :class="['rounded-[0.3rem] border px-[0.65rem] py-0.5 font-mono text-[1rem] font-extrabold tracking-tight', layerBadge.className]"
        >
          {{ layerBadge.label }}
        </span>
        <span
          v-if="meta.screenState"
          class="text-[1.15rem] font-bold text-red-500"
        >
          {{ meta.screenState }}
        </span>
      </Flex>

      <!-- 활성화된 설명 번호 인디케이터 -->
      <Flex
        v-if="activeDescription"
        align="sc"
        gap="1.5"
        class="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[1.05rem] font-bold text-amber-800"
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
      </Flex>
    </Flex>

    <!-- 실제 와이어프레임 요소가 들어갈 캔버스 스테이지 (Slot) -->
    <Flex dir="col" gap="2.5" class="min-h-0 flex-1 overflow-y-auto">
      <slot
        :active-description="activeDescription"
        :select-description="selectDescription"
        :toggle-description="toggleDescription"
        :clear-description="clearDescription"
        :is-pin-active="isPinActive"
      >
        <!-- 슬롯이 비어있을 때 표시되는 기본 플레이스홀더 -->
        <Flex
          dir="col"
          align="cc"
          class="flex-1 rounded border-[1.5px] border-dashed border-gray-300 bg-gray-50/70 p-8 text-center"
        >
          <p class="text-xs font-bold text-gray-500">
            콘텐츠 영역 (Slot)
          </p>
          <p class="mt-1 text-[1.1rem] text-gray-400">
            이 영역에 와이어프레임 요소 컴포넌트를 배치하고
            <code class="rounded bg-gray-200/70 px-1 py-0.5 font-mono text-[1rem] text-gray-600">description</code>
            prop으로 우측 설명과 연결할 수 있습니다.
          </p>
        </Flex>
      </slot>
    </Flex>
  </Flex>
</template>


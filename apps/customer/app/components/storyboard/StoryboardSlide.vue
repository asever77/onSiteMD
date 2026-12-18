<script setup lang="ts">
import { computed } from 'vue'
import { Flex } from '~/components/common/Layout'
import { provideStoryboardContext, type DescriptionId } from './context'
import StoryboardContent from './StoryboardContent.vue'
import StoryboardDescription from './StoryboardDescription.vue'
import StoryboardFlow from './StoryboardFlow.vue'
import StoryboardHeader from './StoryboardHeader.vue'
import type { StoryboardSlideData } from './types'

const props = defineProps<{
  /** JSON 형식의 스토리보드 슬라이드 데이터 */
  data: StoryboardSlideData
}>()

/** 현재 선택(활성화)된 설명 번호 — 양방향 v-model:active-description 지원 */
const activeDescriptionModel = defineModel<DescriptionId | null>('activeDescription', {
  default: null,
})

const hasFlow = computed(() => Boolean(props.data.flow && props.data.flow.nodes.length > 0))
const specs = computed(() => props.data.description.specs)

const ctx = provideStoryboardContext(activeDescriptionModel, specs)

defineExpose({
  activeDescription: ctx.activeDescription,
  selectDescription: ctx.selectDescription,
  toggleDescription: ctx.toggleDescription,
  clearDescription: ctx.clearDescription,
})
</script>

<template>
  <Flex
    tag="section"
    dir="col"
    :id="data.id"
    :data-screen="data.content.screenId"
    :data-title="data.header.pageTitle"
    class="sb-slide min-h-[76rem] w-full min-w-[116rem] max-w-[142rem] overflow-hidden border border-zinc-700 bg-white text-xs leading-[1.45] text-gray-900 shadow-[0_12px_32px_rgba(0,0,0,0.22)]"
  >
    <!-- 1. 제목 영역 -->
    <slot name="header" :header="data.header">
      <StoryboardHeader :data="data.header">
        <template v-if="$slots['header-right']" #right>
          <slot name="header-right" />
        </template>
      </StoryboardHeader>
    </slot>

    <!-- 하단 3분할 본문 (플로우 + 내용 + 설명) -->
    <Flex class="min-h-[72rem] flex-1">
      <!-- 2. 좌측 플로우 영역 (선택) -->
      <slot v-if="hasFlow && data.flow" name="flow" :flow="data.flow">
        <StoryboardFlow :data="data.flow" />
      </slot>

      <!-- 3. 중앙 내용 영역 (기본 슬롯으로 와이어프레임 요소 컴포넌트 삽입) -->
      <StoryboardContent :meta="data.content" :wide="!hasFlow">
        <template v-if="$slots.default" #default="slotProps">
          <slot v-bind="slotProps" />
        </template>
      </StoryboardContent>

      <!-- 4. 우측 설명 영역 -->
      <slot name="description" :description="data.description">
        <StoryboardDescription :data="data.description" />
      </slot>
    </Flex>
  </Flex>
</template>

<style scoped>
@media print {
  .sb-slide {
    width: 100% !important;
    min-width: 0 !important;
    box-shadow: none !important;
    border-color: #9ca3af !important;
    break-after: page;
    page-break-after: always;
  }
}
</style>

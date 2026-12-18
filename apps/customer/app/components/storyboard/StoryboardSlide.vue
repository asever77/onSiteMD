<script setup lang="ts">
import { computed } from 'vue'
import { Flex } from '~/components/common/Layout'
import { provideStoryboardContext, type DescriptionId } from './context'
import StoryboardContent from './StoryboardContent.vue'
import StoryboardDescription from './StoryboardDescription.vue'
import StoryboardFlow from './StoryboardFlow.vue'
import StoryboardHeader from './StoryboardHeader.vue'
import type {
  StoryboardCommonData,
  StoryboardDescriptionData,
  StoryboardHeaderData,
  StoryboardSlideData,
} from './types'

const props = defineProps<{
  /** JSON 형식의 스토리보드 슬라이드 데이터 */
  data: StoryboardSlideData
  /** 문서 공통 헤더/기본 설정 (logo, docTitle, 기본 badge 등) */
  common?: StoryboardCommonData
}>()

/** 현재 선택(활성화)된 설명 번호 — 양방향 v-model:active-description 지원 */
const activeDescriptionModel = defineModel<DescriptionId | null>('activeDescription', {
  default: null,
})

const hasFlow = computed(() => Boolean(props.data.flow && props.data.flow.nodes.length > 0))
const specs = computed(() => props.data.description.specs)

/** 공통 설정(common) + 슬라이드 content(pageTitle, badge) + 개별 header 덮어쓰기 병합 */
const resolvedHeader = computed<StoryboardHeaderData>(() => ({
  logo: props.data.header?.logo ?? props.common?.logo ?? 'Storyboard',
  docTitle: props.data.header?.docTitle ?? props.common?.docTitle ?? '',
  pageTitle: props.data.content.pageTitle ?? props.data.header?.pageTitle ?? '',
  badge: props.data.content.badge ?? props.data.header?.badge ?? props.common?.badge,
}))

/** 공통 updateCodeLabel 기본값을 반영한 설명 데이터 */
const resolvedDescription = computed<StoryboardDescriptionData>(() => ({
  ...props.data.description,
  updateCodeLabel: props.data.description.updateCodeLabel ?? props.common?.updateCodeLabel,
}))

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
    :data-title="resolvedHeader.pageTitle"
    class="sb-slide min-h-[76rem] w-full min-w-[116rem] max-w-[142rem] overflow-hidden border border-zinc-700 bg-white text-xs leading-[1.45] text-gray-900 shadow-[0_12px_32px_rgba(0,0,0,0.22)]"
  >
    <!-- 1. 제목 영역 -->
    <slot name="header" :header="resolvedHeader">
      <StoryboardHeader :data="resolvedHeader">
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
      <slot name="description" :description="resolvedDescription">
        <StoryboardDescription :data="resolvedDescription" />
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

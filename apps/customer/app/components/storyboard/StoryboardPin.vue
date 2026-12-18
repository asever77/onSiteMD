<script setup lang="ts">
import { Flex } from '~/components/common/Layout'
import { useStoryboardDescription, type DescriptionId } from './context'

const props = withDefaults(
  defineProps<{
    /** 우측 설명(StoryboardDescription)의 No. 값과 연결되는 식별자 (예: '1', 2, '3-1') */
    description: DescriptionId
    /** 인라인 여백 적용 여부 */
    inline?: boolean
  }>(),
  {
    inline: true,
  },
)

const { isActive, toggle } = useStoryboardDescription(() => props.description)

function handleClick(event: MouseEvent) {
  event.stopPropagation()
  toggle()
}
</script>

<template>
  <Flex
    tag="button"
    inline
    align="cc"
    type="button"
    :aria-pressed="isActive"
    :title="`설명 #${description} ${isActive ? '선택 해제' : '보기'}`"
    :class="[
      'h-[1.8rem] min-w-[1.8rem] shrink-0 cursor-pointer rounded-full px-1 align-middle text-[0.95rem] font-extrabold leading-none transition-all duration-150 select-none',
      inline && 'mx-0.5',
      isActive
        ? 'scale-110 bg-amber-500 text-white shadow-md ring-[3px] ring-amber-300/80'
        : 'bg-blue-600 text-white shadow-[0_1px_2px_rgba(29,78,216,0.35)] hover:scale-105 hover:bg-blue-700',
    ]"
    @click="handleClick"
  >
    {{ description }}
  </Flex>
</template>


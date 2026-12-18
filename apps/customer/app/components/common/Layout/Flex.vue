<!--
  Flex 레이아웃 컴포넌트
  기본적으로 <div class="flex flex-row"> 로 렌더링됩니다.

  사용 예시:
  <Flex align="bwc" gap="4" class="p-4">
    <div>좌측</div>
    <div>우측</div>
  </Flex>

  <Flex dir="col" align="cc" gap="2">
    <div>위</div>
    <div>아래</div>
  </Flex>

  <Flex tag="section" align="bwc" wrap gap-x="4" gap-y="2">
    <div>시맨틱 태그 + wrap 단축 사용</div>
  </Flex>
-->
<script setup lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { FlexAlign, FlexVariants, LayoutTag } from '.'
import { cn } from 'cn'
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { COL_ALIGN_MAP, flexVariants, ROW_ALIGN_MAP } from '.'

// 부모로부터 전달받을 수 있는 props 타입 정의
// - PrimitiveProps : reka-ui의 as / asChild 지원
interface FlexProps extends PrimitiveProps {
  /** 렌더링할 HTML 태그 (기본값: 'div' / section, article, main, ul 등 지정 가능) */
  tag?: LayoutTag
  /** true이면 inline-flex, 기본(false)은 flex */
  inline?: boolean
  /** 주축 방향: row | col | row-reverse | col-reverse */
  dir?: FlexVariants['dir']
  /**
   * 주축(justify) + 교차축(items) 통합 정렬 단축값
   * - dir이 row 계열이면 ROW_ALIGN_MAP(w-full 포함) 적용
   * - dir이 col 계열이면 COL_ALIGN_MAP(h-full 포함) 적용
   */
  align?: FlexAlign
  /**
   * 줄바꿈 여부 (flex-*)
   * - <Flex wrap> 처럼 boolean 단축 사용 시 flex-wrap 적용
   * - 'nowrap' | 'wrap' | 'wrap-reverse' 문자열 지정도 가능
   */
  wrap?: boolean | FlexVariants['wrap']
  /** 전체 간격 (gap-*): '0' | '0.5' | '1' | '1.5' | '2' | '2.5' | '3' | '4' | '5' | '6' | '8' | '10' | '12' | '16' */
  gap?: FlexVariants['gap']
  /** 가로 간격 (gap-x-*) */
  gapX?: FlexVariants['gapX']
  /** 세로 간격 (gap-y-*) */
  gapY?: FlexVariants['gapY']
  /** 추가 Tailwind 클래스 (cn이 기존 클래스와 충돌 없이 병합) */
  class?: HTMLAttributes['class']
}

// [Vue 컴파일러 매크로] defineProps + withDefaults
// props를 선언하고 기본값을 지정합니다. (기본 HTML 태그는 'div')
const props = withDefaults(defineProps<FlexProps>(), {
  as: 'div',
  inline: false,
  wrap: undefined,
})

// [Vue 내장 함수: computed] boolean wrap(<Flex wrap>)을 cva용 문자열('wrap')로 변환
const resolvedWrap = computed<FlexVariants['wrap']>(() => {
  if (props.wrap === true) return 'wrap'
  if (props.wrap === false || props.wrap === undefined) return undefined
  return props.wrap
})

// [Vue 내장 함수: computed] dir과 align 값에 따라
// 가로용(ROW_ALIGN_MAP) / 세로용(COL_ALIGN_MAP) 클래스를 자동 계산
const alignClass = computed(() => {
  if (!props.align) return undefined
  const isCol = props.dir === 'col' || props.dir === 'col-reverse'
  return isCol
    ? COL_ALIGN_MAP[props.align]
    : ROW_ALIGN_MAP[props.align]
})
</script>

<template>
  <!--
    <Primitive>: reka-ui 컴포넌트. 기본은 <div>로 렌더링되며, tag(또는 as) prop으로 다른 태그로 교체 가능
    :class="cn(...)": flexVariants + alignClass + 외부 class를 충돌 없이 병합
    <slot />: <Flex>...</Flex> 태그 사이에 넣은 자식 요소들이 이 자리에 그대로 들어옴
  -->
  <Primitive
    data-slot="flex"
    :as="props.tag ?? props.as"
    :as-child="props.asChild"
    :class="cn(
      flexVariants({
        inline: props.inline,
        dir: props.dir,
        wrap: resolvedWrap,
        gap: props.gap,
        gapX: props.gapX,
        gapY: props.gapY,
      }),
      alignClass,
      props.class,
    )"
  >
    <slot />
  </Primitive>
</template>

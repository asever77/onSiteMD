<!--
  Grid 레이아웃 컴포넌트
  기본적으로 <div class="grid"> 로 렌더링됩니다.

  사용 예시:
  1) 프리셋 숫자 사용:
     <Grid cols="3" gap="4">...</Grid>

  2) 커스텀 템플릿 사용 (공백 / 언더바 / 대괄호 표기 모두 지원):
     <Grid cols="1fr auto 10rem" rows="auto 1fr" gap="4">...</Grid>
     <Grid cols="1fr_auto_10rem" gap="4">...</Grid>
     <Grid cols="[1fr_auto_10rem]" gap="4">...</Grid>

  3) 시맨틱 태그 변경:
     <Grid tag="section" cols="3" gap="4">...</Grid>
-->
<script setup lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { CSSProperties, HTMLAttributes } from 'vue'
import type {
  GridCols,
  GridColsPreset,
  GridRows,
  GridRowsPreset,
  GridVariants,
  LayoutTag,
} from '.'
import { cn } from 'cn'
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { gridColsMap, gridRowsMap, gridVariants } from '.'

// 부모로부터 전달받을 수 있는 props 타입 정의
interface GridProps extends PrimitiveProps {
  /** 렌더링할 HTML 태그 (기본값: 'div' / section, article, main, ul 등 지정 가능) */
  tag?: LayoutTag
  /** true이면 inline-grid, 기본(false)은 grid */
  inline?: boolean
  /**
   * 가로 열 설정
   * - 프리셋: '1' ~ '12' | 'none'
   * - 커스텀: '1fr auto 10rem' | '1fr_auto_10rem' | '[1fr_auto_10rem]' | 'repeat(auto-fit, minmax(20rem, 1fr))'
   */
  cols?: GridCols
  /**
   * 세로 행 설정
   * - 프리셋: '1' ~ '6' | 'none'
   * - 커스텀: 'auto 1fr auto' | 'auto_1fr_auto' 등
   */
  rows?: GridRows
  /** 배치 흐름 (grid-flow-*): row | col | dense | row-dense | col-dense */
  flow?: GridVariants['flow']
  /** 세로 정렬 (items-*): start | center | end | stretch | baseline */
  items?: GridVariants['items']
  /** 셀 내부 가로 정렬 (justify-items-*): start | center | end | stretch */
  justify?: GridVariants['justify']
  /** 전체 간격 (gap-*): '0' | '0.5' | '1' | '1.5' | '2' | '2.5' | '3' | '4' | '5' | '6' | '8' | '10' | '12' | '16' */
  gap?: GridVariants['gap']
  /** 가로 간격 (gap-x-*) */
  gapX?: GridVariants['gapX']
  /** 세로 간격 (gap-y-*) */
  gapY?: GridVariants['gapY']
  /** 추가 Tailwind 클래스 */
  class?: HTMLAttributes['class']
}

// [Vue 컴파일러 매크로] defineProps + withDefaults
// 기본 HTML 태그는 'div'로 설정합니다.
const props = withDefaults(defineProps<GridProps>(), {
  as: 'div',
  inline: false,
})

// [사용자 정의 함수] Tailwind 임의값 표기('1fr_auto_10rem', '[1fr_auto_10rem]')를
// 표준 CSS grid-template 값('1fr auto 10rem')으로 변환
function normalizeGridTemplate(value: string): string {
  const trimmed = value.trim()
  const unwrapped = trimmed.startsWith('[') && trimmed.endsWith(']')
    ? trimmed.slice(1, -1)
    : trimmed
  return unwrapped.replace(/_/g, ' ')
}

// [Vue 내장 함수: computed] cols/rows가 프리셋('1'~'12' 등)인지 판별
const presetCols = computed<GridColsPreset | undefined>(() =>
  props.cols && props.cols in gridColsMap
    ? (props.cols as GridColsPreset)
    : undefined,
)

const presetRows = computed<GridRowsPreset | undefined>(() =>
  props.rows && props.rows in gridRowsMap
    ? (props.rows as GridRowsPreset)
    : undefined,
)

// [Vue 내장 함수: computed] 프리셋에 없는 커스텀 값이면 CSS 변수(--grid-cols / --grid-rows)로 전달
// * Tailwind는 동적 문자열(`grid-cols-[${cols}]`)을 빌드 시 생성할 수 없기 때문에,
//   정적 클래스 `grid-cols-[var(--grid-cols)]` + CSS 변수 조합을 사용합니다.
//   이 방식은 class="md:grid-cols-3" 같은 반응형 덮어쓰기도 정상 동작합니다.
const hasCustomCols = computed(() => Boolean(props.cols && !presetCols.value))
const hasCustomRows = computed(() => Boolean(props.rows && !presetRows.value))

const customGridStyle = computed<CSSProperties>(() => {
  const style: Record<string, string> = {}
  if (hasCustomCols.value && props.cols) {
    style['--grid-cols'] = normalizeGridTemplate(props.cols)
  }
  if (hasCustomRows.value && props.rows) {
    style['--grid-rows'] = normalizeGridTemplate(props.rows)
  }
  return style
})
</script>

<template>
  <!--
    <Primitive>: 기본은 <div>, 필요 시 <Grid tag="ul"> 처럼 태그 변경 가능
    :style="customGridStyle": 커스텀 cols/rows일 때만 CSS 변수(--grid-cols / --grid-rows) 주입
    <slot />: <Grid>...</Grid> 사이에 감싼 자식 요소들이 렌더링되는 위치
  -->
  <Primitive
    data-slot="grid"
    :as="props.tag ?? props.as"
    :as-child="props.asChild"
    :style="customGridStyle"
    :class="cn(
      gridVariants({
        inline: props.inline,
        cols: presetCols,
        rows: presetRows,
        flow: props.flow,
        items: props.items,
        justify: props.justify,
        gap: props.gap,
        gapX: props.gapX,
        gapY: props.gapY,
      }),
      hasCustomCols && 'grid-cols-[var(--grid-cols)]',
      hasCustomRows && 'grid-rows-[var(--grid-rows)]',
      props.class,
    )"
  >
    <slot />
  </Primitive>
</template>

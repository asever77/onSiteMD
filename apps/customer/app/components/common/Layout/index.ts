// ============================================================================
// Layout 컴포넌트 모음 (Barrel Export)
// 사용하는 쪽에서 한 줄로 함께 import 할 수 있게 묶어 둡니다.
// 예) import { Flex, Grid } from '~/components/common/Layout'
// ============================================================================
import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Flex } from './Flex.vue'
export { default as Grid } from './Grid.vue'

// ----------------------------------------------------------------------------
// 공통 렌더링 태그 타입 (자주 쓰는 시맨틱 태그 자동완성 + 그 외 HTML 태그도 허용)
// ----------------------------------------------------------------------------
export type LayoutTag
  = | 'div'
    | 'section'
    | 'article'
    | 'main'
    | 'aside'
    | 'header'
    | 'footer'
    | 'nav'
    | 'ul'
    | 'ol'
    | 'li'
    | 'form'
    | 'span'
    | (string & {})

// ----------------------------------------------------------------------------
// 공통 간격(gap / gapX / gapY) 매핑
// * Tailwind는 동적 문자열(`gap-${gap}`)을 빌드 시 인식하지 못하므로,
//   이렇게 정적 클래스명을 미리 매핑해 두어야 스타일이 안전하게 생성됩니다.
// ----------------------------------------------------------------------------
const gapScale = {
  '0': 'gap-0',
  '0.5': 'gap-0.5',
  '1': 'gap-1',
  '1.5': 'gap-1.5',
  '2': 'gap-2',
  '2.5': 'gap-2.5',
  '3': 'gap-3',
  '4': 'gap-4',
  '5': 'gap-5',
  '6': 'gap-6',
  '8': 'gap-8',
  '10': 'gap-10',
  '12': 'gap-12',
  '16': 'gap-16',
} as const

const gapXScale = {
  '0': 'gap-x-0',
  '0.5': 'gap-x-0.5',
  '1': 'gap-x-1',
  '1.5': 'gap-x-1.5',
  '2': 'gap-x-2',
  '2.5': 'gap-x-2.5',
  '3': 'gap-x-3',
  '4': 'gap-x-4',
  '5': 'gap-x-5',
  '6': 'gap-x-6',
  '8': 'gap-x-8',
  '10': 'gap-x-10',
  '12': 'gap-x-12',
  '16': 'gap-x-16',
} as const

const gapYScale = {
  '0': 'gap-y-0',
  '0.5': 'gap-y-0.5',
  '1': 'gap-y-1',
  '1.5': 'gap-y-1.5',
  '2': 'gap-y-2',
  '2.5': 'gap-y-2.5',
  '3': 'gap-y-3',
  '4': 'gap-y-4',
  '5': 'gap-y-5',
  '6': 'gap-y-6',
  '8': 'gap-y-8',
  '10': 'gap-y-10',
  '12': 'gap-y-12',
  '16': 'gap-y-16',
} as const

// ----------------------------------------------------------------------------
// Flex 정렬 단축키 타입 및 매핑 (주축 justify + 교차축 items 통합)
// - 앞자리(주축): s(start) | c(center) | e(end) | bw(between) | ar(around) | ev(evenly)
// - 뒷자리(교차축): s(start) | c(center) | e(end)
// ----------------------------------------------------------------------------
export type FlexAlign
  = | 'ss' | 'sc' | 'se'
    | 'cs' | 'cc' | 'ce'
    | 'es' | 'ec' | 'ee'
    | 'bws' | 'bwc' | 'bwe'
    | 'ars' | 'arc' | 'are'
    | 'evs' | 'evc' | 'eve'

/**
 * 가로 배치(row / row-reverse) 컨테이너용 정렬 클래스 매핑.
 * between / around / evenly 사용 시 가로 공간을 채우도록 w-full이 포함됩니다.
 */
export const ROW_ALIGN_MAP: Record<FlexAlign, string> = {
  ss: 'justify-start items-start',
  sc: 'justify-start items-center',
  se: 'justify-start items-end',
  cs: 'justify-center items-start',
  cc: 'justify-center items-center',
  ce: 'justify-center items-end',
  es: 'justify-end items-start',
  ec: 'justify-end items-center',
  ee: 'justify-end items-end',
  bws: 'w-full justify-between items-start',
  bwc: 'w-full justify-between items-center',
  bwe: 'w-full justify-between items-end',
  ars: 'w-full justify-around items-start',
  arc: 'w-full justify-around items-center',
  are: 'w-full justify-around items-end',
  evs: 'w-full justify-evenly items-start',
  evc: 'w-full justify-evenly items-center',
  eve: 'w-full justify-evenly items-end',
}

/**
 * 세로 배치(col / col-reverse) 컨테이너용 정렬 클래스 매핑.
 * Row와 달리 주축이 세로이므로 between / around / evenly 사용 시 h-full이 포함됩니다.
 */
export const COL_ALIGN_MAP: Record<FlexAlign, string> = {
  ss: 'justify-start items-start',
  sc: 'justify-start items-center',
  se: 'justify-start items-end',
  cs: 'justify-center items-start',
  cc: 'justify-center items-center',
  ce: 'justify-center items-end',
  es: 'justify-end items-start',
  ec: 'justify-end items-center',
  ee: 'justify-end items-end',
  bws: 'h-full justify-between items-start',
  bwc: 'h-full justify-between items-center',
  bwe: 'h-full justify-between items-end',
  ars: 'h-full justify-around items-start',
  arc: 'h-full justify-around items-center',
  are: 'h-full justify-around items-end',
  evs: 'h-full justify-evenly items-start',
  evc: 'h-full justify-evenly items-center',
  eve: 'h-full justify-evenly items-end',
}

// ----------------------------------------------------------------------------
// Flex 스타일 변형 정의 (cva)
// 기본값: <div class="flex flex-row">
// ----------------------------------------------------------------------------
export const flexVariants = cva('', {
  variants: {
    inline: {
      false: 'flex',
      true: 'inline-flex',
    },
    dir: {
      'row': 'flex-row',
      'col': 'flex-col',
      'row-reverse': 'flex-row-reverse',
      'col-reverse': 'flex-col-reverse',
    },
    wrap: {
      'nowrap': 'flex-nowrap',
      'wrap': 'flex-wrap',
      'wrap-reverse': 'flex-wrap-reverse',
    },
    gap: gapScale,
    gapX: gapXScale,
    gapY: gapYScale,
  },
  defaultVariants: {
    inline: false,
    dir: 'row',
  },
})

// cva 정의에서 자동으로 TypeScript prop 타입 추출
export type FlexVariants = VariantProps<typeof flexVariants>

// ----------------------------------------------------------------------------
// Grid 프리셋 매핑 & 타입
// - '1'~'12', 'none' 같은 프리셋은 자동완성 + Tailwind 정적 클래스 사용
// - '1fr_auto_10rem', '1fr auto 10rem' 같은 커스텀 템플릿 문자열도 허용
// ----------------------------------------------------------------------------
export const gridColsMap = {
  '1': 'grid-cols-1',
  '2': 'grid-cols-2',
  '3': 'grid-cols-3',
  '4': 'grid-cols-4',
  '5': 'grid-cols-5',
  '6': 'grid-cols-6',
  '7': 'grid-cols-7',
  '8': 'grid-cols-8',
  '9': 'grid-cols-9',
  '10': 'grid-cols-10',
  '11': 'grid-cols-11',
  '12': 'grid-cols-12',
  'none': 'grid-cols-none',
} as const

export const gridRowsMap = {
  '1': 'grid-rows-1',
  '2': 'grid-rows-2',
  '3': 'grid-rows-3',
  '4': 'grid-rows-4',
  '5': 'grid-rows-5',
  '6': 'grid-rows-6',
  'none': 'grid-rows-none',
} as const

export type GridColsPreset = keyof typeof gridColsMap
export type GridRowsPreset = keyof typeof gridRowsMap

// `(string & {})`: 프리셋 자동완성을 유지하면서 임의의 커스텀 문자열도 허용하는 TS 패턴
export type GridCols = GridColsPreset | (string & {})
export type GridRows = GridRowsPreset | (string & {})

// ----------------------------------------------------------------------------
// Grid 스타일 변형 정의 (cva)
// 기본값: <div class="grid">
// ----------------------------------------------------------------------------
export const gridVariants = cva('', {
  variants: {
    inline: {
      false: 'grid',
      true: 'inline-grid',
    },
    cols: gridColsMap,
    rows: gridRowsMap,
    flow: {
      'row': 'grid-flow-row',
      'col': 'grid-flow-col',
      'dense': 'grid-flow-dense',
      'row-dense': 'grid-flow-row-dense',
      'col-dense': 'grid-flow-col-dense',
    },
    items: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch',
      baseline: 'items-baseline',
    },
    justify: {
      start: 'justify-items-start',
      center: 'justify-items-center',
      end: 'justify-items-end',
      stretch: 'justify-items-stretch',
    },
    gap: gapScale,
    gapX: gapXScale,
    gapY: gapYScale,
  },
  defaultVariants: {
    inline: false,
  },
})

export type GridVariants = VariantProps<typeof gridVariants>

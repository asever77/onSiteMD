// ============================================================================
// Typo 컴포넌트 모음 (Barrel Export)
// 사용하는 쪽에서 한 줄로 함께 import 할 수 있게 묶어 둡니다.
// 예) import { Typo } from '~/components/common/Typo'
// ============================================================================
import type { VariantProps } from 'class-variance-authority'
import type { Component } from 'vue'
import { cva } from 'class-variance-authority'

export { default as Typo } from './Typo.vue'

// ----------------------------------------------------------------------------
// 공통 렌더링 태그 타입 (자주 쓰는 시맨틱 태그 자동완성 + 그 외 HTML 태그도 허용)
// ----------------------------------------------------------------------------
export type TypoTag
  = | 'div'
    | 'span'
    | 'p'
    | 'b'
    | 'mark'
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4'
    | 'h5'
    | 'h6'
    | 'small'
    | 'sub'
    | 'sup'
    | 'code'
    | 'a'
    | 'abbr'
    | 'q'
    | 'cite'
    | 'time'
    | 'em'
    | 'i'
    | 'strong'
    | 'label'
    | (string & {})

// ----------------------------------------------------------------------------
// 크기(size) 프리셋 매핑
// * tailwind.css의 1rem = 10px 스케일(--text-xs ~ --text-4xl)을 기준으로 구성
//   - heading-* : 제목용 (font-heading, bold/semibold, tracking-tight)
//   - body-*    : 본문용 (font-sans, regular)
// ----------------------------------------------------------------------------
export const typoSizeMap = {
  'heading-2xl': 'font-heading text-4xl font-bold tracking-tight', // 36px / 40px
  'heading-xl': 'font-heading text-3xl font-bold tracking-tight', // 30px / 36px
  'heading-lg': 'font-heading text-2xl font-bold tracking-tight', // 24px / 32px
  'heading-md': 'font-heading text-xl font-semibold tracking-tight', // 20px / 28px
  'heading-sm': 'font-heading text-lg font-semibold tracking-tight', // 18px / 28px
  'heading-xs': 'font-heading text-base font-semibold', // 16px / 24px
  'body-lg': 'font-sans text-lg font-normal', // 18px / 28px
  'body-md': 'font-sans text-base font-normal', // 16px / 24px
  'body-sm': 'font-sans text-sm font-normal', // 14px / 20px
  'body-xs': 'font-sans text-xs font-normal', // 12px / 16px
} as const

export type TypoSize = keyof typeof typoSizeMap

// ----------------------------------------------------------------------------
// 색상(color) 프리셋 매핑
// * tailwind.css의 시맨틱 컬러 토큰 + 상태 색상 프리셋
// ----------------------------------------------------------------------------
export const typoColorMap = {
  default: 'text-foreground',
  muted: 'text-muted-foreground',
  primary: 'text-primary',
  secondary: 'text-secondary-foreground',
  destructive: 'text-destructive',
  success: 'text-emerald-600 dark:text-emerald-400',
  warning: 'text-amber-600 dark:text-amber-400',
  info: 'text-blue-600 dark:text-blue-400',
  white: 'text-white',
  inherit: 'text-inherit',
} as const

export type TypoColor = keyof typeof typoColorMap

// ----------------------------------------------------------------------------
// 굵기(weight) / 정렬(align) / 말줄임(truncate) / 아이콘 간격(gap) 매핑
// ----------------------------------------------------------------------------
export const typoWeightMap = {
  regular: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
} as const

export const typoAlignMap = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
} as const

export const typoTruncateMap = {
  1: 'truncate',
  2: 'line-clamp-2',
  3: 'line-clamp-3',
  4: 'line-clamp-4',
  5: 'line-clamp-5',
  6: 'line-clamp-6',
} as const

export const typoGapMap = {
  '0': 'gap-0',
  '0.5': 'gap-0.5',
  '1': 'gap-1',
  '1.5': 'gap-1.5',
  '2': 'gap-2',
  '2.5': 'gap-2.5',
  '3': 'gap-3',
  '4': 'gap-4',
} as const

export type TypoTruncatePreset = keyof typeof typoTruncateMap
export type TypoTruncate = boolean | TypoTruncatePreset | `${TypoTruncatePreset}` | number
export type TypoGap = keyof typeof typoGapMap

// ----------------------------------------------------------------------------
// 글자 앞(또는 뒤) 기호 프리셋 매핑
// - 프리셋 키워드: 'bullet' | 'dot' | 'dash' | 'check' | 'notice' | 'star' | 'arrow'
// - 이미지 경로/URL: '/icons/notice.svg', 'https://...', 'data:image/...'
// - Vue 컴포넌트: @lucide/vue 아이콘 등 Component 전달 가능
// - 그 외 문자열: '★', '🔥' 등 기호/이모지 직접 출력
// ----------------------------------------------------------------------------
export const TYPO_SYMBOL_MAP = {
  bullet: '•',
  dot: '·',
  dash: '-',
  check: '✓',
  notice: '※',
  star: '*',
  arrow: '→',
} as const

export type TypoSymbol = keyof typeof TYPO_SYMBOL_MAP
export type TypoIcon = TypoSymbol | Component | (string & {})

// size 프리셋에 맞춘 기본 아이콘(이미지 / SVG 컴포넌트) 크기
export const TYPO_ICON_SIZE_MAP: Record<TypoSize, string> = {
  'heading-2xl': 'size-8',
  'heading-xl': 'size-7',
  'heading-lg': 'size-6',
  'heading-md': 'size-5',
  'heading-sm': 'size-5',
  'heading-xs': 'size-4',
  'body-lg': 'size-5',
  'body-md': 'size-4',
  'body-sm': 'size-4',
  'body-xs': 'size-3.5',
}

// size 프리셋에 맞춘 아이콘-텍스트 기본 간격
export const TYPO_ICON_GAP_MAP: Record<TypoSize, TypoGap> = {
  'heading-2xl': '2.5',
  'heading-xl': '2',
  'heading-lg': '2',
  'heading-md': '1.5',
  'heading-sm': '1.5',
  'heading-xs': '1.5',
  'body-lg': '1.5',
  'body-md': '1.5',
  'body-sm': '1',
  'body-xs': '1',
}

const IMAGE_SRC_PREFIX_RE = /^(?:\/|\.\/|\.\.\/|https?:\/\/|data:image\/)/i
const IMAGE_SRC_EXT_RE = /\.(?:svg|png|jpe?g|webp|gif|avif)(?:\?.*)?$/i

/** icon 문자열이 이미지 경로/URL인지 판별 */
export function isImageIconSrc(value: string): boolean {
  const trimmed = value.trim()
  return IMAGE_SRC_PREFIX_RE.test(trimmed) || IMAGE_SRC_EXT_RE.test(trimmed)
}

// ----------------------------------------------------------------------------
// Typo 스타일 변형 정의 (cva)
// 기본값: body-md (16px regular), default (text-foreground)
// ----------------------------------------------------------------------------
export const typoVariants = cva('', {
  variants: {
    size: typoSizeMap,
    color: typoColorMap,
    weight: typoWeightMap,
    align: typoAlignMap,
  },
  defaultVariants: {
    size: 'body-md',
    color: 'default',
  },
})

export type TypoVariants = VariantProps<typeof typoVariants>

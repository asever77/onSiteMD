<!--
  Typo 타이포그래피 컴포넌트
  기본적으로 <p> 태그에 body-md(16px) + default(text-foreground) 스타일로 렌더링됩니다.

  사용 예시:
  1) 크기 / 색상 프리셋:
     <Typo tag="h1" size="heading-xl">페이지 제목</Typo>
     <Typo size="body-sm" color="muted">보조 설명 문구입니다.</Typo>
     <Typo size="body-md" weight="semibold" color="destructive">필수 입력 항목입니다.</Typo>

  2) 글자 앞 기호 / 이미지 / 아이콘 컴포넌트:
     <Typo size="body-sm" icon="bullet">목록 항목 텍스트</Typo>
     <Typo size="body-xs" color="muted" icon="notice" icon-align="start">여러 줄 유의사항 문구</Typo>
     <Typo size="body-sm" icon="check" icon-color="success">수령이 완료되었습니다.</Typo>
     <Typo size="body-md" icon="/images/badge.svg">이미지 아이콘과 함께</Typo>
     <Typo size="heading-sm" :icon="AlertCircle" icon-color="warning">주의 안내</Typo>

  3) 커스텀 아이콘 슬롯:
     <Typo size="body-sm">
       <template #icon>
         <span class="size-2 rounded-full bg-emerald-500" />
       </template>
       커스텀 인디케이터 텍스트
     </Typo>
-->
<script setup lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { Component, CSSProperties, HTMLAttributes } from 'vue'
import type {
  TypoColor,
  TypoGap,
  TypoIcon,
  TypoSize,
  TypoSymbol,
  TypoTag,
  TypoTruncate,
  TypoTruncatePreset,
  TypoVariants,
} from '.'
import { cn } from 'cn'
import { Primitive } from 'reka-ui'
import { computed, useSlots } from 'vue'
import {
  isImageIconSrc,
  TYPO_ICON_GAP_MAP,
  TYPO_ICON_SIZE_MAP,
  TYPO_SYMBOL_MAP,
  typoColorMap,
  typoGapMap,
  typoTruncateMap,
  typoVariants,
} from '.'

const INLINE_HTML_TAGS = new Set([
  'span',
  'a',
  'strong',
  'em',
  'i',
  'small',
  'mark',
  'code',
  'abbr',
  'q',
  'cite',
  'time',
  'sub',
  'sup',
  'label',
])

interface TypoProps extends PrimitiveProps {
  /** 렌더링할 HTML 태그 (기본값: 'p' / h1~h6, span, div, label 등 지정 가능) */
  tag?: TypoTag
  /** 폰트 크기·스타일 프리셋 ('heading-2xl' ~ 'heading-xs' | 'body-lg' ~ 'body-xs') */
  size?: TypoSize
  /** 텍스트 색상 프리셋 (default | muted | primary | secondary | destructive | success | warning | info | white | inherit) */
  color?: TypoColor
  /** 굵기 덮어쓰기 (regular | medium | semibold | bold) */
  weight?: TypoVariants['weight']
  /** 텍스트 정렬 (left | center | right) */
  align?: TypoVariants['align']
  /** true이면 인라인 요소로 렌더링 (아이콘 있을 때 inline-flex, 없을 때 inline) */
  inline?: boolean
  /**
   * 말줄임 처리 (미지정 시 말줄임 없음)
   * - <Typo truncate> 또는 :truncate="1" : 한 줄 말줄임
   * - :truncate="2" / :truncate="3" 등 숫자 입력 : 해당 줄 수로 여러 줄 말줄임
   */
  truncate?: TypoTruncate
  /**
   * 글자 앞(또는 뒤)에 표시할 기호·이미지·아이콘 컴포넌트
   * - 프리셋 기호: 'bullet' | 'dot' | 'dash' | 'check' | 'notice' | 'star' | 'arrow'
   * - 이미지 경로/URL: '/icons/a.svg', 'https://...', 'data:image/...'
   * - Vue 컴포넌트: @lucide/vue 아이콘 등
   * - 기타 문자열: '★', '🔥' 등 기호 직접 입력
   */
  icon?: TypoIcon
  /** 아이콘 위치 (기본값: 'start' / 'end'로 글자 뒤 배치 가능) */
  iconPosition?: 'start' | 'end'
  /** 아이콘 세로 정렬 (기본값: 'center' / 여러 줄 목록·유의사항은 'start' 권장) */
  iconAlign?: 'center' | 'start'
  /** 아이콘 개별 색상 프리셋 (미지정 시 텍스트 색상 상속) */
  iconColor?: TypoColor
  /** 아이콘-텍스트 간격 (미지정 시 size 프리셋에 맞춰 자동 설정) */
  gap?: TypoGap
  /** 이미지 아이콘의 대체 텍스트 (미지정 시 장식용으로 aria-hidden 처리) */
  iconAlt?: string
  /** 아이콘 요소에 추가할 Tailwind 클래스 */
  iconClass?: HTMLAttributes['class']
  /** 추가 Tailwind 클래스 */
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<TypoProps>(), {
  as: 'p',
  size: 'body-md',
  color: 'default',
  inline: false,
  truncate: undefined,
  iconPosition: 'start',
  iconAlign: 'center',
  iconAlt: '',
})

const slots = useSlots()

const resolvedTag = computed(() => props.tag ?? props.as)
const isInlineDisplay = computed(() =>
  props.inline || (typeof resolvedTag.value === 'string' && INLINE_HTML_TAGS.has(resolvedTag.value)),
)

const hasIconSlot = computed(() => Boolean(slots.icon))
const hasIcon = computed(() => hasIconSlot.value || Boolean(props.icon))

const iconKind = computed<'slot' | 'image' | 'symbol' | 'component' | null>(() => {
  if (hasIconSlot.value) return 'slot'
  if (!props.icon) return null
  if (typeof props.icon === 'string') {
    return isImageIconSrc(props.icon) ? 'image' : 'symbol'
  }
  return 'component'
})

const resolvedSymbol = computed(() => {
  if (typeof props.icon !== 'string') return ''
  return props.icon in TYPO_SYMBOL_MAP
    ? TYPO_SYMBOL_MAP[props.icon as TypoSymbol]
    : props.icon
})

const iconComponent = computed<Component | null>(() =>
  iconKind.value === 'component' ? (props.icon as Component) : null,
)

const resolvedGapClass = computed(() => {
  if (!hasIcon.value) return undefined
  const gapKey = props.gap ?? TYPO_ICON_GAP_MAP[props.size]
  return typoGapMap[gapKey]
})

const iconLayoutClass = computed(() => {
  if (!hasIcon.value) {
    return props.inline ? 'inline' : undefined
  }
  return cn(
    isInlineDisplay.value ? 'inline-flex' : 'flex',
    props.iconAlign === 'start' ? 'items-start' : 'items-center',
    props.align === 'center' && 'justify-center',
    props.align === 'right' && 'justify-end',
    resolvedGapClass.value,
  )
})

const resolvedTruncateLines = computed<number | null>(() => {
  const value = props.truncate
  if (value === undefined || value === false) return null
  if (value === true) return 1
  const parsed = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(parsed) || parsed < 1) return null
  return Math.floor(parsed)
})

const truncateClass = computed(() => {
  const lines = resolvedTruncateLines.value
  if (!lines) return undefined
  if (lines in typoTruncateMap) {
    return typoTruncateMap[lines as TypoTruncatePreset]
  }
  return 'overflow-hidden'
})

const customTruncateStyle = computed<CSSProperties | undefined>(() => {
  const lines = resolvedTruncateLines.value
  if (!lines || lines in typoTruncateMap) return undefined
  return {
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: String(lines),
  }
})

const resolvedIconColorClass = computed(() =>
  props.iconColor ? typoColorMap[props.iconColor] : undefined,
)

const iconMediaClass = computed(() =>
  cn(
    'shrink-0 object-contain',
    TYPO_ICON_SIZE_MAP[props.size],
    props.iconAlign === 'start' && 'mt-[0.15em]',
    props.iconPosition === 'end' && 'order-1',
    resolvedIconColorClass.value,
    props.iconClass,
  ),
)

const iconSymbolClass = computed(() =>
  cn(
    'inline-flex shrink-0 select-none items-center justify-center',
    props.iconPosition === 'end' && 'order-1',
    resolvedIconColorClass.value,
    props.iconClass,
  ),
)
</script>

<template>
  <Primitive
    data-slot="typo"
    :data-size="props.size"
    :data-color="props.color"
    :as="resolvedTag"
    :as-child="props.asChild"
    :style="!hasIcon ? customTruncateStyle : undefined"
    :class="cn(
      typoVariants({
        size: props.size,
        color: props.color,
        weight: props.weight,
        align: props.align,
      }),
      iconLayoutClass,
      !hasIcon && truncateClass,
      props.class,
    )"
  >
    <template v-if="hasIcon">
      <span
        v-if="iconKind === 'slot'"
        data-slot="typo-icon"
        aria-hidden="true"
        :class="iconSymbolClass"
      >
        <slot name="icon" />
      </span>

      <img
        v-else-if="iconKind === 'image'"
        data-slot="typo-icon"
        :src="props.icon as string"
        :alt="props.iconAlt"
        :aria-hidden="!props.iconAlt || undefined"
        :class="iconMediaClass"
      >

      <component
        :is="iconComponent"
        v-else-if="iconKind === 'component' && iconComponent"
        data-slot="typo-icon"
        aria-hidden="true"
        :class="iconMediaClass"
      />

      <span
        v-else-if="iconKind === 'symbol'"
        data-slot="typo-icon"
        aria-hidden="true"
        :class="iconSymbolClass"
      >
        {{ resolvedSymbol }}
      </span>

      <span
        :style="customTruncateStyle"
        :class="cn('min-w-0', truncateClass)"
      >
        <slot />
      </span>
    </template>

    <slot v-else />
  </Primitive>
</template>

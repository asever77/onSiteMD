import type { Meta, StoryObj } from '@storybook-vue/nuxt'
import type { TypoColor, TypoSize, TypoSymbol } from '.'
import { AlertCircle, CheckCircle2, Info, Sparkles } from '@lucide/vue'
import { Typo, TYPO_SYMBOL_MAP, typoColorMap, typoSizeMap } from '.'

const SIZE_OPTIONS = Object.keys(typoSizeMap) as TypoSize[]
const COLOR_OPTIONS = Object.keys(typoColorMap) as TypoColor[]
const SYMBOL_OPTIONS = Object.keys(TYPO_SYMBOL_MAP) as TypoSymbol[]

const SAMPLE_SVG_DATA_URI = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%232563eb"><circle cx="12" cy="12" r="10"/><path d="M11 7h2v6h-2zm0 8h2v2h-2z" fill="white"/></svg>',
)}`

const meta: Meta<typeof Typo> = {
  title: 'Common/Typo',
  component: Typo,
  tags: ['autodocs'],
  argTypes: {
    tag: {
      control: 'select',
      options: ['p', 'span', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'label', 'strong', 'small'],
    },
    size: {
      control: 'select',
      options: SIZE_OPTIONS,
    },
    color: {
      control: 'select',
      options: COLOR_OPTIONS,
    },
    weight: {
      control: 'select',
      options: [undefined, 'regular', 'medium', 'semibold', 'bold'],
    },
    align: {
      control: 'select',
      options: [undefined, 'left', 'center', 'right'],
    },
    icon: {
      control: 'text',
      description: '프리셋 기호(bullet, dot, dash, check, notice, star, arrow), 임의 기호, 이미지 URL, 또는 Vue 컴포넌트',
    },
    iconColor: {
      control: 'select',
      options: [undefined, ...COLOR_OPTIONS],
    },
    iconPosition: {
      control: 'select',
      options: ['start', 'end'],
    },
    iconAlign: {
      control: 'select',
      options: ['center', 'start'],
    },
    gap: {
      control: 'select',
      options: [undefined, '0', '0.5', '1', '1.5', '2', '2.5', '3', '4'],
    },
    inline: {
      control: 'boolean',
    },
    truncate: {
      control: 'select',
      options: [false, true, 1, 2, 3, 4, 5, 6],
      description: '미지정 시 말줄임 없음 / true 또는 1이면 한 줄 말줄임 / 2 이상이면 해당 줄 수로 말줄임',
    },
  },
  args: {
    tag: 'p',
    size: 'body-md',
    color: 'default',
    iconPosition: 'start',
    iconAlign: 'center',
    inline: false,
    truncate: false,
  },
  render: (args) => ({
    components: { Typo },
    setup() {
      return { args }
    },
    template: `
      <Typo v-bind="args">
        현장 픽업 주문을 간편하게 확인하세요.
      </Typo>
    `,
  }),
}

export default meta
type Story = StoryObj<typeof Typo>

export const Default: Story = {}

/** heading-* / body-* 전체 크기 스케일 미리보기 */
export const SizeScale: Story = {
  render: () => ({
    components: { Typo },
    setup() {
      return { sizes: SIZE_OPTIONS }
    },
    template: `
      <div class="space-y-4">
        <div
          v-for="size in sizes"
          :key="size"
          class="flex items-baseline gap-4 border-b border-border pb-3"
        >
          <span class="w-28 shrink-0 font-mono text-xs text-muted-foreground">{{ size }}</span>
          <Typo :size="size">현장 MD 픽업 타이포그래피 샘플 Aa 123</Typo>
        </div>
      </div>
    `,
  }),
}

/** 정해진 시맨틱 색상(color) 프리셋 전체 미리보기 */
export const ColorPresets: Story = {
  render: () => ({
    components: { Typo },
    setup() {
      return { colors: COLOR_OPTIONS }
    },
    template: `
      <div class="grid grid-cols-2 gap-3">
        <div
          v-for="color in colors"
          :key="color"
          :class="[
            'rounded-lg border border-border px-4 py-3',
            color === 'white' ? 'bg-zinc-900' : 'bg-card',
          ]"
        >
          <div
            :class="[
              'mb-1 font-mono text-xs',
              color === 'white' ? 'text-zinc-400' : 'text-muted-foreground',
            ]"
          >
            color="{{ color }}"
          </div>
          <Typo size="body-md" weight="medium" :color="color">
            색상 프리셋 텍스트 예시
          </Typo>
        </div>
      </div>
    `,
  }),
}

/** 기호 프리셋 / 이미지 URL / @lucide/vue 컴포넌트 / 커스텀 슬롯 예시 */
export const WithIcons: Story = {
  render: () => ({
    components: { Typo },
    setup() {
      return {
        symbols: SYMBOL_OPTIONS,
        symbolMap: TYPO_SYMBOL_MAP,
        AlertCircle,
        CheckCircle2,
        Info,
        Sparkles,
        sampleImg: SAMPLE_SVG_DATA_URI,
      }
    },
    template: `
      <div class="space-y-6">
        <div class="space-y-2">
          <Typo tag="h3" size="heading-xs" color="muted">1) 기호 프리셋 (icon="bullet" | "notice" | ...)</Typo>
          <div class="space-y-1.5 rounded-lg border border-border p-4">
            <Typo
              v-for="sym in symbols"
              :key="sym"
              size="body-sm"
              :icon="sym"
            >
              icon="{{ sym }}" ({{ symbolMap[sym] }}) 프리셋 기호 예시
            </Typo>
          </div>
        </div>

        <div class="space-y-2">
          <Typo tag="h3" size="heading-xs" color="muted">2) @lucide/vue 아이콘 컴포넌트 + iconColor</Typo>
          <div class="space-y-2 rounded-lg border border-border p-4">
            <Typo size="heading-sm" :icon="Sparkles" icon-color="primary">
              신규 오픈 안내
            </Typo>
            <Typo size="body-md" :icon="CheckCircle2" icon-color="success">
              픽업 수령이 정상적으로 완료되었습니다.
            </Typo>
            <Typo size="body-sm" color="warning" :icon="AlertCircle">
              재고가 3개 미만으로 남았습니다.
            </Typo>
            <Typo size="body-sm" color="info" :icon="Info" icon-position="end">
              자세히 보기 (icon-position="end")
            </Typo>
          </div>
        </div>

        <div class="space-y-2">
          <Typo tag="h3" size="heading-xs" color="muted">3) 이미지 경로/URL &amp; 커스텀 #icon 슬롯</Typo>
          <div class="space-y-2 rounded-lg border border-border p-4">
            <Typo size="body-md" :icon="sampleImg">
              이미지 경로/URL을 icon prop으로 직접 전달
            </Typo>
            <Typo size="body-sm" icon="notice" icon-align="start" color="muted" class="max-w-sm">
              여러 줄로 길어지는 유의사항 문구에서는 icon-align="start"를 사용하면 첫 줄에 깔끔하게 정렬됩니다.
            </Typo>
            <Typo size="body-sm" weight="medium">
              <template #icon>
                <span class="inline-block size-2 rounded-full bg-emerald-500" />
              </template>
              #icon 슬롯으로 상태 도트 등 커스텀 요소 삽입
            </Typo>
          </div>
        </div>
      </div>
    `,
  }),
}

/** 말줄임(truncate / :truncate="N") + 아이콘 조합 */
export const Truncate: Story = {
  render: () => ({
    components: { Typo },
    template: `
      <div class="max-w-xs space-y-4 rounded-lg border border-border p-4">
        <div class="space-y-1">
          <div class="font-mono text-xs text-muted-foreground">truncate 없음 (기본)</div>
          <Typo size="body-sm">
            truncate prop을 주지 않으면 길어지는 문장도 줄바꿈되어 전체 내용이 그대로 표시됩니다.
          </Typo>
        </div>

        <div class="space-y-1">
          <div class="font-mono text-xs text-muted-foreground">truncate 또는 :truncate="1"</div>
          <Typo size="body-sm" icon="bullet" :truncate="1">
            한 줄 말줄임이 아이콘이 함께 있을 때도 flex 레이아웃을 깨지 않고 정상 동작합니다.
          </Typo>
        </div>

        <div class="space-y-1">
          <div class="font-mono text-xs text-muted-foreground">:truncate="2"</div>
          <Typo size="body-sm" color="muted" icon="notice" icon-align="start" :truncate="2">
            두 줄 말줄임(:truncate="2") 예시입니다. 텍스트가 두 줄을 초과할 경우 말줄임표로 깔끔하게 처리되어 레이아웃 높이를 일정하게 유지합니다.
          </Typo>
        </div>

        <div class="space-y-1">
          <div class="font-mono text-xs text-muted-foreground">:truncate="3"</div>
          <Typo size="body-sm" color="muted" :truncate="3">
            세 줄 말줄임(:truncate="3") 예시입니다. 상품 상세 설명이나 행사 공지사항처럼 일정 줄 수까지만 보여주고 나머지 텍스트를 생략할 때 유용하게 사용할 수 있습니다.
          </Typo>
        </div>
      </div>
    `,
  }),
}


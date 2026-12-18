import type { Meta, StoryObj } from '@storybook-vue/nuxt'
import type { FlexAlign } from '.'
import { Flex } from '.'

const ALIGN_OPTIONS: FlexAlign[] = [
  'ss', 'sc', 'se',
  'cs', 'cc', 'ce',
  'es', 'ec', 'ee',
  'bws', 'bwc', 'bwe',
  'ars', 'arc', 'are',
  'evs', 'evc', 'eve',
]

const GAP_OPTIONS = ['0', '0.5', '1', '1.5', '2', '2.5', '3', '4', '5', '6', '8', '10', '12', '16'] as const

const meta: Meta<typeof Flex> = {
  title: 'Common/Layout/Flex',
  component: Flex,
  tags: ['autodocs'],
  argTypes: {
    tag: {
      control: 'select',
      options: ['div', 'section', 'article', 'main', 'header', 'footer', 'nav', 'ul', 'span'],
    },
    dir: {
      control: 'select',
      options: ['row', 'col', 'row-reverse', 'col-reverse'],
    },
    align: {
      control: 'select',
      options: ALIGN_OPTIONS,
    },
    wrap: {
      control: 'select',
      options: [false, true, 'nowrap', 'wrap', 'wrap-reverse'],
    },
    gap: {
      control: 'select',
      options: GAP_OPTIONS,
    },
    gapX: {
      control: 'select',
      options: GAP_OPTIONS,
    },
    gapY: {
      control: 'select',
      options: GAP_OPTIONS,
    },
    inline: {
      control: 'boolean',
    },
  },
  args: {
    tag: 'div',
    dir: 'row',
    align: 'cc',
    gap: '3',
    inline: false,
  },
  render: (args) => ({
    components: { Flex },
    setup() {
      return { args }
    },
    template: `
      <div class="h-40 w-full rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-3">
        <Flex v-bind="args" class="h-full">
          <div class="rounded bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white">Item 1</div>
          <div class="rounded bg-blue-500 px-3 py-3 text-xs font-semibold text-white">Item 2</div>
          <div class="rounded bg-blue-400 px-3 py-1 text-xs font-semibold text-white">Item 3</div>
        </Flex>
      </div>
    `,
  }),
}

export default meta
type Story = StoryObj<typeof Flex>

export const Default: Story = {}

/** 가로(dir="row") 기준 18가지 align 단축값 전체 레퍼런스 */
export const RowAlignGallery: Story = {
  render: () => ({
    components: { Flex },
    setup() {
      return { alignList: ALIGN_OPTIONS }
    },
    template: `
      <div class="grid grid-cols-3 gap-4">
        <div
          v-for="align in alignList"
          :key="align"
          class="space-y-1.5"
        >
          <div class="font-mono text-xs font-bold text-zinc-700">align="{{ align }}"</div>
          <div class="h-24 rounded-md border border-dashed border-zinc-300 bg-zinc-50 p-2">
            <Flex :align="align" gap="1.5" class="h-full">
              <div class="rounded bg-blue-600 px-2 py-1 text-[1rem] font-semibold text-white">A</div>
              <div class="rounded bg-blue-500 px-2 py-2 text-[1rem] font-semibold text-white">B</div>
              <div class="rounded bg-blue-400 px-2 py-1 text-[1rem] font-semibold text-white">C</div>
            </Flex>
          </div>
        </div>
      </div>
    `,
  }),
}

/** 세로(dir="col") 기준 주요 align 단축값 (bw/ar/ev 시 h-full 자동 적용) */
export const ColAlignGallery: Story = {
  render: () => ({
    components: { Flex },
    setup() {
      const colAligns: FlexAlign[] = ['ss', 'cc', 'ee', 'bws', 'bwc', 'bwe', 'arc', 'evc']
      return { colAligns }
    },
    template: `
      <div class="grid grid-cols-4 gap-4">
        <div
          v-for="align in colAligns"
          :key="align"
          class="space-y-1.5"
        >
          <div class="font-mono text-xs font-bold text-zinc-700">dir="col" align="{{ align }}"</div>
          <div class="h-36 rounded-md border border-dashed border-zinc-300 bg-zinc-50 p-2">
            <Flex
              dir="col"
              :align="align"
              gap="1.5"
              :class="align.length === 2 ? 'h-full w-full' : 'w-full'"
            >
              <div class="rounded bg-emerald-600 px-2 py-1 text-[1rem] font-semibold text-white">1</div>
              <div class="rounded bg-emerald-500 px-3 py-1 text-[1rem] font-semibold text-white">2</div>
              <div class="rounded bg-emerald-400 px-2 py-1 text-[1rem] font-semibold text-white">3</div>
            </Flex>
          </div>
        </div>
      </div>
    `,
  }),
}

/** boolean wrap 단축 문법과 gap-x / gap-y 조합 예시 */
export const WrapWithGapXY: Story = {
  render: () => ({
    components: { Flex },
    template: `
      <div class="max-w-md rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-3">
        <Flex tag="ul" wrap gap-x="4" gap-y="2">
          <li
            v-for="n in 10"
            :key="n"
            class="rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium text-white"
          >
            Tag #{{ n }}
          </li>
        </Flex>
      </div>
    `,
  }),
}

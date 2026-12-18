import type { Meta, StoryObj } from '@storybook-vue/nuxt'
import { Grid } from '.'

const GAP_OPTIONS = ['0', '0.5', '1', '1.5', '2', '2.5', '3', '4', '5', '6', '8', '10', '12', '16'] as const

const meta: Meta<typeof Grid> = {
  title: 'Common/Layout/Grid',
  component: Grid,
  tags: ['autodocs'],
  argTypes: {
    tag: {
      control: 'select',
      options: ['div', 'section', 'article', 'main', 'ul', 'ol'],
    },
    cols: {
      control: 'text',
      description: '프리셋("1"~"12", "none") 또는 커스텀 템플릿("1fr auto 10rem", "1fr_auto_10rem")',
    },
    rows: {
      control: 'text',
      description: '프리셋("1"~"6", "none") 또는 커스텀 템플릿("auto 1fr auto")',
    },
    flow: {
      control: 'select',
      options: ['row', 'col', 'dense', 'row-dense', 'col-dense'],
    },
    items: {
      control: 'select',
      options: ['start', 'center', 'end', 'stretch', 'baseline'],
    },
    justify: {
      control: 'select',
      options: ['start', 'center', 'end', 'stretch'],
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
    cols: '3',
    gap: '3',
    inline: false,
  },
  render: (args) => ({
    components: { Grid },
    setup() {
      return { args }
    },
    template: `
      <div class="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-3">
        <Grid v-bind="args">
          <div
            v-for="n in 6"
            :key="n"
            class="rounded bg-indigo-600 px-3 py-2 text-center text-xs font-semibold text-white"
          >
            Cell {{ n }}
          </div>
        </Grid>
      </div>
    `,
  }),
}

export default meta
type Story = StoryObj<typeof Grid>

export const Default: Story = {}

/** 프리셋 cols + 커스텀 템플릿(공백 / 언더바 / 대괄호) 비교 */
export const CustomTemplates: Story = {
  render: () => ({
    components: { Grid },
    template: `
      <div class="space-y-5">
        <div class="space-y-1.5">
          <div class="font-mono text-xs font-bold text-zinc-700">cols="1fr auto 10rem"</div>
          <Grid cols="1fr auto 10rem" gap="3" class="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-3">
            <div class="rounded bg-blue-600 p-2 text-xs font-semibold text-white">1fr (가변)</div>
            <div class="rounded bg-amber-500 px-4 py-2 text-xs font-semibold text-white">auto (내용 너비)</div>
            <div class="rounded bg-emerald-600 p-2 text-xs font-semibold text-white">10rem</div>
          </Grid>
        </div>

        <div class="space-y-1.5">
          <div class="font-mono text-xs font-bold text-zinc-700">cols="1fr_auto_10rem" (Tailwind 언더바 표기)</div>
          <Grid cols="1fr_auto_10rem" gap="3" class="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-3">
            <div class="rounded bg-blue-600 p-2 text-xs font-semibold text-white">1fr</div>
            <div class="rounded bg-amber-500 px-4 py-2 text-xs font-semibold text-white">auto</div>
            <div class="rounded bg-emerald-600 p-2 text-xs font-semibold text-white">10rem</div>
          </Grid>
        </div>

        <div class="space-y-1.5">
          <div class="font-mono text-xs font-bold text-zinc-700">tag="section" cols="1fr" rows="auto 1fr auto" (헤더-본문-푸터)</div>
          <Grid tag="section" cols="1" rows="auto 1fr auto" gap="2" class="h-44 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-3">
            <div class="rounded bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-white">Header (auto)</div>
            <div class="rounded bg-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-800">Body (1fr)</div>
            <div class="rounded bg-zinc-700 px-3 py-1.5 text-xs font-semibold text-white">Footer (auto)</div>
          </Grid>
        </div>
      </div>
    `,
  }),
}

/** items(세로 정렬) + justify(셀 내부 가로 정렬) 조합 */
export const ItemsAndJustify: Story = {
  render: () => ({
    components: { Grid },
    template: `
      <Grid cols="3" items="center" justify="center" gap-x="4" gap-y="2" class="h-36 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-3">
        <div class="rounded bg-violet-600 px-3 py-1 text-xs font-semibold text-white">Short</div>
        <div class="rounded bg-violet-500 px-3 py-4 text-xs font-semibold text-white">Tall</div>
        <div class="rounded bg-violet-400 px-3 py-2 text-xs font-semibold text-white">Medium</div>
      </Grid>
    `,
  }),
}


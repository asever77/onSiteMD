<script setup lang="ts">
import type { StoryboardFlowData } from './types'

defineProps<{
  data: StoryboardFlowData
}>()

function splitLines(text: string): string[] {
  return text.split('\n')
}
</script>

<template>
  <aside
    class="flex w-[17.4rem] min-w-[17rem] shrink-0 flex-col border-r border-gray-200 bg-[#FFFDF0] px-[0.9rem] py-3"
  >
    <div class="mb-3 text-[1.1rem] font-bold text-blue-600">
      {{ data.title || 'User Flow' }}
    </div>

    <div class="flex w-full flex-col items-center gap-0">
      <template v-for="(node, idx) in data.nodes" :key="idx">
        <!-- Pill 노드 (시작/종료) -->
        <div
          v-if="node.type === 'pill'"
          class="rounded-full bg-gray-900 px-[1.8rem] py-[0.5rem] text-center text-[1rem] font-bold leading-[1.3] text-white"
        >
          <template v-for="(line, lIdx) in splitLines(node.label)" :key="lIdx">
            <br v-if="lIdx > 0">{{ line }}
          </template>
        </div>

        <!-- Step 노드 (일반 또는 현재 화면 강조) -->
        <div
          v-else-if="node.type === 'step'"
          :class="
            node.active
              ? 'flex w-full flex-col items-center rounded-[0.4rem] border-[1.5px] border-dashed border-red-500 bg-red-500/[0.09] p-1.5'
              : 'w-full'
          "
        >
          <div class="flex w-full items-center justify-center gap-1">
            <div
              :class="[
                'min-w-[11.2rem] max-w-[14.8rem] rounded-[0.2rem] bg-white px-2 py-1.5 text-center text-[1rem] leading-[1.3]',
                node.active
                  ? 'border-[1.5px] border-red-600 font-bold text-red-800'
                  : 'border border-gray-700 font-semibold text-gray-900',
              ]"
            >
              <template v-for="(line, lIdx) in splitLines(node.label)" :key="lIdx">
                <br v-if="lIdx > 0">{{ line }}
              </template>
            </div>

            <div v-if="node.branch" class="flex items-center gap-0.5">
              <span class="text-[0.9rem] font-bold text-red-600">→</span>
              <span
                class="rounded-[0.2rem] border border-gray-400 bg-white px-[0.5rem] py-0.5 text-[0.85rem] leading-[1.2] text-gray-700"
              >
                <template v-for="(line, lIdx) in splitLines(node.branch)" :key="lIdx">
                  <br v-if="lIdx > 0">{{ line }}
                </template>
              </span>
            </div>
          </div>
        </div>

        <!-- Decision 노드 (마름모 + 분기) -->
        <div
          v-else-if="node.type === 'decision'"
          :class="[
            'flex w-full flex-col items-center gap-1',
            node.active
              ? 'rounded-[0.4rem] border-[1.5px] border-dashed border-red-500 bg-red-500/[0.09] p-1.5'
              : '',
          ]"
        >
          <div
            class="sb-uf-diamond flex min-h-9 min-w-[9.2rem] items-center justify-center border border-gray-600 bg-gray-200 px-2.5 py-1 text-center text-[0.95rem] font-bold leading-[1.25] text-gray-800"
          >
            <span>
              <template v-for="(line, lIdx) in splitLines(node.label)" :key="lIdx">
                <br v-if="lIdx > 0">{{ line }}
              </template>
            </span>
          </div>

          <div
            v-if="node.noBadge || node.noText"
            class="flex items-center gap-1 text-[0.9rem]"
          >
            <span
              v-if="node.noBadge"
              class="rounded-full bg-red-600 px-1 py-px text-[0.85rem] font-bold text-white"
            >
              {{ node.noBadge }}
            </span>
            <span
              v-if="node.noText"
              class="rounded-[0.2rem] border border-gray-400 bg-white px-[0.5rem] py-0.5 text-[0.85rem] leading-[1.2] text-gray-700"
            >
              <template v-for="(line, lIdx) in splitLines(node.noText)" :key="lIdx">
                <br v-if="lIdx > 0">{{ line }}
              </template>
            </span>
          </div>
        </div>

        <!-- 다음 노드로 연결되는 세로 화살표 -->
        <div
          v-if="idx < data.nodes.length - 1"
          class="relative my-px flex flex-col items-center"
        >
          <span
            v-if="node.nextLabel"
            class="mb-px text-[0.85rem] font-bold text-green-700"
          >
            {{ node.nextLabel }}
          </span>
          <div class="h-[1.1rem] w-px bg-gray-600" />
          <div
            class="h-0 w-0 border-x-[0.35rem] border-t-[0.5rem] border-x-transparent border-t-gray-600"
          />
        </div>
      </template>
    </div>
  </aside>
</template>

<style scoped>
.sb-uf-diamond {
  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
}
</style>


<script setup lang="ts">
import { Flex } from '~/components/common/Layout'
import type { StoryboardFlowData } from './types'

defineProps<{
  data: StoryboardFlowData
}>()

function splitLines(text: string): string[] {
  return text.split('\n')
}
</script>

<template>
  <Flex
    tag="aside"
    dir="col"
    class="min-h-0 w-[17.4rem] min-w-[17rem] shrink-0 overflow-y-auto border-r border-gray-200 bg-[#FFFDF0] px-[0.9rem] py-3"
  >
    <div class="mb-3 text-[1.1rem] font-bold text-blue-600">
      {{ data.title || 'User Flow' }}
    </div>

    <Flex dir="col" align="sc" gap="0" class="w-full">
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
        <Flex
          v-else-if="node.type === 'step'"
          dir="col"
          align="sc"
          :class="[
            'w-full',
            node.active && 'rounded-[0.4rem] border-[1.5px] border-dashed border-red-500 bg-red-500/[0.09] p-1.5',
          ]"
        >
          <Flex dir="col" align="cc" gap="1" class="w-full">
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

            <Flex v-if="node.branch" dir="col" align="sc" gap="0.5">
              <span class="text-[0.9rem] font-bold text-red-600">↓</span>
              <span
                class="rounded-[0.2rem] border border-gray-400 bg-white px-[0.5rem] py-0.5 text-[0.85rem] leading-[1.2] text-gray-700"
              >
                <template v-for="(line, lIdx) in splitLines(node.branch)" :key="lIdx">
                  <br v-if="lIdx > 0">{{ line }}
                </template>
              </span>
            </Flex>
          </Flex>
        </Flex>

        <!-- Decision 노드 (마름모 + 분기) -->
        <Flex
          v-else-if="node.type === 'decision'"
          dir="col"
          align="sc"
          gap="1"
          :class="[
            'w-full',
            node.active && 'rounded-[0.4rem] border-[1.5px] border-dashed border-red-500 bg-red-500/[0.09] p-1.5',
          ]"
        >
          <Flex
            align="cc"
            class="relative min-h-[5.4rem] px-[2.2rem] py-[2.1rem] text-center text-[0.9rem] font-bold leading-[1.2] text-gray-800"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              class="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              <polygon
                points="50,1 99,50 50,99 1,50"
                class="fill-gray-200 stroke-gray-600"
                stroke-width="1"
                stroke-linejoin="round"
                vector-effect="non-scaling-stroke"
              />
            </svg>
            <span class="relative z-10 break-keep">
              <template v-for="(line, lIdx) in splitLines(node.label)" :key="lIdx">
                <br v-if="lIdx > 0">{{ line }}
              </template>
            </span>
          </Flex>

          <Flex
            v-if="node.noBadge || node.noText"
            align="sc"
            gap="1"
            class="text-[0.9rem]"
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
          </Flex>
        </Flex>

        <!-- 다음 노드로 연결되는 세로 화살표 -->
        <Flex
          v-if="idx < data.nodes.length - 1"
          dir="col"
          align="sc"
          class="relative my-px"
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
        </Flex>
      </template>
    </Flex>
  </Flex>
</template>


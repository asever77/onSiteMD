<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { Flex } from '~/components/common/Layout'
import { useStoryboardContext } from './context'
import StoryboardRichText from './StoryboardRichText.vue'
import {
  formatStoryboardPage,
  isMetaSpecItem,
  type StoryboardDescriptionData,
  type StoryboardSpecItem,
} from './types'

const props = defineProps<{
  data: StoryboardDescriptionData
}>()

const ctx = useStoryboardContext()

const rowRefs = ref<Record<string, HTMLTableRowElement | null>>({})

const formattedPage = computed(() => formatStoryboardPage(props.data.page))

function setRowRef(key: string, el: unknown) {
  rowRefs.value[key] = el instanceof HTMLTableRowElement ? el : null
}

function isRowActive(item: StoryboardSpecItem): boolean {
  return ctx?.isSpecRowActive(item) ?? false
}

function handleRowClick(item: StoryboardSpecItem) {
  if (isMetaSpecItem(item)) return
  ctx?.toggleDescription(item.no)
}

watch(
  () => ctx?.activeDescription.value,
  async (active) => {
    if (!active) return
    await nextTick()
    const matched = props.data.specs.find(item => isRowActive(item))
    if (!matched) return
    const key = String(matched.no).trim()
    rowRefs.value[key]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    })
  },
)
</script>

<template>
  <Flex
    tag="aside"
    dir="col"
    class="min-h-0 w-[45.2rem] min-w-[43rem] shrink-0 border-l-[1.5px] border-gray-300 bg-white"
  >
    <!-- 우측 상단 Update Code / 페이지 번호 -->
    <table class="w-full border-collapse text-[1.1rem]">
      <tbody>
        <tr>
          <th
            class="w-[9.8rem] border-b border-gray-300 bg-blue-600 px-2 py-[0.5rem] text-center font-bold text-white"
          >
            {{ data.updateCodeLabel || 'Update Code' }}
          </th>
          <td
            class="border-b border-gray-300 px-2 py-[0.5rem] text-center font-mono font-bold text-gray-800"
          >
            {{ data.updateCode }}
          </td>
          <td
            class="w-[5.4rem] border-b border-l border-gray-200 px-2 py-[0.5rem] text-right font-extrabold text-gray-900"
          >
            {{ formattedPage }}
          </td>
        </tr>
      </tbody>
    </table>

    <!-- 번호별 명세표 -->
    <div class="flex-1 overflow-y-auto">
      <table class="w-full border-collapse text-[1.05rem] leading-[1.44]">
        <thead>
          <tr>
            <th
              class="w-[4rem] border-r border-white/20 bg-blue-700 px-1.5 py-[0.5rem] text-center font-bold text-white"
            >
              No.
            </th>
            <th
              class="w-[9.4rem] border-r border-white/20 bg-blue-700 px-1.5 py-[0.5rem] text-center font-bold text-white"
            >
              요소
            </th>
            <th
              class="bg-blue-700 px-1.5 py-[0.5rem] text-center font-bold text-white"
            >
              설명
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(item, idx) in data.specs"
            :key="`${item.no}-${idx}`"
            :ref="el => setRowRef(String(item.no).trim(), el)"
            :data-spec-no="String(item.no)"
            :class="[
              'transition-colors duration-150',
              !isMetaSpecItem(item) && 'cursor-pointer hover:bg-blue-50/70',
              isRowActive(item) && 'bg-amber-50/90 ring-1 ring-inset ring-amber-400',
            ]"
            @click="handleRowClick(item)"
          >
            <!-- No. -->
            <td
              :class="[
                'whitespace-nowrap border-r border-b border-gray-200 px-[0.7rem] py-1.5 text-center align-top font-extrabold',
                isRowActive(item)
                  ? 'border-l-[3px] border-l-amber-500 text-amber-700'
                  : isMetaSpecItem(item)
                    ? 'text-gray-700'
                    : 'text-blue-700',
              ]"
            >
              <Flex
                v-if="!isMetaSpecItem(item)"
                tag="span"
                inline
                align="cc"
                :class="[
                  'min-w-[2rem] rounded-full px-1 py-0.5 text-[1rem] leading-none transition-all',
                  isRowActive(item)
                    ? 'bg-amber-500 text-white shadow-sm ring-2 ring-amber-300/80'
                    : 'text-blue-700',
                ]"
              >
                {{ item.no }}
              </Flex>
              <span v-else>{{ item.no }}</span>
            </td>

            <!-- 요소 -->
            <td
              class="break-keep border-r border-b border-gray-200 px-[0.7rem] py-1.5 align-top font-bold text-gray-800"
            >
              {{ item.element }}
            </td>

            <!-- 설명 -->
            <td
              class="break-keep border-b border-gray-200 px-[0.7rem] py-1.5 align-top text-gray-800"
            >
              <!-- 문자열 설명 -->
              <div v-if="typeof item.description === 'string'">
                <StoryboardRichText :text="item.description" variant="spec" />
              </div>

              <!-- 문자열 배열 설명 (불릿 목록) -->
              <ul
                v-else-if="Array.isArray(item.description)"
                class="ml-[1.3rem] list-disc space-y-0.5 p-0"
              >
                <li v-for="(bullet, bIdx) in item.description" :key="bIdx">
                  <StoryboardRichText :text="bullet" variant="spec" />
                </li>
              </ul>

              <!-- 본문 아래 추가 불릿 목록 -->
              <ul
                v-if="item.bullets?.length"
                class="mt-0.5 ml-[1.3rem] list-disc space-y-0.5 p-0"
              >
                <li v-for="(bullet, bIdx) in item.bullets" :key="bIdx">
                  <StoryboardRichText :text="bullet" variant="spec" />
                </li>
              </ul>

              <!-- 개별 항목 수정일 -->
              <div
                v-if="item.updatedAt"
                class="mt-1 text-right"
              >
                <span class="inline-block rounded bg-gray-100 px-1.5 py-px font-mono text-[0.85rem] text-gray-500">
                  수정 {{ item.updatedAt }}
                </span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 하단 Dev / API / 피드백 영역 -->
    <Flex
      v-if="data.feedback && (data.feedback.text || data.feedback.items?.length)"
      gap="2"
      class="mt-auto border-t-[1.5px] border-blue-200 bg-blue-50 px-2.5 py-2 text-[1rem] leading-[1.42]"
    >
      <div class="min-w-[5.4rem] shrink-0 whitespace-nowrap font-extrabold text-blue-700">
        {{ data.feedback.label || 'Dev / API' }}
      </div>
      <div class="min-w-0 flex-1 break-keep text-blue-900">
        <div v-if="data.feedback.text">
          <StoryboardRichText :text="data.feedback.text" variant="feedback" />
        </div>
        <div
          v-for="(fbItem, fbIdx) in data.feedback.items"
          :key="fbIdx"
          :class="fbIdx > 0 || data.feedback.text ? 'mt-0.5' : ''"
        >
          <strong v-if="fbItem.label" class="font-bold text-gray-900">
            {{ fbItem.label }}:
          </strong>
          {{ fbItem.label ? ' ' : '' }}
          <StoryboardRichText :text="fbItem.text" variant="feedback" />
          <span
            v-if="fbItem.updatedAt"
            class="ml-1.5 inline-block rounded bg-blue-100/80 px-1 py-px font-mono text-[0.85rem] text-blue-700"
          >
            수정 {{ fbItem.updatedAt }}
          </span>
        </div>
        <!-- 피드백 영역 전체 수정일 -->
        <div
          v-if="data.feedback.updatedAt"
          class="mt-1 text-right"
        >
          <span class="inline-block rounded bg-blue-100/80 px-1.5 py-px font-mono text-[0.85rem] text-blue-700">
            수정 {{ data.feedback.updatedAt }}
          </span>
        </div>
      </div>
    </Flex>
  </Flex>
</template>


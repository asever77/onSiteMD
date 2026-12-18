<script setup lang="ts">
import { Flex } from '~/components/common/Layout'
import type { StoryboardHeaderData } from './types'

defineProps<{
  data: StoryboardHeaderData
}>()
</script>

<template>
  <Flex
    tag="header"
    align="bwc"
    class="h-10 min-h-10 border-b-[1.5px] border-gray-300 bg-white px-4"
  >
    <Flex align="sc" gap="2" class="min-w-0 text-xs">
      <span class="shrink-0 text-[1.3rem] font-extrabold text-gray-900">
        {{ data.logo || 'Storyboard' }}
      </span>
      <span class="text-gray-400">|</span>
      <span class="truncate font-semibold text-gray-700">
        {{ data.docTitle }}
      </span>
      <span class="text-gray-400">·</span>
      <span class="shrink-0 font-bold text-blue-700">
        {{ data.pageTitle }}
      </span>
    </Flex>

    <Flex align="sc" gap="2" class="shrink-0">
      <slot name="right">
        <span
          v-if="data.badge"
          class="rounded-[0.2rem] border border-red-300 bg-red-50 px-2.5 py-0.5 text-[1rem] font-bold text-red-600"
        >
          {{ data.badge }}
        </span>
      </slot>
    </Flex>
  </Flex>
</template>


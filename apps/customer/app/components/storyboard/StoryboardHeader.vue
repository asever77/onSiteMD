<script setup lang="ts">
import type { StoryboardHeaderData } from './types'

defineProps<{
  data: StoryboardHeaderData
}>()
</script>

<template>
  <header
    class="flex h-10 min-h-10 items-center justify-between border-b-[1.5px] border-gray-300 bg-white px-4"
  >
    <div class="flex min-w-0 items-center gap-2 text-xs">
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
    </div>

    <div class="flex shrink-0 items-center gap-2">
      <slot name="right">
        <span
          v-if="data.badge"
          class="rounded-[0.2rem] border border-red-300 bg-red-50 px-2.5 py-0.5 text-[1rem] font-bold text-red-600"
        >
          {{ data.badge }}
        </span>
      </slot>
    </div>
  </header>
</template>


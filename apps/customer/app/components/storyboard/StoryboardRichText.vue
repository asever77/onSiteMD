<script setup lang="ts">
import { computed } from 'vue'
import { parseInlineTokens } from './types'

const props = defineProps<{
  text: string
  variant?: 'spec' | 'feedback'
}>()

const lines = computed(() => props.text.split('\n'))
</script>

<template>
  <template v-for="(line, lineIdx) in lines" :key="lineIdx">
    <br v-if="lineIdx > 0">
    <template v-for="(token, tokenIdx) in parseInlineTokens(line)" :key="tokenIdx">
      <strong
        v-if="token.type === 'bold'"
        class="font-bold text-gray-900"
      >{{ token.value }}</strong>
      <code
        v-else-if="token.type === 'code'"
        :class="
          variant === 'feedback'
            ? 'rounded-[0.2rem] border border-blue-200 bg-white px-[0.3rem] font-mono text-[0.95rem] text-blue-700'
            : 'rounded-[0.2rem] border border-gray-200 bg-gray-100 px-[0.3rem] font-mono text-[0.95rem] text-blue-900'
        "
      >{{ token.value }}</code>
      <template v-else>{{ token.value }}</template>
    </template>
  </template>
</template>


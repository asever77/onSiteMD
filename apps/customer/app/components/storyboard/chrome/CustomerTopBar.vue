<script setup lang="ts">
import { Flex } from '~/components/common/Layout'

withDefaults(
  defineProps<{
    title: string
    showBack?: boolean
    backLabel?: string
    showHome?: boolean
    showCart?: boolean
    showBell?: boolean
    showClose?: boolean
    badgeText?: string
  }>(),
  {
    showBack: true,
    backLabel: '←',
    showHome: true,
    showCart: false,
    showBell: false,
    showClose: false,
    badgeText: '',
  },
)
</script>

<template>
  <Flex align="bwc" class="border-b border-gray-200 pb-1.5 text-[0.9rem]">
    <Flex align="sc" gap="1.5" class="min-w-0">
      <span
        v-if="showBack"
        class="shrink-0 rounded border border-gray-300 bg-white px-1.5 py-0.5 text-[0.8rem] font-extrabold text-gray-700"
      >
        {{ backLabel }}
      </span>
      <span class="truncate text-[1.02rem] font-extrabold text-gray-900">{{ title }}</span>
    </Flex>

    <Flex align="sc" gap="1.5" class="shrink-0 text-[0.82rem] font-bold">
      <span
        v-if="badgeText"
        class="rounded bg-gray-900 px-1.5 py-0.5 text-[0.76rem] font-bold text-white"
      >
        {{ badgeText }}
      </span>
      <span
        v-if="showCart"
        class="rounded border border-gray-300 bg-white px-1.5 py-0.5 text-gray-800"
      >
        🛒<span class="ml-0.5 rounded-full bg-blue-600 px-1 text-[0.72rem] text-white">2</span>
      </span>
      <span
        v-if="showBell"
        class="rounded border border-gray-300 bg-white px-1.5 py-0.5 text-gray-800"
      >
        🔔<span class="ml-0.5 rounded-full bg-red-500 px-1 text-[0.72rem] text-white">2</span>
      </span>
      <span
        v-if="showHome"
        class="rounded border border-gray-300 bg-white px-1.5 py-0.5 text-gray-700"
        title="행사 홈(APP-02) 이동"
      >
        🏠 홈
      </span>
      <span
        v-if="showClose"
        class="rounded border border-gray-300 bg-white px-1.5 py-0.5 text-gray-700"
      >
        ✕
      </span>
    </Flex>
  </Flex>
</template>

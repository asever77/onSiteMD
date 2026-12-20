<!--
  ON-SITE MD 스토리보드 뷰어 페이지 (v1.0)
  - 프론트(사용자 apps/customer · 20p) / 어드민·스태프(apps/admin · 18p) 스토리보드를
    상단 스위처 또는 URL 쿼리(?doc=customer | ?doc=admin)로 즉시 전환합니다.
-->
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { StoryboardViewer, type StoryboardDocumentData } from '~/components/storyboard'
import adminDocRaw from '~/components/storyboard/data/admin-v1.json'
import customerDocRaw from '~/components/storyboard/data/customer-v1.json'

type StoryboardDocKey = 'customer' | 'admin'

const route = useRoute()
const router = useRouter()

const docs: Record<StoryboardDocKey, StoryboardDocumentData> = {
  customer: customerDocRaw as StoryboardDocumentData,
  admin: adminDocRaw as StoryboardDocumentData,
}

function resolveDocKey(value: unknown): StoryboardDocKey {
  return value === 'admin' ? 'admin' : 'customer'
}

const activeDocKey = ref<StoryboardDocKey>(resolveDocKey(route.query.doc))

watch(
  () => route.query.doc,
  (doc) => {
    activeDocKey.value = resolveDocKey(doc)
  },
)

function selectDoc(key: StoryboardDocKey) {
  if (activeDocKey.value === key) return
  activeDocKey.value = key
  router.replace({ query: { ...route.query, doc: key } })
}

const activeDocument = computed<StoryboardDocumentData>(() => docs[activeDocKey.value])
</script>

<template>
  <div class="-m-4 print:m-0">
    <!-- 프론트 / 어드민 스토리보드 문서 전환 바 (인쇄 시 자동 숨김) -->
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-950 px-4 py-2 text-zinc-100 print:hidden">
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-[1.1rem] font-extrabold tracking-tight text-zinc-400">
          스토리보드 v1.0 선택:
        </span>
        <button
          type="button"
          :class="[
            'cursor-pointer rounded-md border px-3 py-1 text-[1.15rem] font-bold transition',
            activeDocKey === 'customer'
              ? 'border-blue-500 bg-blue-600 text-white shadow-sm'
              : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white',
          ]"
          @click="selectDoc('customer')"
        >
          ① 프론트(사용자) 스토리보드 · {{ docs.customer.slides.length }}p
        </button>
        <button
          type="button"
          :class="[
            'cursor-pointer rounded-md border px-3 py-1 text-[1.15rem] font-bold transition',
            activeDocKey === 'admin'
              ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
              : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white',
          ]"
          @click="selectDoc('admin')"
        >
          ② 어드민·스태프 스토리보드 · {{ docs.admin.slides.length }}p
        </button>
      </div>

      <span class="text-[1rem] text-zinc-400">
        와이어프레임 번호 핀 클릭 ↔ 우측 설명표 양방향 하이라이트 지원
      </span>
    </div>

    <StoryboardViewer
      :key="activeDocKey"
      :document="activeDocument"
    />
  </div>
</template>

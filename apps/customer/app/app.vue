<script setup lang="ts">
import { computed } from 'vue'
import { mswDetail, mswMode } from '~/mocks/browser'

const isDev = import.meta.dev

const mswBadgeText = computed(() => {
  if (mswMode.value === 'service-worker') return 'MSW: ServiceWorker 활성'
  if (mswMode.value === 'fallback') return 'MSW: Fetch Fallback 활성'
  if (mswMode.value === 'starting') return 'MSW: 초기화 중...'
  return 'MSW: 대기'
})
</script>

<template>
  <div class="min-h-screen bg-background text-foreground print:min-h-0">
    <header class="sticky top-0 z-20 border-b bg-background/95 backdrop-blur print:hidden">
      <div class="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div class="flex items-center gap-2">
          <span class="text-base font-bold">onSiteMD QR 픽업 프로토타입</span>
          <span
            class="rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800"
            :title="mswDetail"
          >
            {{ mswBadgeText }}
          </span>
        </div>

        <nav class="flex flex-wrap items-center gap-1.5 text-xs">
          <NuxtLink
            to="/"
            class="rounded-md border px-3 py-1.5 font-medium transition hover:bg-muted"
            active-class="bg-primary text-primary-foreground border-primary hover:bg-primary/90"
          >
            통합 테스트 (3화면 동시)
          </NuxtLink>
          <NuxtLink
            to="/customer"
            class="rounded-md border px-3 py-1.5 font-medium transition hover:bg-muted"
            active-class="bg-primary text-primary-foreground border-primary hover:bg-primary/90"
          >
            ① 고객용
          </NuxtLink>
          <NuxtLink
            to="/staff"
            class="rounded-md border px-3 py-1.5 font-medium transition hover:bg-muted"
            active-class="bg-primary text-primary-foreground border-primary hover:bg-primary/90"
          >
            ② 스태프용
          </NuxtLink>
          <NuxtLink
            to="/admin"
            class="rounded-md border px-3 py-1.5 font-medium transition hover:bg-muted"
            active-class="bg-primary text-primary-foreground border-primary hover:bg-primary/90"
          >
            ③ 관리자용
          </NuxtLink>
          <NuxtLink
            to="/web/inventory"
            class="rounded-md border px-3 py-1.5 font-medium transition hover:bg-muted"
            active-class="bg-primary text-primary-foreground border-primary hover:bg-primary/90"
          >
            WEB-04 재고 관제
          </NuxtLink>
          <NuxtLink
            to="/web/cs-refund"
            class="rounded-md border px-3 py-1.5 font-medium transition hover:bg-muted"
            active-class="bg-primary text-primary-foreground border-primary hover:bg-primary/90"
          >
            WEB-05 현장 CS
          </NuxtLink>
          <NuxtLink
            to="/storyboard"
            class="rounded-md border px-3 py-1.5 font-medium transition hover:bg-muted"
            active-class="bg-primary text-primary-foreground border-primary hover:bg-primary/90"
          >
            스토리보드 (v1.0)
          </NuxtLink>
          <a
            v-if="isDev"
            href="/_storybook/"
            target="_blank"
            class="rounded-md border border-dashed px-3 py-1.5 font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            Storybook ↗
          </a>
        </nav>
      </div>
    </header>

    <main class="mx-auto p-4 print:p-0">
      <NuxtPage />
    </main>
  </div>
</template>

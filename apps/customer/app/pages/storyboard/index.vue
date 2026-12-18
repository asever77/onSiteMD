<!--
  스토리보드 뷰어 페이지
  - sample.json(common 공통 헤더 + slides 배열)을 StoryboardViewer 컴포넌트에 넘겨 렌더링합니다.
  - 상단 컨트롤 바(이전/다음 이동, 페이지 선택, 검색, 전체 펼치기 / 슬라이드 보기, JSON 편집, PDF/인쇄)와
    키보드 방향키(←/→) 이동은 StoryboardViewer 내부에서 처리합니다.
-->
<script setup lang="ts">
import { StoryboardViewer, type StoryboardDocumentData } from '~/components/storyboard'
import sampleDocRaw from '~/components/storyboard/sample.json'

const sampleDocument = sampleDocRaw as StoryboardDocumentData
</script>

<template>
  <!-- app.vue의 main 패딩(p-4)을 상쇄해 08-admin-storyboard.html처럼 좌우 꽉 차게 표시 -->
  <div class="-m-4 print:m-0">
    <StoryboardViewer :document="sampleDocument" />
  </div>
</template>

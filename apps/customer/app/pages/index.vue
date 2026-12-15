<template>
  <div class="space-y-4">
    <div class="rounded-lg border bg-muted/40 p-3 text-xs text-muted-foreground">
      <strong class="text-foreground">테스트 가이드:</strong>
      ① <strong>고객용</strong>에서 [주문 확정 &amp; 픽업 QR 자동생성] 클릭 →
      ② <strong>스태프용</strong>에서 [카메라 켜기]로 QR을 비추거나(또는 이미지/원클릭 버튼) 스캔 →
      ③ <strong>고객용 완료 메시지</strong> + <strong>스태프 처리 결과</strong> + <strong>관리자 집계/감사 로그</strong>가 MSW를 통해 동시에 갱신됩니다.
      (상단 메뉴를 <strong>새 탭</strong>으로 각각 열어도 브라우저 탭 간 실시간 동기화됩니다!)
    </div>

    <div class="grid grid-cols-1 gap-4 xl:grid-cols-3">
      <CustomerQrPanel />
      <StaffScannerPanel />
      <AdminMonitorPanel />
    </div>
  </div>
</template>


<script lang="ts">
  import BackButton from '@unofficial-krds/svelte/back-button';
  let screen = $state('신청 상세');
</script>

<BackButton
  label="뒤로가기"
  canGoBack
  onBackRequest={() => (screen = '신청 안내')}
/>
<p role="status">현재 화면: {screen}</p>

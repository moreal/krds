<script lang="ts">
  import BottomSheet from '@unofficial-krds/svelte/bottom-sheet';
  import Button from '@unofficial-krds/svelte/button';
  import RadioGroup from '@unofficial-krds/svelte/radio-group';
  let region = $state<string | null>('seoul');
  let open = $state(true);
</script>

<Button
  id="sheet-opener"
  variant="secondary"
  size="small"
  aria-haspopup="dialog"
  aria-expanded={open}
  onclick={() => (open = true)}
>
  지역 선택 열기
</Button>
<BottomSheet
  title="지역 선택"
  description="예제 지역을 선택하세요"
  dismissOnOutside={false}
  returnFocusId="sheet-opener"
  {open}
  onOpenChange={d => (open = d.open)}
>
  <RadioGroup
    label="거주 지역"
    name="region"
    options={[
      { value: 'seoul', label: '서울' },
      { value: 'busan', label: '부산' },
    ]}
    value={region}
    onValueChange={({ value }) => (region = value)}
  />
</BottomSheet>
<p role="status">선택 지역: {region === 'seoul' ? '서울' : '부산'}</p>

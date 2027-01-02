import { component$ } from '@builder.io/qwik';
import { Tabs } from '@unofficial-krds/qwik/tabs';

export const Example = component$(() => (
  <Tabs
    label="민원 안내"
    defaultValue="documents"
    items={[
      { value: 'guide', label: '신청 안내', content: '신청 자격과 기간을 확인하세요.' },
      { value: 'documents', label: '제출 서류', content: '신분증 사본이 필요합니다.' },
      { value: 'result', label: '결과 확인', content: '심사 결과는 문자로 알려 드립니다.' },
    ]}
  />
));

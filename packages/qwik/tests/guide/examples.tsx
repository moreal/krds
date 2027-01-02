import { component$, useSignal } from '@builder.io/qwik';
import { Footer } from '../../src/components/footer';
import { HelpPanel } from '../../src/components/help-panel';
import { Pagination } from '../../src/components/pagination';
import { Resize } from '../../src/components/resize';
import { StepIndicator } from '../../src/components/step-indicator';
import { StructuredList } from '../../src/components/structured-list';
import { Tooltip } from '../../src/components/tooltip';

export const PaginationGuide = component$(() => <Pagination defaultPage={15} pageCount={30} hrefTemplate="#page-{page}"/>);
export const PaginationGuideExample = component$(() => <Pagination defaultPage={4} pageCount={99} hrefTemplate="#page-{page}"/>);
export const ResizeGuide = component$(() => <Resize/>);
export const StepIndicatorGuide = component$(() => <StepIndicator mode="adaptive" currentId="b" completedIds={['a']} steps={[{ id: 'a', label: '약관 확인', href: '#a' }, { id: 'b', label: '정보 입력' }, { id: 'c', label: '신청 완료', href: '#c' }]}/>);
export const StepIndicatorRequestGuide = component$(() => {
  const requested = useSignal('');
  return <><StepIndicator mode="adaptive" currentId="b" completedIds={['a']} steps={[{ id: 'a', label: '약관 확인', href: '#a' }, { id: 'b', label: '정보 입력' }, { id: 'c', label: '신청 완료', href: '#c' }]} onStepRequest$={({ id }) => { requested.value = id; }}/><output>{requested.value}</output></>;
});
export const StructuredListHighlightGuide = component$(() => <><StructuredList columns={[{ id: 'description', label: '설명' }, { id: 'period', label: '기간' }]} items={[{ id: 'one', title: '접근성 점검 가이드', href: '#one', metadata: { description: '키보드 접근성 연습', period: null } }]} highlightTerms={['접근성', '']}/><StructuredList columns={[]} items={[{ id: 'two', title: '접근성', metadata: {} }]}/></>);
export const FooterGuide = component$(() => <Footer serviceLogo={{ src: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=', alt: '예제 서비스' }} contacts={[{ label: '문의', text: '예제 연락처' }]} utilityLinks={[{ id: 'policy', label: '이용약관', href: '#terms' }]} privacyPolicy={{ id: 'privacy', href: '#privacy' }} policyLinks={[{ id: 'policy', label: '이용약관', href: '#terms' }]} copyrightText="Independent specimen"/>);
export const HelpPanelGuide = component$(() => <HelpPanel defaultOpen={true} topics={[{ id: 'apply', title: '신청 방법', content: '신청서를 작성하세요.', relatedLinks: [] }]}/>);
export const TooltipTouchToggleGuide = component$(() => <Tooltip touchToggle={true} text="신청 도움말을 엽니다" triggerLabel="신청 도움말" triggerId="help-trigger" textId="help-tooltip"/>);

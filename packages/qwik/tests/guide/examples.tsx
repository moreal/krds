import { component$ } from '@builder.io/qwik';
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
export const StepIndicatorGuide = component$(() => <StepIndicator mode="adaptive" steps={[{ id: 'a', label: '약관 확인', status: 'complete', href: '#a' }, { id: 'b', label: '정보 입력', status: 'current' }, { id: 'c', label: '신청 완료', status: 'pending', href: '#c' }]}/>);
export const StructuredListHighlightGuide = component$(() => <><StructuredList items={[{ id: 'one', title: '접근성 점검 가이드', href: '#one', metadata: [{ label: '설명', value: '키보드 접근성 연습' }, { label: '기간', value: null }] }]} highlightTerms={['접근성', '']}/><StructuredList items={[{ id: 'two', title: '접근성', metadata: [] }]}/></>);
export const FooterGuide = component$(() => <Footer serviceLogo={{ src: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=', alt: '예제 서비스' }} contacts={[{ label: '문의', text: '예제 연락처' }]} utilityLinks={[{ id: 'policy', label: '이용약관', href: '#terms' }]} privacyPolicy={{ id: 'privacy', label: '개인정보처리방침', href: '#privacy' }} policyLinks={[{ id: 'policy', label: '이용약관', href: '#terms' }]} copyrightText="Independent specimen"/>);
export const HelpPanelGuide = component$(() => <HelpPanel defaultOpen={true} topics={[{ id: 'apply', title: '신청 방법', content: '신청서를 작성하세요.', relatedLinks: [] }]}/>);
export const TooltipTouchToggleGuide = component$(() => <Tooltip touchToggle={true} text="신청 도움말을 엽니다" triggerLabel="신청 도움말" triggerId="help-trigger" textId="help-tooltip"/>);

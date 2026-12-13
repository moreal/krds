import { expect,test } from 'vitest';
import { fireEvent,render } from '@solidjs/testing-library';
import { given,assertions,query,runSiheom } from '@siheom/solid';
import { flush } from 'solid-js';
import { getPresentation,presentationCases } from '@unofficial-krds/test-contracts/patterns';
import { KrdsProvider } from '@unofficial-krds/solid';
import { PatternPresentation } from '../../src/examples/presentation';
import { PatternFixture } from '../../src/examples/pattern-fixture';

test('SolidJS renders native form composition separately from stories',async()=>{
 await runSiheom(given.render(()=><PatternFixture patternId="form-errors" caseId="error-summary-focus"/>),assertions.visible(query.button('예제 저장')));
});
test.each(presentationCases)('plain presentation $id mounts with no driver bridge or request',item=>{
 const state=getPresentation(item.patternId,item.variant).state;
 const actions:unknown[]=[];
 const view=render(()=><KrdsProvider><PatternPresentation state={state} onAction={action=>actions.push(action)}/></KrdsProvider>);
 expect(view.container.querySelector('main')).not.toBeNull();
 expect(window.__KRDS_FIXTURE__).toBeUndefined();
 expect(actions).toEqual([]);
 expect(state).toEqual(getPresentation(item.patternId,item.variant).state);
});
test('native reset can be canceled; accepted reset invalidates pending submission',async()=>{
 const view=render(()=><PatternFixture patternId="form-errors" caseId="reset-cancels-pending"/>);
 const form=view.container.querySelector('form')!;
 fireEvent.submit(form);flush();
 expect(form).toHaveAttribute('aria-busy','true');
 const cancel=(event:Event)=>event.preventDefault();form.addEventListener('reset',cancel);
 form.reset();await new Promise<void>(resolve=>queueMicrotask(resolve));flush();
 expect(form).toHaveAttribute('aria-busy','true');
 form.removeEventListener('reset',cancel);form.reset();await new Promise<void>(resolve=>queueMicrotask(resolve));flush();
 expect(form).toHaveAttribute('aria-busy','false');
 expect(new FormData(form).get('title')).toBe('');
 await window.__KRDS_FIXTURE__!.setState({__patternCommand:{sequence:1,command:'settle',ok:true}});
 expect(view.queryByText(/DEMO-FORM/)).toBeNull();
});
test('unmount removes an open real Modal portal and fixture bridge',()=>{
 const view=render(()=><PatternFixture patternId="consent-confirmation" caseId="modal-focus-return"/>);
 fireEvent.click(view.getByRole('button',{name:'확인하기'}));flush();
 expect(document.querySelector('[role="dialog"]')).not.toBeNull();
 view.unmount();
 expect(document.querySelector('[role="dialog"]')).toBeNull();
 expect(document.body.style.overflow).not.toBe('hidden');
 expect(window.__KRDS_FIXTURE__).toBeUndefined();
});

test('teardown invalidates pending work and remount starts a fresh local request lifecycle',async()=>{
 const first=render(()=><PatternFixture patternId="form-errors" caseId="reset-cancels-pending"/>);
 fireEvent.submit(first.container.querySelector('form')!);
 const old=window.__KRDS_FIXTURE__!;
 expect(old.readEvents().filter(event=>event.name==='pattern:request')).toHaveLength(1);
 first.unmount();
 await expect(old.setState({__patternCommand:{sequence:1,command:'settle',ok:true}})).rejects.toThrow('disposed');
 const second=render(()=><PatternFixture patternId="form-errors" caseId="error-summary-focus"/>);
 expect(window.__KRDS_FIXTURE__).not.toBe(old);
 expect(window.__KRDS_FIXTURE__!.readEvents()).toEqual([]);
 expect(second.getByLabelText('예제 제목 (필수)')).toHaveValue('');
 expect(second.queryByText(/DEMO-FORM/)).toBeNull();
});

test('search offers a sort select beside the filter and marks the applied query in results',()=>{
 const state={...getPresentation('search-results','success').state,query:'접근성',appliedQuery:'접근성',sort:'newest' as const};
 const actions:unknown[]=[];
 const view=render(()=><KrdsProvider><PatternPresentation state={state} onAction={action=>actions.push(action)}/></KrdsProvider>);
 const sort=view.getByLabelText('정렬') as HTMLSelectElement;
 expect(sort.id).toBe('example-search-sort');
 expect([...sort.options].map(option=>option.textContent)).toEqual(['기본순','최신순','제목순']);
 expect(sort.value).toBe('newest');
 expect(view.getByLabelText('자료 유형').compareDocumentPosition(sort)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
 expect(view.container.querySelector('#example-search-count')?.textContent).toBe('검색어 접근성 · 전체 · 최신순 · 12개 결과');
 expect([...view.container.querySelectorAll('[data-krds-component="structured-list"][data-krds-part="mark"]')].map(mark=>mark.textContent)).toEqual(['접근성','접근성','접근성']);
 fireEvent.change(sort,{target:{value:'title'}});flush();
 expect(actions).toEqual([{type:'sort',sort:'title'}]);
});
test('form help, consent stop notice and the layout search entry are visible service affordances',()=>{
 const form=render(()=><KrdsProvider><PatternPresentation state={getPresentation('form-errors','editing').state} onAction={()=>{}} caseId="error-summary-focus"/></KrdsProvider>);
 const trigger=form.getByRole('button',{name:'작성 도움말'});
 expect(trigger.compareDocumentPosition(form.getByLabelText('예제 제목 (필수)'))&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
 fireEvent.click(trigger);flush();
 expect(form.container.querySelector('#example-form-help')).not.toHaveAttribute('hidden');
 expect(form.getByRole('link',{name:'키보드 이용 안내'})).toHaveAttribute('href','/examples/service-layout?case=footer-policy&section=accessibility');
 expect(form.container.querySelectorAll('#example-form-help li')).toHaveLength(3);
 form.unmount();
 const consent=render(()=><KrdsProvider><PatternPresentation state={getPresentation('consent-confirmation','editing').state} onAction={()=>{}}/></KrdsProvider>);
 const notice=consent.container.querySelector('#example-consent-stop-notice')!;
 expect(notice.textContent).toBe('필수 안내에 동의하지 않으면 예제를 완료할 수 없습니다. 선택 안내는 동의하지 않아도 완료할 수 있습니다.');
 expect(notice.compareDocumentPosition(consent.container.querySelector('#example-consent-required')!)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
 expect(consent.container.querySelector('#example-consent-required')?.getAttribute('aria-describedby')).toContain('example-consent-stop-notice');
 consent.unmount();
 const layout=render(()=><KrdsProvider><PatternPresentation state={getPresentation('service-layout','default').state} onAction={()=>{}}/></KrdsProvider>);
 expect(layout.getAllByRole('button',{name:'자료 검색'}).length).toBeGreaterThan(0);
});

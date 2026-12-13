import { expect, test, vi } from 'vitest';
import { assertions, given, query, runSiheom } from '@siheom/svelte';
import { fireEvent, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import PatternHost from './PatternHost.svelte';
import { search } from './presentation';
let sequence = 0;
async function settle() {
    window.__KRDS_FIXTURE__!.setState({ __patternCommand: { sequence: ++sequence, command: 'settle' } });
    await tick();
    await tick();
}
const requests = () => window.__KRDS_FIXTURE__!.readEvents().filter(event => event.name === 'pattern:request') as { detail: { payload: unknown } }[];
const titles = () => [...document.querySelectorAll('[data-krds-component="structured-list"] h3')].map(node => node.textContent);
const marks = () => [...document.querySelectorAll('[data-krds-component="structured-list"] mark[data-krds-part="mark"]')].map(node => node.textContent);
async function submitQuery(value: string) {
    const input = document.getElementById('example-search-query') as HTMLInputElement;
    await fireEvent.input(input, { target: { value } });
    await fireEvent.submit(input.form!);
    await tick();
}
test('siheom renders the native composition and invalid submit focuses the real field without a request', async () => {
    history.replaceState(null, '', '/examples/form-errors?case=error-summary-focus');
    await runSiheom(given.render(PatternHost), assertions.textContent(query.button('예제 저장'), '예제 저장'));
    await fireEvent.submit(document.querySelector('form')!);
    await tick();
    expect(document.activeElement?.id).toBe('example-form-title');
    expect(document.querySelectorAll('#example-form-errors li')).toHaveLength(2);
    expect(window.__KRDS_FIXTURE__!.readEvents()).toEqual([]);
});
test('siheom form exposes native named raw values and a noncanceled reset clears them', async () => {
    history.replaceState(null, '', '/examples/form-errors?case=retry-success');
    await runSiheom(given.render(PatternHost), assertions.textContent(query.button('초기화'), '초기화'));
    const form = document.querySelector('form')!;
    expect(new FormData(form).get('title')).toBe('예제 입력폼 연습');
    form.reset();
    await tick();
    await Promise.resolve();
    await tick();
    await expect.poll(() => new FormData(form).get('title')).toBe('');
    expect(window.__KRDS_FIXTURE__!.readEvents()).toEqual([]);
});
test('siheom consent opens the actual native dialog and cancel restores its actual opener', async () => {
    history.replaceState(null, '', '/examples/consent-confirmation?case=optional-refusal-success');
    await runSiheom(given.render(PatternHost), assertions.textContent(query.button('확인하기'), '확인하기'));
    const opener = document.getElementById('example-consent-review')!;
    opener.focus();
    await fireEvent.click(opener);
    await tick();
    expect(document.activeElement?.id).toBe('example-consent-dialog');
    expect((document.querySelector('dialog') as HTMLDialogElement).open).toBe(true);
    await fireEvent.click(document.getElementById('example-consent-cancel')!);
    await tick();
    expect(document.querySelector('dialog')).toBeNull();
    expect(document.activeElement).toBe(opener);
    expect(window.__KRDS_FIXTURE__!.readEvents()).toEqual([]);
});
test('siheom search sort resets the page, keeps focus on the sort select and is carried in URLs', async () => {
    history.replaceState(null, '', '/examples/search-results?case=filter-resets-page');
    await runSiheom(given.render(PatternHost), assertions.textContent(query.button('검색'), '검색'));
    expect(document.querySelector('[aria-current="page"]')?.textContent).toBe('3');
    const sort = screen.getByLabelText('정렬', { exact: true }) as HTMLSelectElement;
    expect(sort.id).toBe('example-search-sort');
    sort.focus();
    await fireEvent.change(sort, { target: { value: 'title' } });
    await tick();
    expect(document.activeElement).toBe(sort);
    expect(requests().map(event => event.detail.payload)).toEqual([{ query: '', category: 'all', sort: 'title', page: 1 }]);
    await settle();
    expect(document.activeElement).toBe(sort);
    expect(document.getElementById('example-search-count')?.textContent).toBe('검색어 전체 · 전체 · 제목순 · 12개 결과');
    expect(titles()).toEqual(['검색 목록 예제', '검색 화면 가이드', '대화상자 참고']);
    expect(document.querySelector('[aria-current="page"]')?.textContent).toBe('1');
    expect(screen.getByRole('link', { name: '페이지 2' }).getAttribute('href')).toContain('sort=title');
    expect(location.href).toContain('sort=title');
    await fireEvent.change(sort, { target: { value: 'title' } });
    expect(requests()).toHaveLength(1);
});
test('siheom search initializes a valid sort from the URL', async () => {
    history.replaceState(null, '', '/examples/search-results?case=filter-resets-page&category=example&sort=newest&page=1');
    await runSiheom(given.render(PatternHost), assertions.textContent(query.button('검색'), '검색'));
    expect((document.getElementById('example-search-sort') as HTMLSelectElement).value).toBe('newest');
    expect(titles()[0]).toBe('화면 탐색 예제');
    expect(requests()).toEqual([]);
});
test('siheom search falls back to the default sort for an unknown URL sort', async () => {
    history.replaceState(null, '', '/examples/search-results?case=filter-resets-page&sort=popular');
    await runSiheom(given.render(PatternHost), assertions.textContent(query.button('검색'), '검색'));
    expect((document.getElementById('example-search-sort') as HTMLSelectElement).value).toBe('default');
    expect(document.getElementById('example-search-count')?.textContent).not.toContain('순');
});
test('siheom search highlights the applied query terms', async () => {
    history.replaceState(null, '', '/examples/search-results?case=empty-results');
    await runSiheom(given.render(PatternHost), assertions.textContent(query.button('검색'), '검색'));
    await submitQuery('접근성 예제');
    await settle();
    expect(marks()).toEqual(['접근성', '예제', '예제']);
    expect([...document.querySelectorAll('[data-krds-component="structured-list"] dd mark')].map(node => node.textContent)).toEqual(['예제']);
    expect(titles()).toEqual(['접근성 입력폼 예제']);
    await submitQuery('없는검색어');
    expect(marks()).toEqual([]);
});
test('siheom form offers the writing-help disclosure before the fields', async () => {
    history.replaceState(null, '', '/examples/form-errors?case=error-summary-focus');
    await runSiheom(given.render(PatternHost), assertions.textContent(query.button('작성 도움말'), '작성 도움말'));
    const trigger = screen.getByRole('button', { name: '작성 도움말' });
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.compareDocumentPosition(document.getElementById('example-form-title')!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    await fireEvent.click(trigger);
    await tick();
    const content = document.getElementById('example-form-help')!;
    expect(content).toBeVisible();
    expect([...content.querySelectorAll('li')].map(node => node.textContent)).toEqual(['예제 제목은 4자 이상 60자 이하로 입력합니다.', '연습 유형은 목록에서 하나를 선택합니다.', '추가 설명은 선택 항목이며 120자 이하로 입력합니다.']);
    expect(screen.getByRole('link', { name: '키보드 이용 안내' }).getAttribute('href')).toBe('/examples/service-layout?case=footer-policy&section=accessibility');
    expect(document.getElementById('example-form-title')).toBeVisible();
});
test('siheom consent shows the stop notice before the groups and describes the required group with it', async () => {
    history.replaceState(null, '', '/examples/consent-confirmation?case=required-refusal');
    await runSiheom(given.render(PatternHost), assertions.textContent(query.button('확인하기'), '확인하기'));
    const notice = document.getElementById('example-consent-stop-notice')!;
    expect(notice).toBeVisible();
    expect(notice.textContent).toBe('필수 안내에 동의하지 않으면 예제를 완료할 수 없습니다. 선택 안내는 동의하지 않아도 완료할 수 있습니다.');
    const required = screen.getByRole('group', { name: '예제 이용 안내 확인 (필수)' });
    expect(required).toHaveAccessibleDescription(/필수 안내에 동의하지 않으면/);
    expect(screen.getByRole('group', { name: '추가 예제 안내 표시 (선택)' })).not.toHaveAccessibleDescription(/필수 안내에 동의하지 않으면/);
    expect(notice.compareDocumentPosition(required) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});
test('siheom layout Header search requests the search example', async () => {
    history.replaceState(null, '', '/examples/service-layout?case=navigate-current');
    await runSiheom(given.render(PatternHost), assertions.textContent(query.button('자료 검색'), '자료 검색'));
    expect(screen.getByRole('banner').querySelector('[data-krds-part="search"]')?.textContent).toBe('자료 검색');
    const assign = vi.spyOn(search, 'onRequest').mockImplementation(() => { });
    await fireEvent.click(screen.getByRole('button', { name: '자료 검색' }));
    expect(assign).toHaveBeenCalledOnce();
    assign.mockRestore();
});

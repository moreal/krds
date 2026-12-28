import assert from 'node:assert/strict';
import { expect } from '@playwright/test';

export const clockedComponents = new Set(['carousel', 'snackbar', 'toast']);

const named = (page, role, name) => page.getByRole(role, { name, exact: true });
const button = (page, name) => named(page, 'button', name);
const link = (page, name) => named(page, 'link', name);
const status = page => page.getByRole('status');
const formResult = page => page.getByLabel('입력 결과', { exact: true });
const submitForm = async (page, expected) => {
  await button(page, '입력 확인').click();
  await expect(formResult(page)).toHaveText(expected);
};
const resetForm = async page => {
  await button(page, '입력 초기화').click();
  await expect(formResult(page)).toHaveText('');
};
const containsFocus = locator => locator.evaluate(element => {
  for (let node = document.activeElement; node; node = node.shadowRoot?.activeElement) {
    for (let parent = node; parent; parent = parent.assignedSlot ?? parent.parentNode ?? parent.host) if (parent === element) return true;
  }
  return false;
});
/** Read from the resolved elements, because a Lit control is described by an element outside its shadow root. */
const expectDescription = (locator, expected) => expect.poll(() => locator.evaluate(element => {
  const text = node => node.nodeType === Node.TEXT_NODE ? node.textContent : ['STYLE', 'SCRIPT'].includes(node.nodeName) ? '' : [...(node.shadowRoot ?? node).childNodes].map(text).join('');
  return (element.ariaDescribedByElements ?? []).map(text).join(' ').trim();
})).toMatch(expected);
const fontSize = locator => locator.evaluate(element => parseFloat(getComputedStyle(element).fontSize));
async function compose(page, steps, committed) {
  const session = await page.context().newCDPSession(page.top);
  for (const text of steps) await session.send('Input.imeSetComposition', { text, selectionStart: text.length, selectionEnd: text.length });
  await session.send('Input.insertText', { text: committed });
  await session.detach();
}
async function expectModifiedClickLeftToBrowser(target) {
  const prevented = await target.evaluate(element => new Promise(done => {
    window.addEventListener('click', event => { done(event.defaultPrevented); event.preventDefault(); }, { once: true });
    element.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true, cancelable: true, ctrlKey: true, metaKey: true }));
  }));
  assert.equal(prevented, false, 'a modified click is left to the browser');
}
async function followLocalLink(page, target, name) {
  await expect(target).toHaveAttribute('href', `#local-${name}`);
  await expectModifiedClickLeftToBrowser(target);
  await target.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-preview-destination]')).toHaveText(`로컬 예제 목적지: ${name}`);
}

export const scenarios = {
  async button({ page }) {
    await expect(status(page)).toHaveText('아직 신청하지 않았습니다.');
    await button(page, '신청하기').click();
    await expect(status(page)).toHaveText('신청이 1회 완료되었습니다.');
  },
  async accordion({ page, part }) {
    const triggers = part('trigger'), first = triggers.first(), panel = part('panel').first();
    await expect(triggers).toHaveCount(2);
    await first.focus();
    await page.keyboard.press('Tab');
    await expect(triggers.nth(1)).toBeFocused();
    await first.focus();
    await page.keyboard.press('Enter');
    await expect(first).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();
    await expect(page.getByText('예제 신청 자격 안내')).toBeVisible();
    await page.keyboard.press('Space');
    await expect(first).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();
  },
  async 'native-select'({ page }) {
    const select = page.getByLabel('지역', { exact: true });
    await expect(select).toHaveValue('seoul');
    await select.selectOption('busan');
    await submitForm(page, '{"region":"busan"}');
    await resetForm(page);
    await expect(select).toHaveValue('seoul');
  },
  async modal({ page, shot }) {
    const opener = button(page, '열기'), dialog = page.getByRole('dialog', { name: '확인' });
    await opener.click();
    await expect(dialog).toBeVisible();
    await expect(page.getByText('변경 내용을 확인하세요.')).toBeVisible();
    await expect.poll(() => containsFocus(dialog)).toBe(true);
    await shot('modal-open');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
    await opener.click();
    await dialog.getByRole('button', { name: '닫기' }).first().click();
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
  },
  async tabs({ page }) {
    const overview = named(page, 'tab', '개요'), details = named(page, 'tab', '상세');
    await details.click();
    await expect(details).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tabpanel')).toHaveText('상세 내용');
    await page.keyboard.press('ArrowLeft');
    await expect(overview).toBeFocused();
  },
  async calendar({ page, part, shot }) {
    const day = page.getByRole('button', { name: /2024년 2월 20일/ });
    await expect(status(page)).toHaveText('선택한 날짜: 없음');
    await day.click();
    await expect(day).toHaveAttribute('aria-pressed', 'true');
    await button(page, '확인').click();
    await expect(status(page)).toHaveText('선택한 날짜: 2024-02-20');
    const year = named(page, 'combobox', '연도 선택'), month = named(page, 'combobox', '월 선택'), list = page.getByRole('listbox'), option = name => named(page, 'option', name), selectedOption = page.getByRole('option', { selected: true });
    await expect(year).toHaveText('2024년');
    await expect(month).toHaveText('02월');
    await month.click();
    await expect(month).toHaveAttribute('aria-expanded', 'true');
    await expect(selectedOption).toHaveText('02월');
    await expect(selectedOption).toBeFocused();
    await shot('calendar-month-select');
    await page.keyboard.press('End');
    await expect(option('12월')).toBeFocused();
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('Enter');
    await expect(list).toHaveCount(0);
    await expect(month).toBeFocused();
    await expect(month).toHaveText('11월');
    await expect(part('heading')).toHaveText('2024년 11월');
    await month.click();
    await year.click();
    await expect(list).toHaveAccessibleName('연도 선택');
    await expect(selectedOption).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(year).toBeFocused();
    await option('2025년').click();
    await expect(part('heading')).toHaveText('2025년 11월');
    await year.click();
    await part('heading').click();
    await expect(list).toHaveCount(0);
    await year.click();
    await page.keyboard.press('Tab');
    await expect(list).toHaveCount(0);
    await expect(month).toBeFocused();
  },
  async 'date-input'({ page }) {
    const input = page.getByRole('textbox').first();
    await input.fill('2024-02-20');
    await input.blur();
    await expect(input).toHaveValue('2024-02-20');
    await expect(input).not.toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByText('입력한 날짜: 2024-02-20')).toBeVisible();
    await button(page, '달력 열기').click();
    const dialog = page.getByRole('dialog'), month = named(page, 'combobox', '월 선택');
    await month.click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('listbox')).toHaveCount(0);
    await expect(dialog).toBeVisible();
    await expect(month).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
  },
  async checkbox({ page }) {
    const checkbox = named(page, 'checkbox', '이용약관 동의');
    await page.getByText('이용약관 동의', { exact: true }).click();
    await expect(checkbox).toBeChecked();
    await checkbox.press('Space');
    await expect(checkbox).not.toBeChecked();
    await submitForm(page, '{}');
    await checkbox.check();
    await submitForm(page, '{"consent":"agreed"}');
    await resetForm(page);
    await expect(checkbox).not.toBeChecked();
  },
  async 'radio-group'({ page }) {
    const seoul = named(page, 'radio', '서울'), busan = named(page, 'radio', '부산'), checked = page.getByRole('radio', { checked: true });
    await expect(named(page, 'radio', '제주')).toBeDisabled();
    await expect(checked).toHaveCount(0);
    await seoul.focus();
    await page.keyboard.press('ArrowDown');
    await expect(busan).toBeFocused();
    await expect(busan).toBeChecked();
    await page.keyboard.press('ArrowDown');
    await expect(seoul).toBeChecked();
    await page.keyboard.press('ArrowDown');
    await expect(busan).toBeChecked();
    await expect(checked).toHaveCount(1);
    await page.keyboard.press('Tab');
    await expect(button(page, '입력 확인')).toBeFocused();
    await submitForm(page, '{"region":"busan"}');
    await resetForm(page);
    await expect(checked).toHaveCount(0);
  },
  async switch({ page }) {
    const control = named(page, 'switch', '예제 알림 받기');
    await control.focus();
    await control.press('Space');
    await expect(control).toBeChecked();
    await submitForm(page, /^\{"notification":".+"\}$/);
    await resetForm(page);
    await expect(control).not.toBeChecked();
  },
  async 'text-input'({ page }) {
    const input = named(page, 'textbox', '신청인 이름');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expectDescription(input, /신청인 이름을 입력하세요\./);
    await input.focus();
    await compose(page, ['ㅅ', '시', '신', '신청'], '신청인');
    await page.keyboard.insertText(' 홍길동');
    await page.keyboard.press('Backspace');
    await expect(input).toHaveValue('신청인 홍길');
    await submitForm(page, '{"applicant":"신청인 홍길"}');
    await button(page, '이름 입력 안내').click();
    await expect(page.getByText('이름 입력 안내를 열었습니다.')).toBeVisible();
    await resetForm(page);
    await expect(input).toHaveValue('');
  },
  async textarea({ page }) {
    const input = named(page, 'textbox', '신청 사유');
    await input.focus();
    await compose(page, ['ㅅ', '신', '신청'], '신청 사유');
    await page.keyboard.insertText('\n서류를 확인했습니다.');
    await expect(input).toHaveValue('신청 사유\n서류를 확인했습니다.');
    await submitForm(page, /서류를 확인했습니다/);
    await resetForm(page);
    await expect(input).toHaveValue('');
  },
  async 'range-slider'({ page, part }) {
    const slider = named(page, 'slider', '예제 비율'), output = part('output');
    const track = await slider.boundingBox(), middle = track.y + track.height / 2;
    await page.mouse.move(track.x + track.width * 0.5, middle);
    await page.mouse.down();
    await page.mouse.move(track.x + track.width * 0.8, middle, { steps: 6 });
    await page.mouse.up();
    await expect(slider).toHaveValue('80');
    await expect(output).toHaveText('80');
    await slider.press('ArrowRight');
    await expect(slider).toHaveValue('90');
    await slider.press('End');
    await slider.press('ArrowRight');
    await submitForm(page, '{"ratio":"100"}');
    await resetForm(page);
    await expect(slider).toHaveValue('50');
    await expect(output).toHaveText('50');
  },
  async 'quantity-toggle'({ page, part }) {
    const output = part('output'), increment = part('increment'), decrement = part('decrement');
    await increment.click();
    await expect(output).toHaveText('3개');
    for (let count = 0; count < 3; count++) await decrement.click();
    await expect(output).toHaveText('0개');
    await expect(decrement).toBeDisabled();
    for (let count = 0; count < 10; count++) await increment.click();
    await expect(output).toHaveText('10개');
    await expect(increment).toBeDisabled();
    await submitForm(page, '{"quantity":"10"}');
    await resetForm(page);
    await expect(output).toHaveText('2개');
  },
  async disclosure({ page }) {
    const trigger = button(page, '신청 도움말'), content = page.locator('#application-help');
    await expect(content).toBeHidden();
    await trigger.focus();
    await page.keyboard.press('Enter');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(content).toBeVisible();
    await page.keyboard.press('Space');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(content).toBeHidden();
  },
  async fab({ page }) {
    await button(page, '새 신청').focus();
    await page.keyboard.press('Enter');
    await expect(status(page)).toHaveText('새 신청 1건');
  },
  async tag({ page }) {
    const seoul = button(page, '서울'), result = page.getByText(/^선택 지역:/);
    await seoul.click();
    await expect(seoul).toHaveAttribute('aria-pressed', 'true');
    await expect(result).toHaveText('선택 지역: 서울');
    await page.keyboard.press('ArrowRight');
    await expect(button(page, '부산')).toBeFocused();
    await seoul.click();
    await expect(result).toHaveText('선택 지역: 없음');
    const more = button(page, '더 보기');
    await expect(more).toHaveAttribute('aria-expanded', 'false');
    await expect(button(page, '인천')).toHaveCount(0);
    await more.click();
    await expect(button(page, '접기')).toHaveAttribute('aria-expanded', 'true');
    await button(page, '인천').click();
    await expect(result).toHaveText('선택 지역: 인천');
  },
  async resize({ page, part }) {
    const trigger = part('trigger'), scaled = page.locator('section'), base = await fontSize(scaled);
    const scale = async () => await fontSize(scaled) / base;
    await trigger.focus();
    await page.keyboard.press('ArrowDown');
    await expect(trigger).toContainText('110%');
    await expect.poll(scale).toBeCloseTo(1.1, 2);
    await trigger.click();
    await button(page, '가장 크게 150%').click();
    await expect(trigger).toContainText('150%');
    await expect.poll(scale).toBeCloseTo(1.5, 2);
    await expect(button(page, '작업')).toBeVisible();
    await trigger.click();
    await button(page, '초기화').click();
    await expect(trigger).toContainText('100%');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toBeFocused();
    await expect.poll(scale).toBeCloseTo(1, 2);
  },
  async tts({ page, part }) {
    const state = part('status');
    await expect(page.getByRole('note')).toContainText('시뮬레이션');
    await button(page, '음성 안내 재생').click();
    await expect(state).toHaveText('읽는 중');
    await button(page, '음성 안내 일시정지').click();
    await expect(state).toHaveText('일시정지');
    await button(page, '음성 안내 정지').click();
    await expect(state).toHaveText('');
    await expect(button(page, '음성 안내 재생')).toBeVisible();
  },
  async tooltip({ page }) {
    const trigger = button(page, '신청 도움말'), tooltip = page.locator('[role=tooltip]');
    await page.mouse.click(600, 600);
    await trigger.hover();
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveText('신청 도움말을 엽니다');
    await page.keyboard.press('Escape');
    await expect(tooltip).toBeHidden();
    await page.mouse.move(1050, 850);
    await page.keyboard.press('Tab');
    await trigger.focus();
    await expect(tooltip).toBeVisible();
    await expectDescription(trigger, '신청 도움말을 엽니다');
  },
  async 'contextual-help'({ page, part }) {
    const trigger = button(page, '신청 자격 도움말'), popover = part('popover');
    await expect(popover).toBeHidden();
    await trigger.click();
    await expect(popover).toBeVisible();
    await expect(page.getByText('신청 자격에 관한 예제 설명입니다.')).toBeVisible();
    await expect.poll(() => containsFocus(popover)).toBe(true);
    await page.keyboard.press('Escape');
    await expect(popover).toBeHidden();
    await expect(trigger).toBeFocused();
  },
  async 'bottom-sheet'({ page }) {
    const dialog = page.getByRole('dialog', { name: '지역 선택' }), opener = button(page, '지역 선택 열기'), busan = named(page, 'radio', '부산');
    await expect(dialog).toBeVisible();
    await busan.check();
    await expect(busan).toBeChecked();
    await button(page, '닫기').click();
    await expect(dialog).toBeHidden();
    await expect(page.getByText('선택 지역: 부산')).toBeVisible();
    await expect(opener).toBeFocused();
    await opener.click();
    await expect(dialog).toBeVisible();
    await expect.poll(() => containsFocus(dialog)).toBe(true);
    for (const key of ['Tab', 'Tab', 'Tab', 'Shift+Tab', 'Shift+Tab']) {
      await page.keyboard.press(key);
      assert.equal(await containsFocus(dialog), true, `focus stays in the sheet after ${key}`);
    }
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
  },
  async 'help-panel'({ page, part }) {
    await expect(part('root')).toBeVisible();
    await button(page, '제출 서류').click();
    await expect(part('body')).toContainText('예제 제출 서류 도움말');
    await button(page, '도움말 접어두기').click();
    await expect(part('root')).toBeHidden();
  },
  async 'coach-mark'({ page, part }) {
    const start = button(page, '따라하기 시작'), popover = part('popover');
    await expect(popover).toBeHidden();
    await start.click();
    await expect(popover).toBeVisible();
    await expect(popover).toContainText('신청인 이름을 입력하세요.');
    await page.keyboard.press('Escape');
    await expect(popover).toBeHidden();
    await expect(start).toBeFocused();
  },
  async 'tutorial-panel'({ page, part, shot }) {
    const start = part('start'), steps = part('step'), target = page.getByText(/^현재 대상:/);
    await expect(target).toHaveText('현재 대상: 없음');
    await expect(steps).toHaveCount(2);
    await shot('tutorial-panel-overview');
    await start.click();
    await expect(target).toHaveText('현재 대상: 신청인 이름');
    await expect(page.locator('#applicant-name')).toHaveAttribute('data-active-target', 'true');
    await expect(steps.first()).toHaveAttribute('aria-current', 'step');
    await expect(part('back')).toHaveText('이전으로 돌아가기');
    await shot('tutorial-panel-running');
    await steps.nth(1).click();
    await expect(target).toHaveText('현재 대상: 신청 저장');
    await expect(steps.nth(1)).toHaveAttribute('aria-current', 'step');
    await part('stop').click();
    await expect(target).toHaveText('현재 대상: 없음');
    await expect(page.locator('[aria-current=step]')).toHaveCount(0);
    await expect(start).toBeFocused();
  },
  async toast({ page, part }) {
    const save = button(page, '신청 저장');
    await expect(page.getByText('저장 전입니다.')).toBeVisible();
    await save.click();
    await expect(part('root')).toBeVisible();
    await expect(part('root')).toContainText('신청이 저장되었습니다.');
    await expect(page.locator('#example-saved-result')).toHaveText('신청이 저장되었습니다.');
    await expect(save).toBeFocused();
  },
  async snackbar({ page, part }) {
    const snackbar = part('root').filter({ visible: true }), save = button(page, '신청 저장');
    await expect(snackbar).toHaveCount(1);
    await expect(snackbar).toContainText('예제 신청을 저장했습니다.');
    await page.clock.fastForward(60000);
    await expect(snackbar).toHaveCount(1);
    await part('close').focus();
    await page.keyboard.press('Enter');
    await page.clock.runFor(100);
    await expect(snackbar).toHaveCount(0);
    await expect(save).toBeFocused();
    await save.click();
    await page.clock.runFor(100);
    await expect(snackbar).toHaveCount(1);
    await button(page, '실행 취소').click();
    await page.clock.runFor(100);
    await expect(page.getByText('저장을 취소했습니다.')).toBeVisible();
    await expect(snackbar).toHaveCount(0);
    await expect(save).toBeFocused();
  },
  async spinner({ page, part }) {
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '40');
    await button(page, '작업 완료').click();
    await expect(part('status')).toHaveText('신청 내역을 불러왔습니다.');
    await expect(button(page, '작업 완료')).toBeDisabled();
  },
  async 'file-upload'({ page, part, shot }) {
    const picker = part('picker'), input = page.locator('input[type=file]'), selected = page.getByText(/^선택한 파일:/);
    await expect(picker).toHaveAccessibleName('파일선택');
    await expectDescription(picker, /\.txt/);
    const chooser = page.waitForEvent('filechooser');
    await picker.focus();
    await page.keyboard.press('Enter');
    await (await chooser).setFiles({ name: '신청서.txt', mimeType: 'text/plain', buffer: Buffer.from('example') });
    await expect(selected).toHaveText('선택한 파일: 신청서.txt');
    await expect(part('count')).toHaveText('2개 / 3개');
    await shot('file-upload-selected');
    await button(page, '신청서.txt 삭제').click();
    await expect(selected).toHaveText('선택한 파일: 없음');
    await expect(part('count')).toHaveText('1개 / 3개');
    await expect(button(page, '전체 파일 삭제')).toHaveCount(0);
    await input.setInputFiles([{ name: '신청서.txt', mimeType: 'text/plain', buffer: Buffer.from('example') }, { name: '위임장.txt', mimeType: 'text/plain', buffer: Buffer.from('example') }]);
    await expect(selected).toHaveText('선택한 파일: 신청서.txt, 위임장.txt');
    await button(page, '전체 파일 삭제').click();
    await expect(selected).toHaveText('선택한 파일: 없음');
    await expect(picker).toBeFocused();
    await expect(link(page, '주민등록등본.pdf 다운로드')).toHaveAttribute('download', '주민등록등본.pdf');
    await expect(link(page, '주민등록등본.pdf 바로보기 (새 창 열림)')).toHaveAttribute('target', '_blank');
    await expect(button(page, '주민등록등본.pdf 삭제')).toHaveCount(0);
    await expect(input).toHaveValue('');
  },
  async 'back-button'({ page }) {
    await expect(status(page)).toHaveText('현재 화면: 신청 상세');
    await button(page, '뒤로가기').click();
    await expect(status(page)).toHaveText('현재 화면: 신청 안내');
  },
  async pagination({ page, part }) {
    const current = page.locator('[aria-current=page]'), pageLink = number => part('link').filter({ hasText: new RegExp(`^\\s*${number}\\s*$`) });
    const expectUnavailable = async control => {
      await expect(control).toHaveAttribute('aria-disabled', 'true');
      await expect(control).not.toHaveAttribute('href');
    };
    await expect(current).toHaveText('1');
    await expectUnavailable(part('previous'));
    await expect(part('next')).toHaveAttribute('href', '#local-results-2');
    await pageLink(12).click();
    await expect(current).toHaveText('12');
    await expectUnavailable(part('next'));
    await part('previous').click();
    await expect(current).toHaveText('11');
    await pageLink(1).click();
    await expect(current).toHaveText('1');
  },
  async 'language-switcher'({ page }) {
    await expect(link(page, '한국어')).toHaveCount(0);
    await page.getByRole('link', { name: /English/ }).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('p[lang=en]')).toHaveText('English example');
    await page.getByRole('link', { name: /한국어/ }).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('p[lang=ko]')).toHaveText('한국어 예제');
  },
  async carousel({ page, part }) {
    const position = part('position'), playPause = part('play-pause');
    await expect(position).toHaveText('1 / 3');
    await page.clock.fastForward(6100);
    await expect(position).toHaveText('2 / 3');
    await playPause.focus();
    await page.clock.runFor(100);
    await expect(playPause).toHaveText('슬라이드 재생');
    await page.clock.fastForward(6500);
    await expect(position).toHaveText('2 / 3');
    await page.keyboard.press('Enter');
    await page.clock.runFor(100);
    await page.clock.fastForward(6100);
    await expect(position).toHaveText('3 / 3');
  },
  async 'skip-link'({ page }) {
    await link(page, '본문 바로가기').focus();
    await expect(link(page, '본문 바로가기')).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page.locator('#main-content')).toBeFocused();
  },
  async 'in-page-navigation'({ page }) {
    const overview = page.getByRole('link', { name: /신청 개요/ }), requirements = page.getByRole('link', { name: /신청 조건/ });
    await expect(overview).toHaveAttribute('aria-current', 'location');
    await requirements.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#requirements')).toBeFocused();
    await expect(requirements).toHaveAttribute('aria-current', 'location');
  },
  async header({ page }) {
    const banner = page.getByRole('banner');
    await banner.getByRole('link', { name: '예제 서비스 홈' }).focus();
    for (const [role, name] of [['link', '이용약관'], ['link', '홈'], ['button', '신청']]) {
      await page.keyboard.press('Tab');
      await expect(banner.getByRole(role, { name, exact: true })).toBeFocused();
    }
    await page.keyboard.press('Enter');
    await expect(link(page, '신규 신청')).toBeVisible();
    await followLocalLink(page, link(page, '지원'), 'support');
  },
  async 'side-navigation'({ page, part }) {
    const trigger = part('trigger').first();
    await expect(page.locator('[aria-current=page]')).toContainText('신규 신청');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(link(page, '신청 내역')).toBeHidden();
    await trigger.click();
    await followLocalLink(page, link(page, '신청 내역'), 'history');
  },
  async link({ page }) { await followLocalLink(page, link(page, '신청 안내'), 'application'); },
  async 'main-menu'({ page }) {
    await expect(link(page, '홈')).toHaveAttribute('aria-current', 'page');
    await followLocalLink(page, link(page, '지원'), 'support');
  },
  async 'tab-bar'({ page }) {
    await expect(page.getByRole('navigation')).toBeVisible();
    await expect(page.getByRole('tab')).toHaveCount(0);
    await expect(link(page, '홈')).toHaveAttribute('aria-current', 'page');
    await followLocalLink(page, link(page, '신청'), 'apply');
  },
  async 'critical-alert'({ page, part }) {
    await expect(part('root')).toContainText('긴급 안내');
    await expect(part('root')).toContainText('예제 점검으로 신청이 잠시 중단됩니다.');
    await expect(part('root').getByRole('button')).toHaveCount(0);
    await followLocalLink(page, page.getByRole('link', { name: /점검 상세 안내/ }), 'maintenance');
  },
  async 'accessible-media'({ page, part }) {
    const media = page.locator('audio'), transcript = '약 1초 동안 일정한 높이의 예제 신호음이 들립니다.';
    await expect(media).toHaveAttribute('controls', '');
    await expect(media).not.toHaveAttribute('autoplay');
    await expect(media).toHaveAccessibleName('로컬 예제 미디어');
    await expectDescription(media, transcript);
    await expect(part('transcript')).toHaveText(transcript);
    await expect.poll(() => media.evaluate(element => element.duration)).toBeGreaterThan(0.5);
    await media.evaluate(element => { element.muted = true; return element.play(); });
    await expect.poll(() => media.evaluate(element => element.currentTime)).toBeGreaterThan(0.05);
    await media.evaluate(element => element.pause());
  },
  async favicon({ page }) {
    const icons = page.locator('head link[rel=icon]');
    await expect(icons).toHaveCount(2);
    for (const href of await icons.evaluateAll(elements => elements.map(element => element.href))) assert.ok((await page.request.get(href)).ok(), href);
    await expect(page.getByRole('img', { name: '로컬 예제 탭 아이콘 미리보기' })).toBeVisible();
  },
  async image({ page, part }) {
    const landscape = page.getByRole('img', { name: '산과 강이 있는 독립 예제 그림' }), missing = page.getByRole('img', { name: '불러올 수 없는 예제 그림' });
    await expect.poll(() => landscape.evaluate(element => [element.naturalWidth, element.naturalHeight])).toEqual([640, 360]);
    await expect(landscape).not.toHaveAttribute('data-krds-state', 'error');
    await expect(missing).toHaveAttribute('data-krds-state', 'error');
    await expect(part('description')).toHaveText('이미지를 불러올 수 없습니다.');
  },
  async identifier({ page, part }) {
    await expect(page.getByRole('contentinfo', { name: '예제 기관 정보' })).toContainText('독립 예제 운영기관이 운영하는 예제 서비스입니다.');
    await expect(part('root')).toBeVisible();
  },
  async footer({ page }) {
    const footer = page.getByRole('contentinfo');
    await expect(footer).toContainText('로컬 예제 연락처');
    await expect(footer).toContainText('독립 운영기관이 운영하는 예제 서비스입니다.');
    await followLocalLink(page, link(page, '개인정보처리방침'), 'privacy');
  },
  async badge({ part }) {
    await expect(part('root')).toHaveText('진행 중');
    await expect(part('root')).not.toHaveAttribute('tabindex');
    await expect(part('root')).not.toHaveAttribute('role');
  },
  async breadcrumb({ page }) {
    await expect(page.getByRole('navigation').getByRole('link')).toHaveCount(2);
    await followLocalLink(page, link(page, '홈'), 'home');
  },
  async masthead({ page, part }) {
    await expect(page.getByRole('note')).toContainText('실제 공식 정부서비스가 아닙니다');
    await expect(part('root')).toBeVisible();
    await link(page, '본문 바로가기').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#main-content')).toBeFocused();
  },
  async 'step-indicator'({ page }) {
    await expect(page.getByRole('listitem')).toHaveCount(3);
    await expect(page.locator('[aria-current=step]')).toContainText('정보 입력');
  },
  async 'structured-list'({ page }) {
    await expect(page.getByText('마감일')).toHaveCount(2);
    await followLocalLink(page, link(page, '예제 신청 공고'), 'notice-a');
  },
  async table({ page }) {
    await expect(page.getByRole('table')).toHaveAccessibleName('예제 신청 내역');
    await expect(page.getByRole('columnheader')).toHaveText(['신청명', '수량']);
    await expect(page.getByRole('rowheader')).toHaveText(['신청 가', '신청 나']);
    await expect(page.getByRole('cell')).toHaveText(['2', '1']);
  },
  async 'text-list'({ page }) {
    await expect(page.locator('ol')).toHaveCount(1);
    await expect(page.getByRole('listitem')).toHaveText(['신청 조건 확인', '제출 서류 준비']);
  },
  async 'visually-hidden'({ page }) {
    await expectDescription(button(page, '신청 확인'), '신청 내용을 확인하세요');
    const hidden = await page.getByText('신청 내용을 확인하세요').boundingBox();
    assert.ok(hidden.width <= 1 && hidden.height <= 1, 'the description takes no visible space');
  },
};

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { origin, browser, open, poll, openDelayed, settled, control, root } from './resume/harness.mjs';

test('Carousel: after a timer advance, focus entry pauses with a 재생 label, leaving keeps it paused, keyboard Play resumes without a duplicate callback', async () => {
  const { page, errors, close } = await open('carousel', { clock: true, reducedMotion: 'no-preference' });
  try {
    const part = name => page.locator(`[data-krds-component="carousel"][data-krds-part="${name}"]`), play = part('play-pause'), root = part('root');
    const position = () => part('position').textContent().then(text => text.replace(/\s+/g, ' ').trim()), requests = () => page.locator('#requests').textContent();
    await poll(() => play.textContent(), '슬라이드 멈춤', 'resumed autoplay label');
    await page.clock.fastForward(6100);
    await poll(position, '2 / 3', 'timer advance');
    await page.keyboard.press('Tab');
    assert.equal(await play.evaluate(node => node === document.activeElement), true, 'Tab enters the play/pause control');
    await page.clock.runFor(100);
    await poll(() => root.getAttribute('data-krds-state'), 'paused', 'focus entry pauses');
    await poll(() => play.textContent(), '슬라이드 재생', 'play/pause label after focus pause');
    for (let i = 0; i < 6 && await root.evaluate(node => node.contains(document.activeElement)); i++) await page.keyboard.press('Tab');
    assert.equal(await root.evaluate(node => node.contains(document.activeElement)), false, 'focus left the carousel');
    await page.clock.fastForward(6500);
    assert.equal(await position(), '2 / 3', 'leaving does not restart');
    assert.equal(await requests(), '0', 'no passive playback callbacks');
    await play.focus(); await page.keyboard.press('Enter'); await page.clock.runFor(100);
    await poll(() => play.textContent(), '슬라이드 멈춤', 'keyboard Play resumes');
    assert.equal(await requests(), '0', 'no same-intent duplicate callback');
    await page.clock.fastForward(6100);
    await poll(position, '3 / 3', 'position keeps updating after resumed advance');
    await new Promise(done => setTimeout(done, 100));
    assert.equal(await requests(), '0', 'still no same-intent callback after resumed advancement');
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

// KRDS component_04_09 L951: the multiple layout shows two or more whole items; L1232-1234: the rest stay hidden and inert.
test('Carousel: the multiple layout keeps two slides exposed from the first to the last position', async () => {
  const { page, errors, close } = await open('carousel-multiple', { width: 1280 });
  try {
    const exposure = () => page.locator('[data-krds-component="carousel"][data-krds-part="slide"]').evaluateAll(slides => slides.map(slide => !slide.hidden && !slide.inert ? 'on' : slide.hidden && slide.inert ? 'off' : 'partial').join(' '));
    await poll(exposure, 'on on off off', 'first position after resume');
    const next = page.getByRole('button', { name: '다음', exact: true });
    await next.click();
    await poll(exposure, 'off on on off', 'second position');
    await next.click(); await next.click();
    await poll(exposure, 'off off on on', 'last position keeps a partner slide');
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

test('TutorialPanel: the stop action stays available after the running tutorial moves to the next step', async () => {
  const { page, errors, close } = await open('tutorial-panel');
  try {
    const stop = page.getByRole('button', { name: '그만 따라하기', exact: true }), status = () => page.locator('#tutorial-status').textContent();
    assert.equal(await stop.count(), 0, 'no stop action before start');
    await page.getByRole('button', { name: '따라하기 시작', exact: true }).click();
    await poll(status, '진행 중: name', 'start commits the first step');
    await poll(() => stop.count(), 1, 'stop action presented after start');
    await page.locator('[data-krds-component="tutorial-panel"][data-krds-part="step-list"]').getByRole('button', { name: '신청 저장', exact: true }).click();
    await poll(status, '진행 중: save', 'step change');
    await poll(() => stop.count(), 1, 'stop action still presented on the next step');
    await stop.click();
    await poll(status, '중지됨', 'stop');
    await poll(() => page.evaluate(() => document.activeElement?.id), 'tutorial-start', 'focus returns to the start action');
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

const runs = 4;

test('Image: an error that fires before resumption is still recorded, keeping alt and the reserved box', async () => {
  const context = await browser.newContext({ locale: 'ko-KR' }), page = await context.newPage(), errors = [];
  page.on('pageerror', error => errors.push(String(error)));
  try {
    await page.addInitScript(() => addEventListener('error', event => { if (event.target instanceof HTMLImageElement) window.__krdsImageErrorBeforeLoader ??= !window.qwikevents?.events?.has?.('error'); }, true));
    await page.goto(`${origin}/image.html?stall`, { waitUntil: 'load' });
    assert.equal(await page.evaluate(() => window.__krdsImageErrorBeforeLoader), true, 'the native error preceded qwikloader\'s error listener');
    const image = page.locator('img[data-krds-component="image"]').first(), figure = page.locator('figure[data-krds-component="image"]').first();
    await poll(() => image.getAttribute('data-krds-state'), 'error', 'image records the early error');
    await poll(() => figure.getAttribute('data-krds-state'), '', 'the figure wrapper carries no state token (shared DOM contract): the image part records the error');
    assert.equal(await image.getAttribute('alt'), '불러오지 못한 안내 이미지');
    assert.deepEqual([await image.getAttribute('width'), await image.getAttribute('height')], ['320', '180']);
    await poll(() => figure.locator('[data-krds-component="image"][data-krds-part="description"]').textContent(), '이미지를 불러올 수 없습니다.', 'error alternative shown');
    const loaded = page.locator('figure[data-krds-component="image"]').nth(1);
    await poll(() => loaded.locator('img').getAttribute('data-krds-state'), 'loaded', 'second image loaded');
    assert.equal(await loaded.locator('[data-krds-part="description"]').count(), 0, 'no error alternative for a loaded image');
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

for (const [name, text] of [['text-input', '홍길동abcdef'], ['textarea', '안녕하세요 abcdef']]) {
  test(`${name}: text typed immediately after load is kept while handlers are still loading`, async () => {
    for (let run = 0; run < runs; run++) {
      const { page, errors, close } = await openDelayed('fields');
      try {
        await control(page, name).focus();
        await page.keyboard.type(text, { delay: 35 });
        await settled(page);
        assert.equal(await control(page, name).inputValue(), text, `run ${run}: native text survives late handlers`);
        await page.keyboard.type('!');
        await settled(page);
        assert.equal(await control(page, name).inputValue(), `${text}!`, `run ${run}: later typing commits`);
        assert.deepEqual(errors, []);
      } finally { await close(); }
    }
  });
}

test('range-slider: arrow steps taken immediately after load are not rolled back', async () => {
  for (let run = 0; run < runs; run++) {
    const { page, errors, close } = await openDelayed('fields');
    try {
      await control(page, 'range-slider').focus();
      for (let i = 0; i < 6; i++) { await page.keyboard.press('ArrowRight'); await new Promise(done => setTimeout(done, 40)); }
      await settled(page);
      assert.equal(await control(page, 'range-slider').inputValue(), '60', `run ${run}: native steps survive`);
      assert.equal(await page.locator('[data-krds-component="range-slider"][data-krds-part="output"]').textContent(), '60', `run ${run}: committed value`);
      assert.deepEqual(errors, []);
    } finally { await close(); }
  }
});

for (const name of ['checkbox', 'switch']) {
  test(`${name}: rapid toggles immediately after load do not flip back`, async () => {
    for (let run = 0; run < runs; run++) {
      const { page, errors, close } = await openDelayed('fields');
      try {
        for (let i = 0; i < 5; i++) { await control(page, name).click(); await new Promise(done => setTimeout(done, 45)); }
        await settled(page);
        assert.equal(await control(page, name).isChecked(), true, `run ${run}: five toggles end checked`);
        assert.match(await root(page, name).getAttribute('data-krds-state'), /\bchecked\b/, `run ${run}: committed checked state`);
        assert.deepEqual(errors, []);
      } finally { await close(); }
    }
  });
}

test('controlled fields: rejected requests still restore the committed value, also when made before handlers load', async () => {
  const resumed = await open('controlled-fields');
  try {
    const { page } = resumed, input = control(page, 'text-input');
    await input.focus(); await page.keyboard.press('End'); await page.keyboard.type('ab', { delay: 30 });
    await poll(() => page.locator('#controlled-text').textContent(), '가ab', 'accepted edits');
    await page.keyboard.type('1');
    await poll(() => input.inputValue(), '가ab', 'rejected digit restores the committed value');
    await control(page, 'checkbox').click(); await control(page, 'switch').click();
    await poll(() => control(page, 'checkbox').isChecked(), false, 'rejected checkbox restores');
    await poll(() => control(page, 'switch').isChecked(), false, 'rejected switch restores');
    assert.deepEqual(resumed.errors, []);
  } finally { await resumed.close(); }
  const { page, errors, close } = await openDelayed('controlled-fields');
  try {
    await control(page, 'text-input').focus(); await page.keyboard.press('End'); await page.keyboard.type('a1', { delay: 30 });
    await control(page, 'checkbox').click(); await control(page, 'switch').click();
    await settled(page);
    assert.equal(await control(page, 'text-input').inputValue(), '가a', 'early rejected digit restores the committed value');
    assert.equal(await page.locator('#controlled-text').textContent(), '가a');
    assert.equal(await control(page, 'checkbox').isChecked(), false, 'early rejected checkbox restores');
    assert.equal(await control(page, 'switch').isChecked(), false, 'early rejected switch restores');
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

test('fields: form reset still forces the default back after resumed and early edits', async () => {
  const { page, errors, close } = await openDelayed('fields');
  try {
    await control(page, 'text-input').focus(); await page.keyboard.type('초기 입력', { delay: 30 });
    await control(page, 'checkbox').click(); await control(page, 'switch').click();
    await settled(page);
    assert.equal(await control(page, 'text-input').inputValue(), '초기 입력');
    await control(page, 'range-slider').focus(); await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
    await control(page, 'textarea').fill('내용 입력');
    await settled(page);
    await page.locator('#fields-reset').click();
    await settled(page);
    for (const name of ['text-input', 'textarea']) assert.equal(await control(page, name).inputValue(), '', `${name} reset`);
    assert.equal(await control(page, 'range-slider').inputValue(), '0', 'range reset');
    assert.equal(await control(page, 'checkbox').isChecked(), false, 'checkbox reset');
    assert.equal(await control(page, 'switch').isChecked(), false, 'switch reset');
    await control(page, 'text-input').focus(); await page.keyboard.type('다시');
    await control(page, 'checkbox').click();
    await settled(page);
    assert.equal(await control(page, 'text-input').inputValue(), '다시', 'edits after reset are not blocked');
    assert.equal(await control(page, 'checkbox').isChecked(), true, 'toggles after reset are not blocked');
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

test('text-input: IME composition started before handlers load commits the composed text', async () => {
  for (let run = 0; run < 2; run++) {
    const { page, errors, close } = await openDelayed('fields');
    try {
      const cdp = await page.context().newCDPSession(page);
      await control(page, 'text-input').focus();
      await page.keyboard.type('ab');
      for (const text of ['ㅎ', '하', '한']) await cdp.send('Input.imeSetComposition', { text, selectionStart: text.length, selectionEnd: text.length });
      await cdp.send('Input.insertText', { text: '한' });
      await page.keyboard.type('c', { delay: 30 });
      await settled(page);
      assert.equal(await control(page, 'text-input').inputValue(), 'ab한c', `run ${run}: composed text survives`);
      await page.keyboard.type('d');
      await settled(page);
      assert.equal(await control(page, 'text-input').inputValue(), 'ab한cd', `run ${run}: later typing commits`);
      assert.deepEqual(errors, []);
    } finally { await close(); }
  }
});

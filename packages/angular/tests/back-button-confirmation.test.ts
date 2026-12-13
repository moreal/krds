import { TestBed } from '@angular/core/testing';
import { expect, test } from 'vitest';
import { BackButton } from '../src/lib/components/back-button/back-button';

const settle = () => new Promise(resolve => setTimeout(resolve, 50));
const answers: (() => unknown)[] = [() => Promise.reject(new Error('host failed')), () => { throw new Error('host failed'); }, () => false, () => 'yes', () => Promise.resolve(true)];

test('BackButton navigates only when the host confirmation answers true', async () => {
  let call = 0; const requests: unknown[] = [];
  const fixture = TestBed.createComponent(BackButton);
  fixture.componentRef.setInput('canGoBack', true); fixture.componentRef.setInput('dirty', true);
  fixture.componentRef.setInput('requestConfirmation', () => answers[call++]() as boolean | Promise<boolean>);
  fixture.componentInstance.backRequest.subscribe(detail => requests.push(detail));
  fixture.detectChanges(); document.body.append(fixture.nativeElement);
  const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;
  try {
    for (let attempt = 1; attempt < answers.length; attempt++) {
      button.click(); await settle();
      expect(requests, `answer ${attempt} keeps the page`).toEqual([]);
    }
    button.click(); await settle();
    expect(requests).toEqual([{ reason: 'confirmed' }]);
  } finally { fixture.destroy(); (fixture.nativeElement as HTMLElement).remove(); }
});

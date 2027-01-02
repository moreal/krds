import { expect, it } from 'vitest';
import { identifierText, privacyPolicyLabel } from './operator-text.js';

it('writes the KRDS sentence with the institution name', () => {
  expect(identifierText({ institutionName: '한빛구청' })).toBe('이 누리집은 한빛구청에서 운영하는 누리집입니다.');
});

it('writes the legal name of the privacy policy', () => {
  expect(privacyPolicyLabel({})).toBe('개인정보 처리방침');
});

it('keeps the text a page in another language gives', () => {
  expect(identifierText({ institutionName: 'Hanbit District', relationshipText: 'Operated by Hanbit District.' })).toBe('Operated by Hanbit District.');
  expect(privacyPolicyLabel({ label: 'Privacy Policy' })).toBe('Privacy Policy');
});

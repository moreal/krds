import type { IdentifierContract, PrivacyPolicyLink } from './full-catalog.js';

export function identifierText({ institutionName, relationshipText }: Pick<IdentifierContract, 'institutionName' | 'relationshipText'>): string {
  return relationshipText ?? `이 누리집은 ${institutionName}에서 운영하는 누리집입니다.`;
}

export function privacyPolicyLabel({ label }: Pick<PrivacyPolicyLink, 'label'>): string {
  return label ?? '개인정보 처리방침';
}

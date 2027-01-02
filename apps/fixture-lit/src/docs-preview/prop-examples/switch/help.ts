import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-switch
    .label=${'문자로 알림 받기'}
    .name=${'sms'}
    .helpId=${'sms-help'}
  ></krds-switch>
  <p id="sms-help">심사 결과가 나오면 문자를 보냅니다.</p>
`;

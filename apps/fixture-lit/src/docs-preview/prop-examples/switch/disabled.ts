import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-switch
    .label=${'문자로 알림 받기'}
    .name=${'sms'}
    .defaultChecked=${true}
    .disabled=${true}
  ></krds-switch>
`;

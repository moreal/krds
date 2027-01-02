import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-checkbox
    .label=${'개인정보 수집에 동의합니다'}
    .name=${'privacy'}
    .required=${true}
  ></krds-checkbox>
`;

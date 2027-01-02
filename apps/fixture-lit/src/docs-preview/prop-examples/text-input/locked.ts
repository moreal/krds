import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-text-input
    .label=${'신청인 이름'}
    .name=${'applicant'}
    .defaultValue=${'홍길동'}
    .readOnly=${true}
  ></krds-text-input>
`;

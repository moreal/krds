import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-textarea
    .label=${'신청 사유'}
    .name=${'reason'}
    .defaultValue=${'이사한 곳의 주소를 바꾸려고 합니다.'}
    .maxLength=${200}
  ></krds-textarea>
`;

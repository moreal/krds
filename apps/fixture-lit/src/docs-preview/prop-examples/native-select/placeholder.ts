import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-native-select
    .label=${'지역'}
    .name=${'region'}
    .required=${true}
    .options=${[
      { value: '', label: '지역을 고르세요' },
      { value: 'seoul', label: '서울' },
      { value: 'busan', label: '부산' },
      { value: 'jeju', label: '제주' },
    ]}
  ></krds-native-select>
`;

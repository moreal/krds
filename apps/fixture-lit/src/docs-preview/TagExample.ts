import { html } from 'lit';
import { Example } from './Example';

const regions = [
  { id: 'a', label: '서울' },
  { id: 'b', label: '부산' },
  { id: 'c', label: '대구' },
  { id: 'd', label: '인천' },
  { id: 'e', label: '광주' },
];

export class TagExample extends Example {
  static override properties = { ids: { state: true } };
  declare ids: readonly string[];

  constructor() {
    super();
    this.ids = [];
  }

  override render() {
    return html`
      <krds-tag
        mode="toggle"
        .items=${regions}
        .visibleCount=${3}
        .selectedIds=${this.ids}
        @selection-change=${(
          event: CustomEvent<{ ids: readonly string[] }>,
        ) => {
          this.ids = event.detail.ids;
        }}
      ></krds-tag>
      <p role="status">선택 지역: ${
          regions
            .filter(({ id }) => this.ids.includes(id))
            .map(({ label }) => label)
            .join(', ') || '없음'
        }</p>
    `;
  }
}

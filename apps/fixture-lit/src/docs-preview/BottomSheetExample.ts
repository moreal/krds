import { html } from 'lit';
import { Example } from './Example';

export class BottomSheetExample extends Example {
  static override properties = {
    open: { state: true },
    region: { state: true },
  };
  declare open: boolean;
  declare region: string | null;

  constructor() {
    super();
    this.open = true;
    this.region = 'seoul';
  }

  override render() {
    return html`
      <krds-button
        id="sheet-opener"
        variant="secondary"
        size="small"
        aria-haspopup="dialog"
        aria-expanded=${this.open}
        @click=${() => {
          this.open = true;
        }}
        >지역 선택 열기</krds-button
      >
      <krds-bottom-sheet
        title="지역 선택"
        description="예제 지역을 선택하세요"
        return-focus-id="sheet-opener"
        .open=${this.open}
        @open-change=${(event: CustomEvent<{ open: boolean }>) => {
          this.open = event.detail.open;
        }}
      >
        <krds-radio-group
          label="거주 지역"
          name="region"
          .options=${[
            { value: 'seoul', label: '서울' },
            { value: 'busan', label: '부산' },
          ]}
          .value=${this.region}
          @value-change=${(event: CustomEvent<{ value: string | null }>) => {
            this.region = event.detail.value;
          }}
        ></krds-radio-group>
      </krds-bottom-sheet>
      <p role="status">
        선택 지역: ${this.region === 'seoul' ? '서울' : '부산'}
      </p>
    `;
  }
}

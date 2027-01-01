import { html } from 'lit';
import { Example } from './Example';

export class TtsExample extends Example {
  static override properties = { speech: { state: true } };
  declare speech: 'idle' | 'playing' | 'paused';

  constructor() {
    super();
    this.speech = 'idle';
  }

  override render() {
    return html`
      <p role="note">
        로컬 음성 안내 시뮬레이션입니다. 실제 음성이나 외부 음성 서비스를
        사용하지 않습니다.
      </p>
      <krds-tts
        summary="이 페이지는 예제 신청 방법을 안내합니다."
        size="small"
        locale="ko-KR"
        label="음성 안내"
        .state=${this.speech}
        @request=${(event: CustomEvent<{ action: string }>) => {
          this.speech =
            event.detail.action === 'pause'
              ? 'paused'
              : event.detail.action === 'stop'
                ? 'idle'
                : 'playing';
        }}
      ></krds-tts>
    `;
  }
}

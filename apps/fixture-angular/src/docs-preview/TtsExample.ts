import { Component, signal } from '@angular/core';
import { TTS } from '@unofficial-krds/angular/tts';

@Component({
  selector: 'docs-tts-example',
  standalone: true,
  imports: [TTS],
  template: ` <p role="note">
      로컬 음성 안내 시뮬레이션입니다. 실제 음성이나 외부 음성 서비스를 사용하지
      않습니다.
    </p>
    <krds-tts
      summary="이 페이지는 예제 신청 방법을 안내합니다."
      size="small"
      locale="ko-KR"
      label="음성 안내"
      [state]="state()"
      (request)="
        state.set(
          $event.action === 'pause'
            ? 'paused'
            : $event.action === 'stop'
              ? 'idle'
              : 'playing'
        )
      "
    />`,
})
export class TtsExample {
  readonly state = signal<'idle' | 'playing' | 'paused'>('idle');
}

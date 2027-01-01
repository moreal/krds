import { html } from 'lit';
import { Example } from './Example';

export class InPageNavigationExample extends Example {
  static override properties = { activeId: { state: true } };
  declare activeId: string;

  constructor() {
    super();
    this.activeId = 'overview';
  }

  override render() {
    return html`
      <div class="preview-outline">
        <krds-in-page-navigation
          title="이 페이지의 구성"
          narrow-mode="inline"
          .sections=${[
            { id: 'overview', label: '신청 개요' },
            { id: 'requirements', label: '신청 조건' },
          ]}
          .activeId=${this.activeId}
          @active-change=${(event: CustomEvent<{ id: string }>) => {
            this.activeId = event.detail.id;
          }}
        ></krds-in-page-navigation>
        <article>
          <section id="overview" tabindex="-1" style="min-height: 400px">
            <h2>신청 개요</h2>
            <p>예제 신청 서비스의 개요입니다.</p>
          </section>
          <section id="requirements" tabindex="-1" style="min-height: 400px">
            <h2>신청 조건</h2>
            <p>거주 지역과 제출 서류를 확인하세요.</p>
          </section>
        </article>
      </div>
    `;
  }
}

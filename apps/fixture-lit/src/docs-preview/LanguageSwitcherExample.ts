import { html } from 'lit';
import { Example } from './Example';

export class LanguageSwitcherExample extends Example {
  static override properties = { pageLocale: { state: true } };
  declare pageLocale: string;

  constructor() {
    super();
    this.pageLocale = 'ko';
  }

  override render() {
    return html`
      <krds-language-switcher
        .currentLocale=${this.pageLocale}
        .options=${[
          {
            locale: 'ko',
            nativeLabel: '한국어',
            translatedLabel: '한국어',
            href: '#local-ko',
          },
          {
            locale: 'en',
            nativeLabel: 'English',
            translatedLabel: '영어',
            href: '#local-en',
          },
        ]}
        @locale-request=${(event: CustomEvent<{ locale: string }>) => {
          event.preventDefault();
          this.pageLocale = event.detail.locale;
        }}
      ></krds-language-switcher>
      <p lang=${this.pageLocale}>
        ${this.pageLocale === 'ko' ? '한국어 예제' : 'English example'}
      </p>
    `;
  }
}

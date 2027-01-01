<script lang="ts">
  import LanguageSwitcher from '@unofficial-krds/svelte/language-switcher';
  let locale = $state('ko');
</script>

<LanguageSwitcher
  currentLocale={locale}
  options={[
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
  onLocaleRequest={d => (locale = d.locale)}
/>
<p lang={locale}>{locale === 'ko' ? '한국어 예제' : 'English example'}</p>

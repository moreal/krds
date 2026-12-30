---
title: 'Language switcher'
---

# Language switcher {#language-switcher}

**언어 변경** — 서비스를 다른 언어로 바꿔 보게 합니다.

## 사용법 {#usage}

- 서비스를 여러 언어로 제공할 때 표시 언어를 바꾸게 하려고 씁니다.
- `options`가 두 개면 드롭다운 없이 현재 언어가 아닌 다른 언어의 링크 하나만 보여 주고, 세 개 이상이면 드롭다운으로 묶습니다.
- 언어 이름은 그 언어로 적습니다.
- 전체 번역이 아닌 별도의 외국어 서비스로 연결하는 항목은 `separateService`를 `true`로 두어 새 창으로 엽니다.

## 알아 둘 점 {#notes}

- 문서의 `lang`과 번역된 콘텐츠로 바꾸는 일은 앱에서 처리합니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Enter` / `Space` | 드롭다운 버튼에서 누르면 언어 목록을 열거나 닫습니다. |
| `Tab` / `Shift+Tab` | 언어 선택지 사이를 차례로 이동합니다. |
| `Enter` | 초점이 있는 언어로 이동합니다. |
| `Escape` | 언어 목록을 닫고 초점을 드롭다운 버튼으로 돌려놓습니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `open` | `boolean` | — | 언어가 세 개 이상일 때 나오는 드롭다운이 열려 있는지를 직접 제어합니다. `onOpenChange`와 함께 씁니다. |
| `defaultOpen` | `boolean` | `false` | 직접 제어하지 않을 때 드롭다운의 처음 열림 상태입니다. |
| `onOpenChange` | `(detail: OpenChangeDetails) => void` | — | 사용자가 드롭다운을 열거나 닫으려 할 때 불립니다. 바뀔 상태를 `{open}`으로 받습니다. |
| `currentLocale` **필수** | `string` | — | 현재 표시 중인 언어의 로케일입니다. `options`에서 같은 `locale`을 가진 항목을 현재 언어로 표시합니다. |
| `options` **필수** | `readonly LanguageOption[]` | — | 선택할 수 있는 언어 목록입니다. 항목마다 `locale`, 그 언어로 적은 이름 `nativeLabel`, 현재 언어로 옮긴 이름 `translatedLabel`, 이동할 `href`를 넘깁니다. `separateService`가 `true`인 항목은 새 창으로 열고 '(새 창 열림)'을 함께 표시합니다. |
| `onLocaleRequest` | `(detail: {locale: string; href: string}) => void` | — | 넘기면 사용자가 언어를 골랐을 때 링크로 이동하는 대신 이 콜백을 부르고 `{locale, href}`를 넘깁니다. 페이지 이동 없이 앱에서 언어를 바꿀 때 씁니다. 새 창으로 여는 항목에서는 불리지 않습니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface OpenChangeDetails {
    open: boolean;
}

export interface LanguageOption {
    locale: string;
    nativeLabel: string;
    translatedLabel: string;
    href: string;
    separateService?: boolean;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/language-switcher.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `open`, `closed`, `current` |
| `trigger` | `open`, `closed` |
| `globe` | — |
| `current` | — |
| `list` | `open`, `closed` |
| `option` | `current` |
| `external-icon` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_10_01.html)

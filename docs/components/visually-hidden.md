---
title: 'Visually hidden'
---

# Visually hidden {#visually-hidden}

**숨긴 콘텐츠** — 화면에는 보이지 않지만 스크린 리더는 읽는 텍스트를 넣습니다.

## 사용법 {#usage}

- 화면에는 보이지 않지만 화면 낭독기 사용자에게 필요한 설명을 전달할 때 씁니다.
- 체크박스처럼 기본 컨트롤을 숨기고 다른 모양으로 대신 보여 줄 때는 `interactive-overlay` 변형을 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 간단한 이미지 설명이나 요소의 접근 가능한 이름에는 쓰지 않습니다. 대체 텍스트나 `aria-label` 같은 속성을 씁니다.

## 접근성 {#accessibility}

- 초점을 받는 컨트롤에는 `text` 변형을 쓰지 않습니다. 1px로 줄어들어 초점 위치를 볼 수 없게 됩니다.
- 서비스 언어를 바꿀 때 숨긴 텍스트도 함께 번역합니다. 화면에 보이지 않아 놓치기 쉽습니다.

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `lang` | `string` | — | 숨긴 텍스트의 언어입니다. 주변 콘텐츠와 언어가 다를 때 지정합니다. |
| `content` | `string` | — | 화면 낭독기에 전달할 텍스트입니다. |
| `id` | `string` | — | 숨긴 요소의 `id`입니다. 다른 요소가 `aria-describedby`나 `aria-labelledby`로 이 텍스트를 참조할 때 씁니다. |
| `variant` | `'text' \| 'interactive-overlay' \| 'aria-association'` | `"text"` | 숨기는 방식입니다. `text`는 텍스트를 화면에서만 감추고, `interactive-overlay`는 실제 컨트롤을 눈에 보이는 대체 요소 위에 같은 크기로 투명하게 겹치며, `aria-association`은 다른 요소가 `id`로 참조할 텍스트를 둡니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

## 스타일링 {#styling}

`@unofficial-krds/styles/visually-hidden.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `text`, `interactive-overlay`, `focus-visible` |
| `overlay-control` | `interactive-overlay`, `focus-visible` |
| `visible-surrogate` | `focus-visible` |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_11_02.html)

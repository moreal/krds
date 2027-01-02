---
title: 'Identifier'
---

# Identifier {#identifier}

**운영기관 식별자** — 화면 맨 아래에서 서비스를 운영하는 기관을 밝힙니다.

## 사용법 {#usage}

- 서비스 운영을 최종적으로 책임지는 기관을 푸터 맨 아래에서 알릴 때 씁니다.
- 공식 디지털 정부 서비스가 아닌 사이트에서는 쓰지 않습니다.
- `relationshipText`는 '이 누리집은 [운영기관명]에서 운영하는 누리집입니다.' 형식으로 씁니다.

## 알아 둘 점 {#notes}

- React에서는 따로 내보내지 않습니다. 같은 값을 [`PageFrame`](../compatibility/README.md#react-page-frame)의 `institution`으로 넘기며, 정부 서비스가 아니면 컴파일되지 않습니다.

## 접근성 {#accessibility}

- `logo.alt`에는 실제 운영기관의 이름을 넣습니다.

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `institutionName` **필수** | `string` | — | 운영기관의 이름입니다. 화면에는 보이지 않고, 화면 낭독기가 이 구획을 읽을 때 이름으로 씁니다. |
| `logo` **필수** | `LogoData` | — | 운영기관 로고 이미지입니다. `src`와 함께 기관 이름을 가리키는 대체 텍스트 `alt`를 넘깁니다. |
| `relationshipText` **필수** | `string` | — | 이 기관이 서비스를 운영한다는 안내 문구입니다. 기본 문구가 없으므로 직접 넘깁니다. |
| `theme` | `'light' \| 'dark'` | `"light"` | 배경 테마입니다. 밝은 배경은 `light`, 어두운 배경은 `dark`를 씁니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface LogoData {
    src: string;
    alt: string;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/identifier.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `light`, `dark` |
| `logo` | — |
| `text` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_02_02.html)

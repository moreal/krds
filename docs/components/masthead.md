---
title: 'Masthead'
---

# Masthead {#masthead}

**공식 배너** — 이 사이트가 대한민국 공식 전자정부 누리집임을 화면 맨 위에서 알립니다.

## 사용법 {#usage}

- 대한민국 정부의 공식 누리집임을 알리는 배너입니다. 실제 공식 정부 서비스에서만 씁니다.
- 모든 화면의 최상단, 건너뛰기 링크(`SkipLink`) 뒤와 헤더(`Header`) 앞에 둡니다.

## 알아 둘 점 {#notes}

- React에서는 따로 내보내지 않습니다. [`PageFrame`](../compatibility/README.md#react-page-frame)에 `governmentService`를 넘기면 표시합니다.

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `governmentService` **필수** | `boolean` | — | 공식 정부 서비스인지 여부입니다. `true`일 때만 “이 누리집은 대한민국 공식 전자정부 누리집입니다.” 문구를 표시하고, `false`이면 배너를 표시하지 않습니다. 문구는 한국어로 고정되어 있습니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

## 스타일링 {#styling}

`@unofficial-krds/styles/masthead.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | — |
| `text` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_02_01.html)

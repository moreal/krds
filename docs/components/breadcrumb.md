---
title: 'Breadcrumb'
---

# Breadcrumb {#breadcrumb}

**브레드크럼** — 현재 페이지가 사이트 구조에서 어디에 있는지 경로로 보여 줍니다.

## 사용법 {#usage}

- 현재 페이지가 사이트 계층에서 어디에 있는지 보여 주고, 상위 페이지로 돌아갈 수 있게 할 때 씁니다.
- 방문한 순서가 아니라 사이트의 실제 계층을 넘깁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 메인 페이지나 랜딩 페이지처럼 계층의 맨 위에 있는 페이지에는 쓰지 않습니다.
- 계층이 한 단계뿐인 사이트에는 쓰지 않습니다.
- 진행 단계를 나타낼 때는 `StepIndicator`를 씁니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 보이는 링크 사이를 차례로 이동합니다. 링크가 아닌 항목과 줄임표는 건너뜁니다. |
| `Enter` | 초점이 있는 링크의 페이지로 이동합니다. |

## 속성 {#props}

### 상위 페이지로 돌아가게 하기 {#props-parents}

`home`에는 메인 화면을, `items`에는 그 아래 상위 페이지를 순서대로 넣습니다.

### 현재 페이지까지 보여 주기 {#props-current-page}

현재 페이지는 원래 생략됩니다. 보여 주려면 `omitCurrent`를 끄고 `currentItem`에 이름을 넣습니다. 둘은 함께 씁니다.

### 긴 경로 줄이기 {#props-long-path}

경로가 `maxVisible`보다 길면 홈 다음부터 줄임표로 접습니다. 홈도 개수에 들어갑니다.

### 모든 속성 {#all-props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `items` **필수** | `readonly {id: string; label: string; href?: string}[]` | — | 홈과 현재 페이지 사이의 상위 페이지 목록입니다. 이동할 페이지가 없는 단계도 빼지 않고 넣으며, `href`가 없는 항목은 링크가 아닌 텍스트로 표시합니다. |
| `home` **필수** | `LinkData` | — | 항상 첫 항목으로 표시하는 홈 링크입니다. `href`는 서비스의 실제 메인 화면 주소여야 합니다. |
| `currentItem` | `{id: string; label: string}` | — | 현재 페이지입니다. `omitCurrent`가 `false`일 때 마지막 항목으로 표시합니다. |
| `omitCurrent` | `boolean` | `true` | 현재 페이지를 생략하고 바로 위 상위 페이지를 마지막 항목으로 둡니다. `false`로 두면 `currentItem`을 마지막에 링크가 아닌 텍스트로 표시합니다. |
| `maxVisible` | `number` | `4` | 홈과 상위 페이지를 합쳐 한 줄에 보여 줄 항목 수입니다. 경로가 이보다 길면 홈 다음의 항목부터 줄임표로 접습니다. `2`보다 작게 줄일 수 없고, 좁은 화면에서는 값과 상관없이 `2`가 됩니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface LinkData {
    id?: string;
    label: string;
    href: string;
    target?: string;
    rel?: string;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/breadcrumb.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `current`, `collapsed` |
| `list` | — |
| `item` | `current`, `collapsed` |
| `link` | `current` |
| `home` | — |
| `separator` | — |
| `ellipsis` | `collapsed` |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_03_03.html)

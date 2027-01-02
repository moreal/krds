---
title: 'Accordion'
---

# Accordion {#accordion}

**아코디언** — 여러 구역의 내용을 제목만 남기고 접었다 펼칩니다.

## 사용법 {#usage}

- 공간이 부족해 긴 콘텐츠를 한 번에 보여 주기 어렵거나, 사용자가 여러 섹션 중 일부만 필요로 할 때 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 사용자가 대부분 읽어야 하는 중요한 정보에는 쓰지 않습니다.
- 아코디언이나 탭 안에, 또는 그 바깥에 다시 아코디언을 겹쳐 쓰지 않습니다.

## 접근성 {#accessibility}

- 섹션 제목만 훑어도 내용을 짐작할 수 있게 짓습니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 헤더와 펼쳐진 패널 안의 요소를 차례로 이동합니다. |
| `Enter` / `Space` | 초점이 있는 헤더의 패널을 펼치거나 접습니다. 초점은 헤더에 남습니다. |

## 속성 {#props}

### 긴 안내를 접어 두기 {#props-items}

제목만 먼저 보여 주고, 필요한 내용만 펼쳐 읽게 합니다.

### 처음부터 펼쳐 두기 {#props-first-open}

대부분 읽어야 하는 내용은 미리 펼쳐 둡니다.

### 구분선만 남기기 {#props-line}

좌우 여백을 없애 제목을 본문 글줄에 맞춥니다.

### 모든 속성 {#all-props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `items` **필수** | `readonly {id: string; title: string; content: string}[]` | — | 섹션 목록입니다. 항목마다 고유한 `id`, 헤더에 표시할 `title`, 패널에 표시할 `content`를 넣습니다. |
| `variant` | `'default' \| 'line'` | `"default"` | 모양을 고릅니다. `default`는 기본형, `line`은 구분선만 쓰는 라인형입니다. |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | 헤더 제목의 수준(`h2`~`h6`)입니다. 페이지의 다른 제목 구조에 맞춰 고릅니다. |
| `multiple` | `boolean` | `true` | 여러 섹션을 동시에 펼칠 수 있게 합니다. `false`로 두면 한 번에 하나만 펼쳐집니다. |
| `openIds` | `readonly string[] \| readonly [] \| readonly [string]` | — | 펼쳐진 섹션의 `id` 목록입니다. 넘기면 펼침 상태를 직접 제어하며, `onOpenChange`에서 받은 값으로 갱신해야 합니다. |
| `defaultOpenIds` | `readonly string[] \| readonly [] \| readonly [string]` | `[]` | 처음에 펼쳐 둘 섹션의 `id` 목록입니다. 상태를 직접 제어하지 않을 때 씁니다. |
| `onOpenChange` | `(detail: {ids: readonly string[]}) => void \| (detail: {ids: readonly [] \| readonly [string]}) => void` | — | 사용자가 헤더를 눌러 섹션을 펼치거나 접을 때 불립니다. 변경 후 펼쳐져 있어야 할 `ids`를 받습니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

## 스타일링 {#styling}

`@unofficial-krds/styles/accordion.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `open`, `closed` |
| `item` | `open`, `closed` |
| `heading` | — |
| `trigger` | `open`, `closed` |
| `icon` | — |
| `panel` | `open`, `closed` |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_04_07.html)

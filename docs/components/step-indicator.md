---
title: 'Step indicator'
---

# Step indicator {#step-indicator}

**단계 표시기** — 여러 단계로 이루어진 절차에서 현재 위치와 남은 단계를 보여 줍니다.

## 사용법 {#usage}

- 여러 단계로 된 절차에서 사용자가 지나온 단계, 지금 단계, 남은 단계를 보여 줄 때 씁니다.
- 정해진 순서대로만 진행해야 하면 `sequential`을, 단계를 건너뛰거나 자유로운 순서로 오갈 수 있으면 `adaptive`를 씁니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 이동할 수 있는 단계 사이를 차례로 이동합니다. 이동할 수 없는 단계 레이블에는 초점이 가지 않습니다. |
| `Enter` | 초점이 있는 단계로 이동합니다. `onStepRequest`를 넘겼다면 이동하는 대신 그 콜백이 불립니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `steps` **필수** | `readonly {id: string; label: string; status: 'pending' \| 'current' \| 'complete'; href?: string; optional?: boolean}[]` | — | 단계 목록입니다. 각 단계의 `status`로 `pending`, `current`, `complete` 중 하나를 지정합니다. `href`를 주면 `mode`에 따라 그 단계가 링크가 되고, `optional`을 주면 단계 이름 옆에 '선택'을 표시합니다. 3개에서 7개까지 넘길 수 있고, 벗어나면 오류가 납니다. `status`는 진행 상황에 맞춰 직접 갱신합니다. |
| `mode` | `'sequential' \| 'adaptive'` | `"sequential"` | `sequential`은 순서대로 진행하는 절차로, `href`가 있는 완료 단계만 링크가 됩니다. `adaptive`는 `href`가 있는 단계라면 상태와 관계없이 링크가 됩니다. |
| `onStepRequest` | `(detail: {id: string}) => void` | — | 사용자가 링크로 표시된 단계를 누르면 불리고, 그 단계의 `id`를 받습니다. 넘기면 링크의 기본 이동을 막으므로, 단계 이동을 직접 처리할 때만 넘깁니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

## 스타일링 {#styling}

`@unofficial-krds/styles/step-indicator.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `current`, `complete`, `pending`, `blocked` |
| `list` | — |
| `item` | `current`, `complete`, `pending`, `blocked` |
| `number` | `current`, `complete`, `pending`, `blocked` |
| `label` | `current`, `complete`, `pending`, `blocked` |
| `connector` | `current`, `complete`, `pending`, `blocked` |
| `current-indicator` | `current` |
| `complete-indicator` | `complete` |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_07_01.html)

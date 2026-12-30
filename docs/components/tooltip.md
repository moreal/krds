---
title: 'Tooltip'
---

# Tooltip {#tooltip}

**툴팁** — 요소에 마우스를 올리거나 초점을 두면 짧은 설명을 보여 줍니다.

## 사용법 {#usage}

- 텍스트 레이블이 없는 아이콘 버튼에 레이블을 보여 줄 때 씁니다.
- 단어 뜻처럼, 꼭 필요하지는 않지만 도움이 되는 짧은 추가 정보를 정보 아이콘 옆에 제공할 때 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 링크나 버튼 같은 대화형 요소를 넣어야 하면 `ContextualHelp`를 씁니다.
- 150자 안팎을 넘는 긴 설명에는 쓰지 않습니다. 내용과 맥락에 따라 `ContextualHelp`, `HelpPanel`, 별도 도움말 페이지를 씁니다.

## 접근성 {#accessibility}

- 화면에 트리거가 여럿이면 이름이 서로 겹치지 않게 합니다.
- 터치 사용자는 마우스를 올릴 수 없으므로 트리거의 아이콘이나 레이블만으로도 의미가 통해야 합니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 트리거에 초점이 가면 툴팁이 열리고, 초점이 벗어나면 닫힙니다. 팝업 자체는 초점을 받지 않습니다. |
| `Esc` | 툴팁을 닫고 초점을 트리거로 옮깁니다. 초점이 트리거를 벗어났다가 다시 들어올 때까지 툴팁은 다시 열리지 않습니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `open` | `boolean` | — | 툴팁이 열려 있는지 여부입니다. 지정하면 열림 상태를 직접 관리하는 제어 방식이 됩니다. `onOpenChange`에서 받은 값으로 갱신해야 합니다. |
| `defaultOpen` | `boolean` | `false` | 처음에 열어 둘지 정합니다. 처음 한 번만 읽습니다. |
| `onOpenChange` | `(detail: OpenChangeDetails) => void` | — | 마우스를 올리거나 초점을 주거나 `Esc`를 누르는 등 사용자 동작으로 열림 상태가 바뀌려 할 때 불리며 새 상태를 `open`으로 받습니다. |
| `text` **필수** | `string` | — | 툴팁에 표시할 텍스트입니다. 비워 둘 수 없습니다. `label` 관계에서는 이 텍스트가 트리거 버튼의 이름이 됩니다. |
| `relationship` | `'description' \| 'label'` | `"description"` | 텍스트와 트리거의 관계입니다. `description`은 트리거의 보충 설명으로, `label`은 트리거의 이름으로 연결합니다. |
| `triggerLabel` | `string` | — | 트리거 버튼의 접근 가능한 이름입니다. `label` 관계에서는 `text`가 대신 이름이 됩니다. |
| `triggerId` **필수** | `string` | — | 트리거 버튼의 `id`입니다. |
| `textId` **필수** | `string` | — | 툴팁 텍스트 요소의 `id`입니다. 트리거가 이 `id`를 `aria-describedby` 또는 `aria-labelledby`로 참조합니다. |
| `placement` | `HelpPlacement` | — | 팝업을 트리거의 어느 쪽에 둘지 정합니다. `top-start`, `top`, `top-end`, `bottom-start`, `bottom`, `bottom-end` 중 하나입니다. |
| `fallbackFocusId` | `string` | — | `Esc`로 툴팁을 닫을 때 트리거가 사라졌거나 쓸 수 없으면 대신 초점을 받을 요소의 `id`입니다. |
| `touchToggle` | `boolean` | — | `true`로 두면 터치 화면에서 트리거를 눌러 툴팁을 열고 닫을 수 있습니다. 바깥을 누르면 닫힙니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface OpenChangeDetails {
    open: boolean;
}

export type HelpPlacement = 'top-start' | 'top' | 'top-end' | 'bottom-start' | 'bottom' | 'bottom-end';
```

## 스타일링 {#styling}

`@unofficial-krds/styles/tooltip.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `open`, `closed`, `suppressed`, `top-start`, `top`, `top-end`, `bottom-start`, `bottom`, `bottom-end` |
| `trigger` | `open`, `closed`, `suppressed` |
| `popup` | `open`, `closed`, `suppressed`, `top-start`, `top`, `top-end`, `bottom-start`, `bottom`, `bottom-end` |
| `icon` | — |
| `text` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_08_05.html)

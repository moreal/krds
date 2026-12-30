---
title: 'Contextual help'
---

# Contextual help {#contextual-help}

**맥락적 도움말** — 입력 항목이나 용어 옆에서 짧은 도움말을 눌러 볼 수 있게 합니다.

## 사용법 {#usage}

- 필드나 레이블 옆에서, 알면 도움이 되는 부가 설명을 사용자가 원할 때 펼쳐 보여 줄 때 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 아이콘만 있는 컨트롤의 이름을 알려 줄 때는 `Tooltip`을 씁니다.
- 작업을 마치는 데 꼭 필요한 정보는 숨기지 않고 본문에 적습니다.

## 접근성 {#accessibility}

- `triggerLabel`은 버튼마다 고유하게 씁니다. '도움말'처럼 같은 이름을 반복하지 않습니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Enter` / `Space` | 아이콘 버튼에 초점이 있을 때 팝오버를 열거나 닫습니다. |
| `Tab` | 팝오버 안의 링크와 닫기 버튼을 차례로 이동하고, 끝에서는 팝오버 밖으로 나갑니다. |
| `Esc` | 팝오버를 닫고 아이콘 버튼으로 초점을 돌려줍니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `open` | `boolean` | — | 팝오버의 열림 상태를 직접 제어할 때 넘깁니다. 넘기면 `onOpenChange`에서 받은 값으로 갱신해야 합니다. |
| `defaultOpen` | `boolean` | `false` | 직접 제어하지 않을 때의 초기 열림 상태입니다. |
| `onOpenChange` | `(detail: OpenChangeDetails) => void` | — | 사용자가 팝오버를 열거나 닫으려 할 때 불리며 `{open}`을 받습니다. |
| `title` **필수** | `string` | — | 팝오버 제목입니다. |
| `content` **필수** | `string` | — | 팝오버 본문입니다. 짧은 단락으로 씁니다. |
| `variant` | `'information' \| 'help'` | — | 버튼 아이콘의 종류입니다. `information`은 정보(i) 아이콘, `help`는 물음표(?) 아이콘을 씁니다. |
| `placement` | `HelpPlacement` | `"bottom-start"` | 버튼을 기준으로 팝오버가 열리는 위치입니다. 위아래와 시작, 가운데, 끝 정렬을 조합한 여섯 가지 가운데 고릅니다. |
| `triggerLabel` **필수** | `string` | — | 아이콘 버튼의 접근 가능한 이름입니다. 무엇에 대한 도움말인지 드러나게 쓰고, 페이지 안에서 겹치지 않게 합니다. |
| `relatedId` | `string` | — | 이 도움말이 설명하는 필드나 레이블의 `id`입니다. 넘기면 화면 낭독기가 버튼 이름 뒤에 그 요소의 텍스트를 부가 설명으로 읽습니다. |
| `fallbackFocusId` | `string` | — | 닫힐 때 버튼이 사라지고 없으면 대신 초점을 받을 요소의 `id`입니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface OpenChangeDetails {
    open: boolean;
}

export type HelpPlacement = 'top-start' | 'top' | 'top-end' | 'bottom-start' | 'bottom' | 'bottom-end';
```

## 스타일링 {#styling}

`@unofficial-krds/styles/contextual-help.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `open`, `closed`, `top-start`, `top`, `top-end`, `bottom-start`, `bottom`, `bottom-end` |
| `trigger` | `open`, `closed` |
| `icon` | — |
| `popover` | `open`, `closed`, `top-start`, `top`, `top-end`, `bottom-start`, `bottom`, `bottom-end` |
| `title` | — |
| `body` | — |
| `close` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_08_03.html)

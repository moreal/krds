---
title: 'Bottom sheet'
---

# Bottom sheet {#bottom-sheet}

**바텀시트** — 화면 아래에서 올라오는 패널에 보조 내용이나 선택지를 담습니다.

## 사용법 {#usage}

- 현재 화면을 유지한 채 부가 정보나 세부 옵션을 잠깐 보여 주고 선택을 받을 때 씁니다.
- 닫기는 취소와 같습니다. 시트를 닫으면 확정하지 않은 선택은 버려져야 합니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 항상 보여야 하는 정보나 도구에는 쓰지 않습니다.
- 오래 읽어야 하는 정책 문서나 서비스 이용 절차의 한 단계처럼 오래 머무는 내용에는 쓰지 않습니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 시트 안의 요소 사이를 이동합니다. 열려 있는 동안 초점은 시트 밖으로 나가지 않습니다. |
| `Escape` | 선택을 취소하고 시트를 닫습니다. |
| `Enter` / `Space` | 초점이 있는 닫기 버튼이나 핸들을 눌러 시트를 닫습니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `open` | `boolean` | — | 시트가 열려 있는지를 직접 제어합니다. 넘기면 `onOpenChange`에서 받은 값으로 갱신해야 합니다. |
| `defaultOpen` | `boolean` | `false` | 처음에 열어 둘지 정합니다. 상태를 직접 제어하지 않을 때 씁니다. |
| `onOpenChange` | `(detail: OpenChangeDetails & {reason: 'close' \| 'escape' \| 'outside' \| 'drag'}) => void` | — | 사용자가 시트를 닫으려 할 때 불립니다. 바뀔 `open` 값과 `reason`을 받습니다. `reason`은 닫기 버튼이나 핸들을 누르면 `close`, `Escape`는 `escape`, 바깥을 누르면 `outside`, 아래로 끌면 `drag`입니다. |
| `title` **필수** | `string` | — | 시트의 제목입니다. 대화상자의 접근 가능한 이름으로도 쓰입니다. |
| `description` | `string` | — | 제목 아래에 표시하는 짧은 설명입니다. |
| `onCancel` | `() => void` | — | 사용자가 닫기 버튼, 핸들, `Escape`, 바깥 누르기, 끌기로 시트를 닫을 때 불립니다. 여기서 고르던 값을 원래대로 되돌립니다. |
| `initialFocusId` | `string` | — | 시트가 열릴 때 처음 초점을 둘 요소의 `id`입니다. 시트 안의 첫 번째 조작 요소만 지정할 수 있으며, 지정하지 않으면 시트 자체가 초점을 받습니다. |
| `returnFocusId` | `string` | — | 시트가 닫힌 뒤 시트를 연 요소로 초점을 돌려보낼 수 없을 때 대신 초점을 받을 요소의 `id`입니다. |
| `dismissOnOutside` | `boolean` | `false` | `true`로 두면 시트 바깥을 눌러도 닫힙니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface OpenChangeDetails {
    open: boolean;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/bottom-sheet.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `open`, `closed`, `dragging` |
| `handle` | `dragging` |
| `header` | — |
| `title` | — |
| `body` | — |
| `actions` | — |
| `close` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_12_03.html)

---
title: 'Snackbar'
---

# Snackbar {#snackbar}

**스낵바** — 동작 결과를 알리면서 되돌리기 같은 후속 동작을 함께 제공합니다.

## 사용법 {#usage}

- 사용자 행동의 결과를 짧게 알리면서 되돌리기, 재시도, 목록으로 이동처럼 바로 할 수 있는 조치를 함께 줄 때 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 중요하거나 긴급한 메시지에는 `CriticalAlert`나 `Modal`을 씁니다.
- 한 문장보다 긴 설명이 필요하면 `Modal`을 씁니다.

## 알아 둘 점 {#notes}

- 한 번에 메시지 하나만 보여 줍니다. 여러 메시지의 순서와 대기열은 직접 관리합니다.

## 접근성 {#accessibility}

- 아이콘과 색만으로 의미를 전하지 말고 `title`과 `text`에 결과를 분명히 적습니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 동작과 닫기 버튼 사이를 이동합니다. |
| `Enter` / `Space` | 초점이 있는 버튼 동작이나 닫기 버튼을 실행합니다. |
| `Enter` | 링크 동작에 초점이 있으면 링크 목적지로 이동합니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `message` **필수** | `SnackbarMessage \| null` | — | 지금 보여 줄 메시지입니다. `id`, `title`, `text`가 필요하고 `icon`, `error`, `actionPending`을 더할 수 있습니다. `actionPending`이 `true`인 동안에는 버튼 동작을 누를 수 없습니다. `null`이면 스낵바를 표시하지 않습니다. 같은 `id`로 내용을 바꾸면 표시 중인 메시지를 갱신하고, `id`를 바꾸면 새 메시지로 교체합니다. |
| `onDismiss` **필수** | `(detail: {id: string; reason: 'close' \| 'timeout'; generation: number}) => void` | — | 사용자가 닫기 버튼을 누르거나 표시 시간이 끝나면 불립니다. 메시지 `id`, `generation`, 그리고 `reason`으로 `close` 또는 `timeout`을 받습니다. 여기서 `message`를 `null`이나 다음 메시지로 바꿔야 실제로 닫힙니다. |
| `durationMs` | `number \| null` | `null` | 자동으로 닫기를 요청할 때까지의 시간(밀리초)입니다. `null`이면 타이머 없이 사용자가 닫을 때까지 남습니다. 숫자를 넘길 때는 0보다 큰 유한한 값이어야 합니다. 스낵바에 포인터나 초점이 있는 동안에는 시간이 멈춥니다. |
| `fallbackFocusId` | `string` | — | 스낵바 안에 초점이 있는 채로 닫혔는데 원래 초점이 있던 요소를 쓸 수 없을 때, 대신 초점을 받을 요소의 `id`입니다. |
| `action` | `Extract<SnackbarAction, {kind: 'link'}> \| SnackbarAction` | — | 메시지 뒤에 두는 텍스트 동작 하나입니다. `kind`가 `button`이면 버튼으로, `link`이면 `href`를 가진 실제 링크로 표시합니다. |
| `onAction` | `(detail: {id: string; generation: number; actionId: string}) => void` | — | 버튼 동작을 누를 때마다 한 번 불립니다. `action`의 `kind`가 `button`이면 필수입니다. 메시지 `id`, `generation`, 동작의 `actionId`를 받습니다. 동작을 눌러도 스낵바는 저절로 닫히지 않습니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface SnackbarMessage {
    id: string;
    title: string;
    text: string;
    icon?: string;
    error?: string;
    actionPending?: boolean;
}

export type SnackbarAction = {
    kind: 'button';
    id: string;
    label: string;
} | {
    kind: 'link';
    id: string;
    label: string;
    href: string;
    target?: string;
    rel?: string;
};
```

## 스타일링 {#styling}

`@unofficial-krds/styles/snackbar.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `open`, `closed`, `action-pending`, `error` |
| `icon` | — |
| `title` | — |
| `message` | `error` |
| `action` | `action-pending`, `error` |
| `close` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_12_06.html)

---
title: 'Toast'
---

# Toast {#toast}

**토스트** — 방금 한 동작의 결과를 잠시 띄워 알립니다.

## 사용법 {#usage}

- 저장 완료, 파일 업로드 실패처럼 사용자 행동의 결과를 한 줄로 잠깐 알릴 때 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 중요하거나 긴급한 메시지에는 `CriticalAlert`나 `Modal`을 씁니다.
- 버튼 같은 추가 행동을 함께 줘야 하면 `Snackbar`를 씁니다.
- 한 줄을 넘는 긴 설명이 필요하면 `Modal`을 씁니다.

## 알아 둘 점 {#notes}

- 한 번에 메시지 하나만 보여 줍니다. 여러 메시지의 순서와 대기열은 직접 관리합니다.

## 접근성 {#accessibility}

- 토스트는 곧 사라지므로, 같은 결과를 나중에도 확인할 수 있는 상태 표시나 이력을 화면에 따로 두고 그 요소의 `id`를 `persistentResultId`로 넘깁니다.

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `message` **필수** | `ToastMessage \| null` | — | 지금 보여 줄 메시지입니다. `id`, `text`, `tone`(`information` 또는 `warning`)과, 같은 결과를 계속 확인할 수 있는 화면 요소를 가리키는 `persistentResultId`를 담습니다. `null`이면 토스트를 표시하지 않습니다. `id`가 바뀌면 새 메시지로 즉시 교체합니다. |
| `durationMs` | `number` | `3000`, `warning`은 `4000` | 메시지를 보여 주는 시간(밀리초)입니다. 사용자가 충분히 읽을 수 있도록 더 길게 지정할 수 있습니다. 0보다 커야 합니다. |
| `onDismiss` **필수** | `(detail: {id: string; reason: 'timeout'; generation: number}) => void` | — | 표시 시간이 끝났을 때 한 번 불립니다. 메시지의 `id`, `reason`(`timeout`), 표시 회차를 구분하는 `generation`을 받습니다. 토스트는 스스로 사라지지 않으므로 여기서 `message`를 `null`이나 다음 메시지로 바꿉니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface ToastMessage {
    id: string;
    text: string;
    tone: 'information' | 'warning';
    persistentResultId: string;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/toast.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `information`, `warning`, `open`, `closed` |
| `message` | `information`, `warning`, `open`, `closed` |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_12_05.html)

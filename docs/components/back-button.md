---
title: 'Back button'
---

# Back button {#back-button}

**뒤로가기 버튼** — 이전 화면으로 돌아가게 합니다.

## 사용법 {#usage}

- 이전 화면이나 상위 화면으로 돌아가는 버튼이 필요할 때 씁니다. 상단 바 왼쪽, 화면 제목 옆에 둡니다.
- 작성 중인 내용이 사라질 수 있으면 `dirty`와 `requestConfirmation`으로 이동 전에 반드시 경고합니다.
- 브라우저나 기기의 뒤로가기와 같은 결과가 되도록 맞춥니다.

## 접근성 {#accessibility}

- 이동한 뒤 새 화면의 어디에 초점을 둘지는 화면 이동을 처리하는 쪽에서 정합니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Enter` / `Space` | 뒤로가기를 요청합니다. 저장하지 않은 입력이 있으면 먼저 확인을 받습니다. 링크로 표시될 때는 `Enter`만 동작합니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `label` | `string` | `"뒤로가기"` | 버튼의 이름입니다. |
| `canGoBack` **필수** | `boolean` | — | 돌아갈 앱 내 이전 화면이 있는지 알려 줍니다. `false`이면 버튼 대신 `fallbackHref`로 가는 링크를 표시하고, `fallbackHref`도 없으면 버튼을 비활성화합니다. |
| `fallbackHref` | `string` | — | 돌아갈 이전 화면이 없을 때 이동할 상위 화면의 주소입니다. `canGoBack`이 `false`일 때만 쓰입니다. |
| `onBackRequest` **필수** | `(detail: {reason: 'activate' \| 'confirmed'}) => void` | — | 뒤로 가야 할 때 한 번 불립니다. 여기서 실제 화면 이동을 처리합니다. `reason`은 바로 누른 경우 `activate`, 확인을 거친 경우 `confirmed`입니다. `fallbackHref` 링크로 표시될 때는 확인을 거친 경우에만 불립니다. |
| `dirty` | `boolean` | `false` | 저장하지 않은 입력이 있는지 알려 줍니다. `true`이면 이동하기 전에 `requestConfirmation`으로 확인을 받습니다. 한글처럼 조합 중인 입력도 포함해 계산합니다. |
| `requestConfirmation` | `() => boolean \| Promise<boolean>` | — | `dirty`일 때 버튼을 누르면 불립니다. 확인 창을 띄운 뒤 계속 진행하려면 `true`, 머물려면 `false`를 돌려줍니다. `Promise`도 돌려줄 수 있습니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

## 스타일링 {#styling}

`@unofficial-krds/styles/back-button.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `disabled`, `pending-confirmation` |
| `icon` | — |
| `label` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_12_02.html)

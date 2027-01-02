---
title: 'Badge'
---

# Badge {#badge}

**배지** — 항목의 상태나 개수를 작은 표시로 알립니다.

## 사용법 {#usage}

- 새 콘텐츠나 읽지 않은 알림을 알리거나, '접수 중', '마감됨'처럼 항목의 상태를 짧게 표시할 때 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 누를 수 있는 요소로 쓰지 않습니다. 선택하거나 지울 수 있어야 하면 `Tag`를 씁니다.

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `numeric` | `boolean` | `false` | 레이블이 개수 같은 숫자일 때 켜면 숫자에 맞는 모양으로 표시합니다. 숫자를 자동으로 세지는 않으므로 표시할 값은 `label`에 숫자나 `99+`처럼 넘깁니다. |
| `label` **필수** | `string \| number` | — | 배지에 표시할 텍스트입니다. 항상 보입니다. 줄바꿈되지 않으므로 짧게 씁니다. |
| `appearance` | `'outline' \| 'filled' \| 'pastel'` | `"outline"` | 컨테이너 모양입니다. `outline`은 윤곽선, `filled`는 채운 배경, `pastel`은 옅은 배경입니다. |
| `tone` | `'secondary' \| 'gray' \| 'point' \| 'danger' \| 'warning' \| 'success' \| 'information' \| 'disabled'` | `"secondary"` | 색으로 전달할 의미입니다. 위험에는 `danger`, 경고에는 `warning`처럼 일반적인 색 의미에 맞춰 고릅니다. `disabled`는 표시용 색일 뿐 무언가를 비활성화하지 않습니다. |
| `size` | `Size` | `"medium"` | 크기입니다. `small`, `medium`, `large` 중에서 고릅니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export type Size = 'small' | 'medium' | 'large';
```

## 스타일링 {#styling}

`@unofficial-krds/styles/badge.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `outline`, `filled`, `pastel`, `numeric`, `secondary`, `gray`, `point`, `danger`, `warning`, `success`, `information`, `disabled`, `small`, `medium`, `large` |
| `label` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_04_06.html)

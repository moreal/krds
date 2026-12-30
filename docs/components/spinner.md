---
title: 'Spinner'
---

# Spinner {#spinner}

**스피너** — 처리가 진행 중임을 알립니다.

## 사용법 {#usage}

- 페이지나 영역 전체가 새로 로딩될 때, 또는 버튼이나 검색 필드 같은 일부 요소에서 처리가 진행 중일 때 대기 상태를 알리는 데 씁니다.
- 진행률을 계산할 수 있으면(파일 업로드, 다운로드 등) `value`를 주어 확정형으로, 걸리는 시간을 알 수 없으면 `value` 없이 불확정형으로 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 늘 1초 안에 끝나는 작업에는 쓰지 않습니다.

## 접근성 {#accessibility}

- 로딩 중인 콘텐츠 영역에는 직접 `aria-busy`를 붙여 아직 준비되지 않았음을 알립니다.

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `pending` **필수** | `boolean` | — | `true`인 동안 스피너와 `label`을 보여 줍니다. `false`로 바꾸면 스피너를 숨기고 `completionMessage`를 알립니다. |
| `value` | `number` | — | 0에서 100 사이의 진행률입니다. 주면 그만큼 시계 방향으로 채워지는 확정형이 되고, 생략하면 계속 회전하는 불확정형이 됩니다. 진행 상황에 맞춰 직접 갱신하며, 범위를 벗어나면 오류가 납니다. |
| `label` **필수** | `string` | — | 로딩 중에 표시하고 화면 낭독기에 알리는 문구입니다. 무엇을 기다리는지 적습니다. |
| `completionMessage` **필수** | `string` | — | 로딩이 끝났을 때 화면 낭독기에 알리는 문구입니다. |
| `size` | `Size` | `"medium"` | 스피너 크기입니다. `small`, `medium`, `large` 가운데 고릅니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export type Size = 'small' | 'medium' | 'large';
```

## 스타일링 {#styling}

`@unofficial-krds/styles/spinner.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `pending`, `complete`, `determinate`, `indeterminate` |
| `track` | `pending`, `complete`, `determinate`, `indeterminate` |
| `indicator` | `pending`, `complete`, `determinate`, `indeterminate` |
| `label` | `pending`, `complete` |
| `status` | `pending`, `complete` |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_07_02.html)

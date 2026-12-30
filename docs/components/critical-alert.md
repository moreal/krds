---
title: 'Critical alerts'
---

# Critical alerts {#critical-alerts}

**긴급 공지** — 모든 사용자가 반드시 알아야 하는 긴급한 내용을 화면 상단에 알립니다.

## 사용법 {#usage}

- 재난·재해, 갑작스러운 서비스 장애, 예정된 이용 중단처럼 대부분의 사용자가 지금 알아야 하는 정보를 전할 때 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 홍보 콘텐츠나 일반 공지를 알리거나 강조하는 데에는 쓰지 않습니다.
- 폼 입력값 검사 결과나 완료 안내 같은 피드백 메시지에는 쓰지 않습니다.

## 알아 둘 점 {#notes}

- 닫기 버튼이 없습니다. 게시를 끝내려면 컴포넌트를 렌더링하지 않습니다.

## 접근성 {#accessibility}

- `details.destinationTitle`에는 목적지 문서의 제목을 넘깁니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 상세 링크로 이동합니다. |
| `Enter` | 초점이 있는 상세 링크로 이동합니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `urgency` **필수** | `'high' \| 'medium' \| 'low'` | — | 긴급도입니다. `high`는 재난·재해나 예고 없는 장애, `medium`은 이용 중단 사전 예고, `low`는 이용에 큰 영향은 없지만 알아야 하는 상황에 씁니다. 긴급도에 따라 레이블의 강조 색이 달라집니다. |
| `label` **필수** | `string` | — | 긴급도를 알려 주는 보이는 레이블입니다. 색 없이도 공지의 종류를 구분할 수 있게 합니다. |
| `message` **필수** | `string` | — | 공지 내용입니다. 두 줄을 넘으면 줄임표로 잘리므로 짧게 씁니다. |
| `details` | `LinkData & {destinationTitle: string}` | — | 공지와 직접 관련된 상세 화면으로 가는 링크입니다. `href`, `label`과 함께 목적지 문서 제목인 `destinationTitle`을 넘깁니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface LinkData {
    id?: string;
    label: string;
    href: string;
    target?: string;
    rel?: string;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/critical-alert.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `high`, `medium`, `low` |
| `label` | `high`, `medium`, `low` |
| `message` | — |
| `link` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_04_02.html)

---
title: 'Coach mark'
---

# Coach mark {#coach-mark}

**코치마크** — 화면의 특정 요소를 짚어 가며 새 기능이나 사용법을 안내합니다.

## 사용법 {#usage}

- 과업의 단계를 순서대로 따라 하게 안내하거나, 화면에서 쓸 수 있는 기능을 훑어 보여 줄 때 씁니다.
- 사용자가 시작 버튼을 눌렀을 때만 실행합니다. 페이지를 열자마자 자동으로 띄우지 않습니다.

## 접근성 {#accessibility}

- `boundaries`에 넘기는 요소는 실제 대상 바로 뒤에 둡니다. 그래야 화면 낭독기가 대상 다음에 안내를 읽습니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 강조된 대상과 팝오버 안의 버튼을 읽는 순서대로 이동합니다. |
| `Enter` / `Space` | 초점이 있는 그만보기, 이전, 다음 버튼을 실행합니다. |
| `Esc` | 안내를 중단하고 시작 버튼으로 초점을 돌려줍니다. 한글 조합 중에는 동작하지 않습니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `open` | `boolean` | — | 코치마크 표시 여부를 직접 제어할 때 넘깁니다. |
| `defaultOpen` | `boolean` | `false` | 직접 제어하지 않을 때의 초기 표시 여부입니다. |
| `onOpenChange` | `(detail: OpenChangeDetails) => void` | — | 사용자가 그만보기나 `Esc`로 중단하거나 마지막 단계를 마쳐 코치마크가 닫히려 할 때 불리며 `{open}`을 받습니다. |
| `onStop` | `(detail: TutorialStopDetails) => void` | — | 따라하기 패널과 함께 쓸 때 넘깁니다. 안내가 중단되거나 끝나면 불리며 `reason`(`stop`, `finish` 등)과, 돌아갈 패널 정보를 담은 `returnTo`를 받습니다. 넘기면 코치마크가 스스로 닫히거나 초점을 돌려주지 않으므로, 받은 뒤 `open`을 직접 `false`로 바꿉니다. |
| `onTargetAction` | `(detail: CoachMarkTargetActionDetails) => boolean \| Promise<boolean>` | — | `requiresAction` 단계의 대상을 사용자가 실제로 조작한 뒤 불리며 `{stepId, targetId}`를 받습니다. `true`(또는 `true`로 끝나는 `Promise`)를 돌려줄 때만 다음 단계로 넘어갑니다. |
| `steps` **필수** | `NonEmptyList<PassiveCoachMarkStep> \| NonEmptyList<CoachMarkStep>` | — | 안내 단계 목록입니다. 각 단계는 `id`, 강조할 요소의 `targetId`, `title`, `instruction`을 가지며, `requiresAction`을 `true`로 두면 사용자가 대상을 조작해야 넘어갑니다. 대상 요소를 찾지 못하면 이전과 다음 버튼이 막힙니다. |
| `boundaries` **필수** | `readonly CoachMarkBoundary[]` | — | 단계의 대상마다 팝오버를 넣을 자리를 알려 주는 목록입니다. `targetId`와, 그 대상 바로 뒤에 둔 빈 요소의 `id`인 `insertionBoundaryId`를 짝지어 넘깁니다. |
| `stepId` | `string` | — | 현재 단계를 직접 제어할 때 넘기는 단계 `id`입니다. |
| `defaultStepId` | `string` | `steps`의 첫 단계 | 직접 제어하지 않을 때 처음 보여 줄 단계의 `id`입니다. |
| `onStepChange` | `(detail: {id: string; reason: 'previous' \| 'next' \| 'target-action'}) => void` | — | 단계가 바뀌려 할 때 불리며 `{id, reason}`을 받습니다. `reason`은 `previous`, `next`, `target-action` 가운데 하나입니다. |
| `startActionId` **필수** | `string` | — | 따라하기를 시작하는 버튼의 `id`입니다. 사용자가 코치마크를 닫으면 이 버튼으로 초점을 돌려줍니다. |
| `fallbackFocusId` | `string` | — | 시작 버튼이 사라졌거나 쓸 수 없을 때 대신 초점을 받을 요소의 `id`입니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface OpenChangeDetails {
    open: boolean;
}

export interface TutorialStopDetails {
    reason: 'stop' | 'finish' | 'target-removed' | 'route-change';
    running: false;
    returnTo: {
        panel: 'tutorial';
        open: true;
        startActionId: string;
    };
}

export interface CoachMarkTargetActionDetails {
    stepId: string;
    targetId: string;
}

export type NonEmptyList<T> = readonly [
    T,
    ...T[]
];

export interface PassiveCoachMarkStep extends CoachMarkStep {
    requiresAction?: false;
}

/** The host registers a native insertion location immediately after the real target. */
export interface CoachMarkBoundary {
    targetId: string;
    insertionBoundaryId: string;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/coach-mark.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `open`, `closed`, `current-step`, `waiting`, `missing-target` |
| `spotlight` | `open`, `closed`, `current-step` |
| `popover` | `open`, `closed`, `current-step`, `waiting`, `missing-target` |
| `title` | — |
| `instruction` | — |
| `position` | `current-step` |
| `actions` | — |
| `stop` | — |
| `previous` | `current-step` |
| `next` | `current-step` |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_08_04.html)

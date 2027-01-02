# 프레임워크 호환성 {#framework-compatibility}

프레임워크마다 패키지가 따로 있습니다. 앱에는 피어 의존성 범위 안의 프레임워크가 있어야 합니다. 패키지는 아직 npm에 게시하지 않았으므로 [설치하기](../getting-started/installation)를 따라 설치합니다.

| 프레임워크 | 패키지 | 피어 의존성 | 테스트한 버전 |
| --- | --- | --- | --- |
| React | `@unofficial-krds/react@0.1.0` | `react@^19.3.1`<br>`react-dom@^19.3.1` | `react@19.3.1`<br>`react-dom@19.3.1` |
| SolidJS | `@unofficial-krds/solid@0.1.0` | `@solidjs/web@^2.0.4`<br>`solid-js@^2.0.4` | `@solidjs/web@2.0.4`<br>`solid-js@2.0.4` |
| Svelte | `@unofficial-krds/svelte@0.1.0` | `svelte@^5.57.3` | `svelte@5.57.3` |
| Vue | `@unofficial-krds/vue@0.1.0` | `vue@^3.5.44` | `vue@3.5.44` |
| Lit | `@unofficial-krds/lit@0.1.0` | `lit@^3.3.3` | `lit@3.3.3` |
| Qwik | `@unofficial-krds/qwik@0.1.0` | `@builder.io/qwik@^1.20.3` | `@builder.io/qwik@1.20.3` |
| Angular | `@unofficial-krds/angular@0.1.0` | `@angular/common@^22.2.4`<br>`@angular/core@^22.2.4`<br>`@angular/forms@^22.2.4` | `@angular/common@22.2.4`<br>`@angular/core@22.2.4`<br>`@angular/forms@22.2.4` |

## 프레임워크별 콘텐츠와 이벤트 {#native-content-and-event-transport}

속성 이름은 모든 프레임워크가 같습니다. 컴포넌트를 가져오는 형태, 콘텐츠를 넣는 방법, 콜백을 받는 방법은 프레임워크를 따릅니다. 아래 표는 [Modal](../components/modal)을 예로 듭니다.

| 프레임워크 | 가져오기 | 본문 | 동작 버튼 | 열림 변경 |
| --- | --- | --- | --- | --- |
| React | `import { Modal } from '@unofficial-krds/react/modal'` | `children` | `actions` 속성. `(close) => …` 함수도 받습니다 | `onOpenChange` |
| SolidJS | `import { Modal } from '@unofficial-krds/solid/modal'` | `children` | `actions` 속성 | `onOpenChange` |
| Vue | `import Modal from '@unofficial-krds/vue/modal'` | 기본 슬롯 | `#actions="{ close }"` 슬롯 | `@open-change` 또는 `v-model` |
| Svelte | `import Modal from '@unofficial-krds/svelte/modal'` | `children` snippet | `actions` snippet. 인자로 `{ close }`를 받습니다 | `onOpenChange` |
| Angular | `import { Modal } from '@unofficial-krds/angular/modal'`, 템플릿에서 `<krds-modal>` | 콘텐츠 투영 | `krdsModalActions` 속성을 붙인 요소 | `(openChange)` |
| Lit | `@unofficial-krds/lit/register`의 `registerKrdsElements(customElements)`를 호출한 뒤 `<krds-modal>` | 기본 슬롯 | `slot="actions"` 요소 | `open-change` 이벤트 |
| Qwik | `import { Modal } from '@unofficial-krds/qwik/modal'` | 자식 요소 | `actions` 속성 | `onOpenChange$` |

Vue와 Svelte는 컴포넌트 경로에서 default export로 가져옵니다. 패키지 루트에서는 모든 프레임워크가 이름으로 가져옵니다. 예: `import { Modal } from '@unofficial-krds/vue'`.

속성 표의 콜백 이름은 프레임워크마다 이렇게 바뀝니다.

- React, SolidJS, Svelte: 이름을 그대로 씁니다. 예: `onValueChange`.
- Qwik: 이름 끝에 `$`를 붙입니다. 예: `onValueChange$`.
- Vue: `on`을 떼고 kebab-case로 바꾼 이벤트입니다. 예: `@value-change`. `Checkbox`, `Switch`, `RadioGroup`, `NativeSelect`, `TextInput`, `Textarea`, `DateInput`, `RangeSlider`, `QuantityToggle`, `Calendar`, `Tabs`, `Disclosure`, `Modal`은 `v-model`도 받습니다.
- Angular: `on`을 떼고 첫 글자를 소문자로 바꾼 output입니다. 예: `(valueChange)`. Calendar의 확인과 취소만 `(confirmed)`, `(canceled)`입니다.
- Lit: `on`을 떼고 kebab-case로 바꾼 DOM 이벤트입니다. 예: `value-change`. 콜백 인자는 `event.detail`에 있고, 이벤트는 Shadow DOM 밖으로 버블링됩니다.

설정 객체 안의 콜백은 모든 프레임워크에서 객체의 함수로 넘깁니다. 예를 들어 [Pagination](../components/pagination)의 `loadMore.onLoadMore`가 그렇습니다. Qwik에서는 이 함수도 `$()`로 감쌉니다. 결과 값을 돌려줘야 하는 [Coach mark](../components/coach-mark)의 `onTargetAction`은 Lit에서도 프로퍼티로 넘깁니다.

Angular의 입력 컨트롤 9개(`NativeSelect`, `DateInput`, `TextInput`, `Textarea`, `Checkbox`, `Switch`, `RadioGroup`, `RangeSlider`, `QuantityToggle`)는 `ControlValueAccessor`를 구현합니다. `formControl`이나 `ngModel`로 연결합니다. 9개 모두 `@unofficial-krds/angular/forms`에서 한꺼번에 가져올 수 있습니다.

## 페이지 틀 {#page-frame}

`SkipLink`, `Masthead`, `Header`, `Footer`, `Identifier`는 따로 가져올 수 없습니다. `PageFrame`이 이 컴포넌트를 공식 순서로 렌더링하므로 순서가 틀리지 않습니다. React에서는 이렇게 씁니다.

```tsx
import { PageFrame } from '@unofficial-krds/react/page-frame';

<PageFrame
  governmentService={false}
  header={{ home, utilityItems: [], mainNavigation }}
  footer={footer}
>
  <h1>신청 안내</h1>
</PageFrame>;
```

| 이름 | 설명 |
| --- | --- |
| `governmentService` **필수** | 공식 정부 서비스인지 여부입니다. `true`이면 공식 배너를 표시합니다. |
| `institution` | 푸터 마지막에 표시할 [운영기관](../components/identifier) 정보입니다. `governmentService`가 `true`이고 `footer`를 넘길 때만 넘길 수 있습니다. |
| `header` **필수** | [헤더](../components/header)에 넘길 값입니다. |
| `footer` | [푸터](../components/footer)에 넘길 값입니다. |
| 본문 **필수** | React의 `children`입니다. `PageFrame`이 `<main>`으로 감쌉니다. |
| `beforeMain` | 헤더와 본문 사이에 둘 내용입니다. 사이드 메뉴나 브레드크럼처럼 건너뛰기 링크가 건너뛰어야 하는 것을 넣습니다. |
| `mainId` | `<main>`의 `id`입니다. 기본값은 `main-content`입니다. |
| `skipTargetId` | 건너뛰기 링크가 `<main>` 대신 본문 안의 제목으로 가게 할 때 그 제목의 `id`를 넘깁니다. |
| `skipLinkLabel`, `skipLinkVisibility` | [건너뛰기 링크](../components/skip-link)의 문구와 표시 방법입니다. |
| `extraSkipLinks` | 본문 링크 뒤에 더할 건너뛰기 링크입니다. 두 개까지 넘길 수 있습니다. |

값의 이름은 모든 프레임워크가 같고, 넘기는 방법만 다릅니다.

| 프레임워크 | 가져오기 | 값 | 본문 | 헤더와 본문 사이 |
| --- | --- | --- | --- | --- |
| React | `import { PageFrame } from '@unofficial-krds/react/page-frame'` | 속성 | `children` | `beforeMain` 속성 |
| SolidJS | `import { PageFrame } from '@unofficial-krds/solid/page-frame'` | 속성 | `children` | `beforeMain` 속성 |
| Vue | `import PageFrame from '@unofficial-krds/vue/page-frame'` | 속성 | 기본 슬롯 | `#before-main` 슬롯 |
| Svelte | `import PageFrame from '@unofficial-krds/svelte/page-frame'` | 속성 | `children` snippet | `beforeMain` snippet |
| Angular | `import { PageFrame } from '@unofficial-krds/angular/page-frame'`, 템플릿에서 `<krds-page-frame [page]="page">` | `PageFrameContract` 타입의 `page` 객체 하나 | 콘텐츠 투영 | `krdsBeforeMain` 속성을 붙인 요소 |
| Lit | `import { pageFrame } from '@unofficial-krds/lit/page-frame'`. `registerKrdsElements`도 호출합니다 | `pageFrame(page, content)`의 첫 인자 | 둘째 인자로 넘기는 `html` 템플릿 | `page.beforeMain`에 넘기는 `html` 템플릿 |
| Qwik | `import { PageFrame } from '@unofficial-krds/qwik/page-frame'` | 속성 | 자식 요소 | `q:slot="before-main"`을 붙인 요소 |

- 헤더의 콜백은 `header` 객체의 함수로 넘깁니다. 예: `header.onMobileOpenChange`. Qwik에서는 `header.onMobileOpenChange$`에 `$()`로 감싼 함수를 넘깁니다.
- 사이드 메뉴를 본문 옆에 두려면 `PageFrame`을 감싼 요소에 CSS 그리드를 적용하고 `header`, `main`, `footer`의 자리를 정합니다. `<main>`은 `PageFrame`이 만들므로 컴포넌트 범위 스타일이 닿지 않습니다. Vue에서는 `:deep()`, Svelte에서는 `:global()`, Angular에서는 전역 스타일시트를 씁니다.
- `PageFrame` 앞에 다른 요소를 두거나 `PageFrame`을 겹쳐 쓰는 것은 타입으로 막지 못합니다. Angular에서는 본문이 빠진 것과 `currentId`가 메뉴에 없는 것도 타입으로 막지 못합니다.

## 버전을 고를 때 {#package-and-browser-boundaries}

- Svelte는 5 버전만 지원합니다.
- SolidJS는 2 버전만 지원합니다. `solid-js`와 `@solidjs/web`을 함께 설치합니다.
- 피어 의존성 범위 안의 모든 버전을 테스트하지는 않았습니다. 표의 테스트한 버전이 가장 확실합니다.

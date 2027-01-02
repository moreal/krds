# SolidJS 호환성

`@unofficial-krds/solid`는 SolidJS 2용 패키지입니다. KRDS 웹 컴포넌트 54개를 모두 제공하고, 다른 프레임워크 어댑터나 래퍼 없이 SolidJS 런타임과 `@solidjs/web` 렌더러로 그립니다.

## 설치할 것

| 패키지 | 피어 의존성 | 테스트한 버전 |
| --- | --- | --- |
| `@unofficial-krds/solid` | `solid-js@^2.0.4`, `@solidjs/web@^2.0.4` | `solid-js@2.0.4`, `@solidjs/web@2.0.4` |

- 앱에 `solid-js`와 `@solidjs/web`을 함께 설치합니다. 두 패키지는 같은 버전을 씁니다.
- 공유 패키지 `@unofficial-krds/contracts`, `@unofficial-krds/tokens`, `@unofficial-krds/styles`도 설치합니다. 순서는 [설치하기](../getting-started/installation.md)에 있습니다.
- 앱 빌드에는 `solid-js` 2를 지원하는 컴파일러(`@solidjs/vite-plugin` 3 등)를 씁니다. `vite-plugin-solid` 2와 `babel-preset-solid`로는 컴파일할 수 없습니다.
- 컴포넌트는 `@unofficial-krds/solid/<컴포넌트 id>` 경로나 패키지 루트에서 가져옵니다. 예: `import { Modal } from '@unofficial-krds/solid/modal'`. 건너뛰기 링크, 공식 배너, 헤더, 푸터, 운영기관 식별자는 [`PageFrame`](README.md#page-frame)으로만 씁니다.

## 사용법

- 속성 이름, 제어 값, 콜백이 받는 값은 다른 프레임워크와 같습니다. 콜백은 이름 그대로 넘깁니다. 예: `onValueChange`.
- 본문은 `children`, Modal의 동작 버튼처럼 이름 있는 영역은 같은 이름의 속성으로 넘깁니다.
- 제어 속성(`value`, `open`, `checked`)을 넘기면 그 값이 기준입니다. 기본값 속성은 처음 한 번만 읽습니다.
- 로케일과 글 방향은 `KrdsProvider`의 `locale`, `direction`으로, 다른 문서에 그릴 때는 `ownerDocument`로 지정합니다.

## 서버 렌더링과 하이드레이션

- 패키지 루트와 모든 컴포넌트 경로에 서버용 빌드(`node` 조건)와 브라우저용 빌드가 있습니다. 서버에서는 `@solidjs/web`의 `renderToString`으로 그리고, 브라우저에서 `hydrate`합니다.
- 컴포넌트 본문은 서버에서도 실행됩니다. 초점 이동, 측정, 이벤트 리스너 등록은 마운트 뒤에만 일어납니다.
- 열린 Modal, Bottom sheet, Help panel처럼 포털로 그리는 내용은 서버 HTML에 없고 하이드레이션 뒤에 나타납니다.
- 서버와 브라우저가 같은 ID, 로케일, 날짜 기준을 쓰도록 고정합니다. 자세한 내용은 [포털과 서버 렌더링](../getting-started/ssr-portals.md)에 있습니다.

## 예제

문서 사이트의 컴포넌트 페이지마다 SolidJS 탭에서 예제를 실행하고 코드를 볼 수 있습니다. 예제 원본은 `apps/fixture-solid/src/docs-preview/`에 있습니다.

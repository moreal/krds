# 포털과 서버 렌더링 {#portals-and-server-rendering}

서버 렌더링 지원 범위는 프레임워크마다 다릅니다. 브라우저용 빌드가 된다고 서버 import, 하이드레이션, resume까지 되는 것은 아닙니다. 배포 전에 쓰려는 프레임워크의 [호환성 안내](../compatibility/)를 읽습니다.

## 브라우저 객체는 마운트 뒤에 읽기 {#resolve-the-document-when-it-exists}

- 모듈을 import하는 시점에 `window`, `document`, 레이아웃, 초점을 읽지 않습니다.
- iframe처럼 다른 문서에 렌더링하면 그 문서를 지정합니다. 프레임워크별 방법은 [로케일과 날짜 값](./locale-dates)에 있습니다.
- 서버에서 렌더링할 때 ID, 로케일, 날짜 기준을 고정합니다. 그래야 첫 클라이언트 렌더링이 서버 결과와 어긋나지 않습니다.

## 모달이 갖추는 동작 {#a-dialog-is-more-than-an-overlay}

열린 [Modal](../components/modal)은 다음을 갖춥니다.

- 접근 가능한 이름
- 올바른 초기 초점
- 가장 위에 열린 모달부터 닫는 Escape 처리
- 초점 가두기와 배경 격리
- 스크롤 상태 보존

닫히거나 언마운트되면 초점은 모달을 연 요소로 돌아갑니다. 그 요소를 쓸 수 없으면 `returnFocusId`가 가리키는 요소로 갑니다. 중첩된 모달이 닫힐 때는 그 모달이 건 inert와 스크롤 효과를 모두 풉니다.

포털 컨테이너에는 토큰 테마를 직접 적용합니다. 포털은 프레임워크 컨텍스트를 이어받아도 DOM에서는 여는 요소의 테마 범위 밖에 렌더링될 수 있습니다.

앱에서는 다음 경우를 테스트합니다.

- 모달이 열려 있는 동안 여는 요소가 사라지는 경우
- 부모가 닫기 요청을 받아들이지 않는 경우
- 모달 안에서 누르고 밖에서 놓는 포인터 동작
- 모달이 열린 상태에서 테마를 바꾸는 경우
- 여러 번 마운트한 뒤의 정리

## 프레임워크 경계 {#framework-boundaries}

- **Angular**: 패키지는 Angular Package Format입니다. 실제 Angular 앱에서 컴파일과 SSR을 확인합니다.
- **Lit**: Shadow DOM 밖의 ID로는 안쪽 컨트롤에 레이블을 붙일 수 없습니다. 하이드레이션도 따로 확인합니다.
- **SolidJS**: 패키지에 서버용과 브라우저용 빌드가 따로 있습니다. 서버에서는 `@solidjs/web`의 `renderToString`으로 그리고 브라우저에서 `hydrate`합니다. 앱 빌드는 `@solidjs/vite-plugin`처럼 `solid-js` 2를 지원하는 컴파일러를 SSR 모드로 씁니다. 열린 Modal이나 Bottom sheet처럼 포털로 그리는 내용은 서버 HTML에 없고 하이드레이션 뒤에 나타납니다.
- **Svelte**: 패키지는 Svelte 소스를 담고 있습니다. 앱이 쓰는 Svelte 컴파일러로 컴파일합니다.
- **Qwik**: 프로덕션 SSR은 resume을 위해 상태와 이벤트 참조를 직렬화합니다. 빌드한 서버 앱에서 첫 click, input, key 이벤트가 동작하는지 테스트합니다. Storybook이나 정적 HTML로는 resume을 확인할 수 없습니다.

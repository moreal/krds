# 서비스 화면 틀 {#service-layout}

헤더, 메뉴, 푸터를 배치합니다.

## 동작 방식 {#behavior}

- `PageFrame` 하나가 본문 바로가기, 헤더, 본문, 푸터를 정해진 순서로 놓습니다.
- 좁은 화면에서는 메뉴가 버튼 안으로 들어갑니다.
- 정부 서비스라면 `governmentService`를 `true`로 바꿉니다. 그러면 맨 위에 공식 배너가 나오고, 운영기관 정보인 `institution`도 넘겨야 합니다.
- 로고 주소와 링크는 예시입니다. 자기 서비스의 것으로 바꿔 쓰세요.

## 사용한 컴포넌트 {#components}

- [Header](../components/header.md): 헤더
- [Footer](../components/footer.md): 푸터
- [Skip link](../components/skip-link.md): 건너뛰기 링크

# 검색과 목록 {#search-results}

찾고, 거르고, 페이지를 넘깁니다.

## 동작 방식 {#behavior}

- 검색어는 `검색`을 누르거나 `Enter`를 눌렀을 때 적용합니다. 분야는 고르는 즉시 적용합니다.
- 조건을 바꾸면 1페이지로 돌아갑니다.
- 결과 건수는 `role="status"` 안에 적어 화면 낭독기에 알립니다.
- 결과가 없으면 무엇을 바꿔 볼지 안내합니다.

## 사용한 컴포넌트 {#components}

- [Select](../components/native-select.md): 셀렉트
- [Structured list](../components/structured-list.md): 구조화 목록
- [Pagination](../components/pagination.md): 페이지네이션

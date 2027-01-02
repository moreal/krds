# 입력과 오류 {#form-errors}

틀린 곳을 알려 주고 고치게 합니다.

## 동작 방식 {#behavior}

- 제출하기 전에는 오류를 보여 주지 않습니다. 쓰는 도중에 틀렸다고 알리면 방해가 됩니다.
- 제출하면 빈 칸마다 바로 아래에 무엇을 해야 하는지 적습니다. `errorId`(Lit에서는 `error`)로 이어 두어 화면 낭독기도 함께 읽습니다.
- 초점은 처음 틀린 칸으로 옮깁니다. 이미 쓴 내용은 지우지 않습니다.
- 칸을 채우면 그 칸의 오류가 바로 사라집니다.

## 사용한 컴포넌트 {#components}

- [Text input](../components/text-input.md): 텍스트 입력 필드
- [Radio button](../components/radio-group.md): 라디오 버튼

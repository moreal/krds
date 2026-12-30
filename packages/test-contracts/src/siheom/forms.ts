import type { SiheomKit, SiheomScenario } from './types.js';

export function formScenarios({ actions, assertions, query }: SiheomKit): SiheomScenario[] {
  return [
    {
      componentId: 'button',
      caseId: 'disabled',
      behavior: '사용할 수 없는 버튼은 눌러도 초점을 받지 않는다',
      steps: [
        assertions.disabled(query.button('저장')),
        actions.click(query.button('저장')),
        assertions.not.focused(query.button('저장')),
      ],
    },
    {
      componentId: 'native-select',
      caseId: 'form-reset',
      behavior: '처음 선택한 지역과 고를 수 있는 지역을 보여 준다',
      steps: [
        assertions.value(query.combobox('지역'), 'seoul'),
        assertions.count(query.within(query.combobox('지역'), query.option(/^(서울|부산)$/)), 2),
      ],
    },
    {
      componentId: 'radio-group',
      caseId: 'outcome-03',
      behavior: '방향키로 고르면 사용할 수 없는 항목은 건너뛴다',
      steps: [
        assertions.not.checked(query.radio('서울')),
        assertions.disabled(query.radio('제주')),
        actions.type(query.radio('서울'), '{ArrowDown}'),
        assertions.checked(query.radio('부산')),
        assertions.not.checked(query.radio('서울')),
        actions.type(query.radio('부산'), '{ArrowDown}'),
        assertions.checked(query.radio('서울')),
      ],
    },
    {
      componentId: 'radio-group',
      caseId: 'outcome-04',
      behavior: '초기화하면 고르지 않은 상태로 돌아간다',
      steps: [
        actions.click(query.radio('부산')),
        assertions.checked(query.radio('부산')),
        actions.click(query.button('초기화')),
        assertions.not.checked(query.radio('부산')),
      ],
    },
    {
      componentId: 'checkbox',
      caseId: 'outcome-01',
      behavior: '누를 때마다 한 번씩 바뀌고 초기화하면 처음으로 돌아간다',
      steps: [
        actions.click(query.checkbox('이용약관 동의')),
        assertions.checked(query.checkbox('이용약관 동의')),
        actions.type(query.checkbox('이용약관 동의'), ' '),
        assertions.not.checked(query.checkbox('이용약관 동의')),
        actions.click(query.checkbox('이용약관 동의')),
        actions.click(query.button('초기화')),
        assertions.not.checked(query.checkbox('이용약관 동의')),
      ],
    },
    {
      componentId: 'switch',
      caseId: 'outcome-02',
      behavior: '이름은 그대로 두고 켜짐만 바뀌며 초기화하면 꺼진다',
      steps: [
        actions.click(query.switch('예제 알림 받기')),
        assertions.checked(query.switch('예제 알림 받기')),
        actions.click(query.button('초기화')),
        assertions.not.checked(query.switch('예제 알림 받기')),
      ],
    },
    {
      componentId: 'switch',
      caseId: 'outcome-03',
      behavior: '앱이 거절하면 켜지지 않는다',
      steps: [
        actions.click(query.switch('예제 알림 받기')),
        assertions.focused(query.switch('예제 알림 받기')),
        assertions.not.checked(query.switch('예제 알림 받기')),
      ],
    },
    {
      componentId: 'textarea',
      caseId: 'outcome-04',
      behavior: '입력한 내용을 유지하고 초기화하면 비운다',
      steps: [
        actions.fill(query.textbox('신청 사유'), '이사했습니다'),
        assertions.value(query.textbox('신청 사유'), '이사했습니다'),
        actions.click(query.button('초기화')),
        assertions.value(query.textbox('신청 사유'), ''),
      ],
    },
    {
      componentId: 'text-input',
      caseId: 'outcome-03',
      behavior: '입력한 이름을 유지하고 초기화하면 비운다',
      steps: [
        actions.fill(query.textbox('신청인 이름'), '홍길동'),
        assertions.value(query.textbox('신청인 이름'), '홍길동'),
        actions.click(query.button('초기화')),
        assertions.value(query.textbox('신청인 이름'), ''),
      ],
    },
    {
      componentId: 'text-input',
      caseId: 'outcome-02',
      behavior: '읽기 전용이면 입력해도 값이 그대로다',
      steps: [
        actions.type(query.textbox('신청인 이름'), '추가'),
        assertions.focused(query.textbox('신청인 이름')),
        assertions.value(query.textbox('신청인 이름'), '예제 이름'),
      ],
    },
    {
      componentId: 'file-upload',
      caseId: 'outcome-11',
      behavior: '파일을 지우면 목록에서 빠지고 파일선택으로 초점이 간다',
      steps: [
        assertions.textContent(query.group('첨부 서류'), '1개 / 3개'),
        actions.click(query.button('신청서-A.txt 삭제')),
        assertions.not.visible(query.button('신청서-A.txt 삭제')),
        assertions.textContent(query.group('첨부 서류'), '0개 / 3개'),
        assertions.focused(query.button('파일선택')),
      ],
    },
    {
      componentId: 'range-slider',
      caseId: 'outcome-01',
      behavior: '이름과 현재 값을 알린다',
      steps: [
        assertions.value(query.slider('예제 비율'), '50'),
        actions.click(query.slider('예제 비율')),
        assertions.focused(query.slider('예제 비율')),
      ],
    },
    {
      componentId: 'range-slider',
      caseId: 'outcome-04',
      behavior: '사용할 수 없으면 비활성 상태를 알린다',
      steps: [assertions.disabled(query.slider('예제 비율'))],
    },
    {
      componentId: 'quantity-toggle',
      caseId: 'outcome-01',
      behavior: '늘리고 줄인 수량을 알리고 초점은 버튼에 남는다',
      steps: [
        actions.click(query.button('신청 수량 늘리기')),
        assertions.textContent(query.group('신청 수량'), '3개'),
        assertions.focused(query.button('신청 수량 늘리기')),
        actions.click(query.button('신청 수량 줄이기')),
        assertions.textContent(query.group('신청 수량'), '2개'),
      ],
    },
    {
      componentId: 'quantity-toggle',
      caseId: 'outcome-03',
      behavior: '가장 적은 수량에서는 줄일 수 없다',
      steps: [
        assertions.disabled(query.button('신청 수량 줄이기')),
        actions.click(query.button('신청 수량 줄이기')),
        assertions.textContent(query.group('신청 수량'), '0개'),
        actions.click(query.button('신청 수량 늘리기')),
        assertions.not.disabled(query.button('신청 수량 줄이기')),
      ],
    },
    {
      componentId: 'date-input',
      caseId: 'leap-year',
      behavior: '달력을 열어 고른 날짜가 입력란에 들어간다',
      steps: [
        actions.fill(query.textbox('날짜'), '2024-02-01'),
        actions.click(query.button('달력 열기')),
        assertions.visible(query.dialog('달력')),
        actions.click(query.button('2024년 2월 29일 목요일')),
        assertions.visible(query.button(/^2024년 2월 29일 목요일.*선택/)),
        actions.click(query.button('확인')),
        assertions.not.visible(query.dialog('달력')),
        assertions.value(query.textbox('날짜'), '2024-02-29'),
        assertions.focused(query.button('달력 열기')),
      ],
    },
    {
      componentId: 'calendar',
      caseId: 'selection-confirm',
      behavior: '달을 넘기고 돌아와 날짜를 고른다',
      steps: [
        actions.click(query.button('다음 달')),
        assertions.visible(query.table('2024년 3월')),
        actions.click(query.button('이전 달')),
        assertions.visible(query.table('2024년 2월')),
        actions.click(query.combobox('월 선택')),
        assertions.expanded(query.combobox('월 선택')),
        assertions.selected(query.option('02월')),
      ],
    },
  ];
}

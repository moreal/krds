import type { SiheomKit, SiheomScenario } from './types.js';

export function contentScenarios({ actions, assertions, query }: SiheomKit): SiheomScenario[] {
  return [
    {
      componentId: 'identifier',
      caseId: 'outcome-02',
      behavior: '운영기관 로고가 기관 이름을 알린다',
      steps: [
        assertions.visible(
          query.within(query.region('독립 예제 운영기관'), query.img('독립 예제 운영기관')),
        ),
      ],
    },
    {
      componentId: 'footer',
      caseId: 'outcome-05',
      behavior: '연락처와 정책 링크를 제공한다',
      steps: [
        assertions.href(query.link('예제 전화'), 'tel:+82000000000'),
        assertions.href(query.link('예제 이메일'), 'mailto:local-example@example.invalid'),
        assertions.visible(query.within(query.navigation('정책'), query.link('개인정보 처리방침'))),
      ],
    },
    {
      componentId: 'critical-alert',
      caseId: 'outcome-01',
      behavior: '긴급 안내는 닫을 수 없고 상세 링크를 제공한다',
      steps: [
        assertions.visible(query.link('점검 상세 안내')),
        assertions.not.visible(query.button(/닫기|접기/)),
      ],
    },
    {
      componentId: 'disclosure',
      caseId: 'outcome-03',
      behavior: '펼칠 때만 안의 링크를 쓸 수 있고 초점은 버튼에 남는다',
      steps: [
        assertions.not.expanded(query.button('신청 도움말')),
        assertions.not.visible(query.link('상세 도움말')),
        actions.click(query.button('신청 도움말')),
        assertions.expanded(query.button('신청 도움말')),
        assertions.focused(query.button('신청 도움말')),
        assertions.visible(query.link('상세 도움말')),
        actions.click(query.button('신청 도움말')),
        assertions.not.visible(query.link('상세 도움말')),
      ],
    },
    {
      componentId: 'disclosure',
      caseId: 'outcome-04',
      behavior: 'Enter와 Space로 여닫는다',
      steps: [
        actions.type(query.button('신청 도움말'), '{Enter}'),
        assertions.expanded(query.button('신청 도움말')),
        actions.type(query.button('신청 도움말'), ' '),
        assertions.not.expanded(query.button('신청 도움말')),
        assertions.focused(query.button('신청 도움말')),
      ],
    },
    {
      componentId: 'accordion',
      caseId: 'outcome-02',
      behavior: '한 항목을 여닫아도 다른 항목은 그대로다',
      steps: [
        actions.click(query.button('신청 자격')),
        assertions.expanded(query.button('신청 자격')),
        assertions.not.expanded(query.button('제출 서류')),
        actions.click(query.button('제출 서류')),
        assertions.expanded(query.button('제출 서류')),
        assertions.expanded(query.button('신청 자격')),
        actions.click(query.button('제출 서류')),
        assertions.not.expanded(query.button('제출 서류')),
        assertions.focused(query.button('제출 서류')),
        assertions.expanded(query.button('신청 자격')),
      ],
    },
    {
      componentId: 'image',
      caseId: 'outcome-03',
      behavior: '복잡한 그림은 대체 텍스트와 긴 설명을 함께 알린다',
      steps: [
        assertions.description(
          query.img('산과 강이 있는 독립 예제 그림'),
          '그림에는 산, 강과 연결된 보행로가 있습니다.',
        ),
      ],
    },
    {
      componentId: 'carousel',
      caseId: 'outcome-04',
      behavior: '다음, 이전, 번호 버튼으로 같은 슬라이드에 닿는다',
      steps: [
        assertions.disabled(query.button('이전')),
        actions.click(query.button('다음')),
        assertions.visible(query.group('2 / 3: 서류 안내')),
        assertions.not.visible(query.group('1 / 3: 신청 안내')),
        actions.click(query.button('3 문의 안내 슬라이드')),
        assertions.visible(query.group('3 / 3: 문의 안내')),
        assertions.current(query.button('3 문의 안내 슬라이드'), 'true'),
        actions.click(query.button('이전')),
        assertions.visible(query.group('2 / 3: 서류 안내')),
      ],
    },
    {
      componentId: 'carousel',
      caseId: 'outcome-05',
      behavior: '슬라이드가 하나면 조작 버튼이 없다',
      steps: [
        assertions.visible(query.group('1 / 1: 신청 안내')),
        assertions.not.visible(query.button(/^(재생|정지|이전|다음)$|슬라이드$/)),
      ],
    },
    {
      componentId: 'table',
      caseId: 'outcome-05',
      behavior: '정렬 버튼을 누르면 행 순서가 바뀌고 초점은 버튼에 남는다',
      steps: [
        assertions.names(query.table('예제 신청 내역'), ['신청명 수량', '신청 가 2', '신청 나 1']),
        actions.click(query.button('수량')),
        assertions.names(query.table('예제 신청 내역'), ['신청명 수량', '신청 나 1', '신청 가 2']),
        assertions.focused(query.button('수량')),
      ],
    },
    {
      componentId: 'table',
      caseId: 'outcome-02',
      behavior: '값이 없는 칸은 빼기표로 채운다',
      steps: [assertions.visible(query.within(query.table('예제 신청 내역'), query.cell('-')))],
    },
    {
      componentId: 'structured-list',
      caseId: 'outcome-04',
      behavior: '항목마다 이름이 다른 선택 칸이 따로 바뀐다',
      steps: [
        assertions.checked(query.checkbox('예제 신청 공고 선택')),
        actions.click(query.checkbox('다음 신청 공고 선택')),
        assertions.checked(query.checkbox('다음 신청 공고 선택')),
        assertions.checked(query.checkbox('예제 신청 공고 선택')),
      ],
    },
    {
      componentId: 'text-list',
      caseId: 'outcome-01',
      behavior: '항목을 순서대로 목록으로 읽는다',
      steps: [assertions.textContents(query.list(''), ['신청 조건 확인', '제출 서류 준비'])],
    },
    {
      componentId: 'tag',
      caseId: 'outcome-03',
      behavior: '태그를 지우면 앞 태그로, 모두 지우면 목록으로 초점이 간다',
      steps: [
        actions.click(query.button('부산 옵션 삭제')),
        assertions.not.visible(query.button('부산 옵션 삭제')),
        assertions.focused(query.button('서울 옵션 삭제')),
        actions.click(query.button('서울 옵션 삭제')),
        assertions.not.visible(query.button('서울 옵션 삭제')),
        assertions.focused(query.within(query.group('옵션 태그'), query.list(''))),
      ],
    },
    {
      componentId: 'tag',
      caseId: 'outcome-05',
      behavior: '읽기만 하는 태그는 버튼이 아니다',
      steps: [
        assertions.not.visible(query.button(/서울|부산/)),
        assertions.not.visible(query.link(/서울|부산/)),
      ],
    },
    {
      componentId: 'step-indicator',
      caseId: 'outcome-02',
      behavior: '모든 단계를 보여 주고 남은 단계로 건너뛸 수 없다',
      steps: [
        assertions.textContent(query.list('진행 단계'), '정보 입력'),
        assertions.not.visible(query.button(/신청 완료/)),
        assertions.not.visible(query.link(/신청 완료/)),
        assertions.count(query.within(query.list('진행 단계'), query.listitem('')), 3),
      ],
    },
    {
      componentId: 'spinner',
      caseId: 'outcome-03',
      behavior: '무엇을 불러오는지 진행 표시의 이름으로 알린다',
      steps: [assertions.visible(query.progressbar('신청 내역 불러오는 중'))],
    },
    {
      componentId: 'accessible-media',
      caseId: 'outcome-01',
      behavior: '대체 정보를 이름 있는 영역으로 제공한다',
      steps: [
        assertions.textContent(
          query.region('로컬 예제 미디어 대체 정보'),
          '약 1초 동안 일정한 높이의 예제 신호음이 들립니다.',
        ),
      ],
    },
    {
      componentId: 'visually-hidden',
      caseId: 'outcome-01',
      behavior: '화면에 숨긴 설명도 버튼의 설명으로 읽힌다',
      steps: [assertions.description(query.button('신청 제출'), '신청 내용을 확인하세요')],
    },
  ];
}

import {
  $,
  component$,
  noSerialize,
  Slot,
  useSignal,
  type Component,
} from '@builder.io/qwik';
import {
  AccessibleMedia,
  Accordion,
  BackButton,
  Badge,
  BottomSheet,
  Breadcrumb,
  Button,
  Calendar,
  Carousel,
  Checkbox,
  CoachMark,
  CoachMarkOutlet,
  ContextualHelp,
  CriticalAlert,
  DateInput,
  Disclosure,
  FAB,
  Favicon,
  FileUpload,
  Footer,
  Header,
  HelpPanel,
  Image,
  InPageNavigation,
  LanguageSwitcher,
  Link,
  MainMenu,
  Masthead,
  Modal,
  NativeSelect,
  Pagination,
  QuantityToggle,
  RadioGroup,
  RangeSlider,
  Resize,
  SideNavigation,
  SkipLink,
  Snackbar,
  Spinner,
  StepIndicator,
  StructuredList,
  Switch,
  TabBar,
  Table,
  Tabs,
  Tag,
  TextInput,
  TextList,
  Textarea,
  Toast,
  Tooltip,
  TTS,
  TutorialPanel,
  VisuallyHidden,
  type FileUploadProps,
  type SnackbarProps,
  type ToastProps,
  type TTSProps,
} from '@unofficial-krds/qwik';

export const FormExample = component$(() => {
  const form = useSignal<HTMLFormElement>();
  const result = useSignal('');
  return (
    <form
      ref={form}
      preventdefault:submit
      onReset$={() => {
        result.value = '';
      }}
    >
      <Slot />
      <output aria-label="입력 결과">{result.value}</output>
      <div class="preview-actions">
        <Button
          variant="secondary"
          size="small"
          onClick$={() => {
            result.value = JSON.stringify(
              Object.fromEntries(new FormData(form.value!)),
            );
          }}
        >
          입력 확인
        </Button>
        <Button type="reset" variant="tertiary" size="small">
          입력 초기화
        </Button>
      </div>
    </form>
  );
});

export const ButtonExample = component$(() => {
  const count = useSignal(0);
  return (
    <>
      <Button
        onClick$={() => {
          count.value++;
        }}
      >
        신청하기
      </Button>
      <p role="status">
        {count.value === 0
          ? '아직 신청하지 않았습니다.'
          : `신청이 ${count.value}회 완료되었습니다.`}
      </p>
    </>
  );
});

export const SecondaryButtonExample = component$(() => {
  const count = useSignal(0);
  return (
    <>
      <Button
        variant="secondary"
        onClick$={() => {
          count.value++;
        }}
      >
        관심 목록에 담기
      </Button>
      <p role="status">관심 목록 {count.value}건</p>
    </>
  );
});

export const TextInputExample = component$(() => {
  const note = useSignal('');
  return (
    <>
      <FormExample>
        <TextInput
          label="신청인 이름"
          name="applicant"
          status="error"
          autocomplete="name"
          errorId="name-error"
          iconAction={{
            label: '이름 입력 안내',
            onAction: $(() => {
              note.value = '이름 입력 안내를 열었습니다.';
            }),
          }}
        />
        <p id="name-error">신청인 이름을 입력하세요.</p>
      </FormExample>
      <p role="status">{note.value}</p>
    </>
  );
});

export const TextareaExample = component$(() => (
  <FormExample>
    <Textarea label="신청 사유" name="reason" rows={5} />
  </FormExample>
));

export const NativeSelectExample = component$(() => (
  <FormExample>
    <NativeSelect
      label="지역"
      name="region"
      defaultValue="seoul"
      options={[
        { value: 'seoul', label: '서울' },
        { value: 'busan', label: '부산' },
      ]}
    />
  </FormExample>
));

export const CheckboxExample = component$(() => (
  <FormExample>
    <Checkbox label="이용약관 동의" name="consent" value="agreed" />
  </FormExample>
));

export const RadioGroupExample = component$(() => (
  <FormExample>
    <RadioGroup
      label="거주 지역"
      name="region"
      defaultValue={null}
      size="medium"
      appearance="default"
      options={[
        { value: 'seoul', label: '서울' },
        { value: 'busan', label: '부산' },
        { value: 'jeju', label: '제주', disabled: true },
      ]}
    />
  </FormExample>
));

export const SwitchExample = component$(() => (
  <FormExample>
    <Switch label="예제 알림 받기" name="notification" />
  </FormExample>
));

export const RangeSliderExample = component$(() => (
  <FormExample>
    <RangeSlider
      label="예제 비율"
      name="ratio"
      min={0}
      max={100}
      step={10}
      defaultValue={50}
    />
  </FormExample>
));

export const QuantityToggleExample = component$(() => (
  <FormExample>
    <QuantityToggle
      label="신청 수량"
      name="quantity"
      min={0}
      max={10}
      step={1}
      defaultValue={2}
      unit="개"
    />
  </FormExample>
));

export const DateInputExample = component$(() => {
  const date = useSignal<string | null>(null);
  return (
    <>
      <DateInput
        label="방문일"
        name="visit"
        referenceDate="2024-02-15"
        value={date.value}
        onValueChange$={({ value }) => {
          date.value = value;
        }}
      />
      <p role="status">입력한 날짜: {date.value ?? '없음'}</p>
    </>
  );
});

export const CalendarExample = component$(() => {
  const date = useSignal<string | null>(null);
  return (
    <>
      <Calendar
        label="방문 날짜"
        referenceDate="2024-02-15"
        value={date.value}
        onValueChange$={({ value }) => {
          date.value = value;
        }}
      />
      <p role="status">선택한 날짜: {date.value ?? '없음'}</p>
    </>
  );
});

export const ModalExample = component$(() => {
  const open = useSignal(false);
  return (
    <>
      <Button
        id="modal-opener"
        variant="secondary"
        size="small"
        aria-haspopup="dialog"
        aria-expanded={open.value}
        onClick$={() => {
          open.value = true;
        }}
      >
        열기
      </Button>
      <Modal
        title="확인"
        open={open.value}
        returnFocusId="modal-opener"
        onOpenChange$={detail => {
          open.value = detail.open;
        }}
      >
        <p>변경 내용을 확인하세요.</p>
      </Modal>
    </>
  );
});

export const TabsExample = component$(() => (
  <Tabs
    label="안내"
    items={[
      { value: 'overview', label: '개요', content: '개요 내용' },
      { value: 'details', label: '상세', content: '상세 내용' },
    ]}
  />
));

const storedFiles = [
  {
    id: 'stored',
    name: '주민등록등본.pdf',
    size: 17408,
    downloadHref: '#local-download',
    viewHref: '#local-view',
  },
];

export const FileUploadExample = component$(() => {
  const files = useSignal<FileUploadProps['files']>([]);
  return (
    <>
      <FileUpload
        label="첨부 서류"
        name="documents"
        files={files.value}
        storedFiles={storedFiles}
        multiple
        accept=".txt,.pdf"
        maxFiles={3}
        maxBytes={1048576}
        onFilesChange$={detail => {
          files.value = detail.value.map(record => ({
            ...record,
            file: noSerialize(record.file)!,
          }));
        }}
      />
      <p role="status">{`선택한 파일: ${files.value.map(record => record.file?.name).join(', ') || '없음'}`}</p>
    </>
  );
});

const serviceHeader = {
  home: {
    href: '#local-home',
    label: '예제 서비스 홈',
    logo: {
      src: '/krds/previews/qwik/local-assets/specimen-logo.svg',
      alt: '예제 서비스 홈',
    },
  },
  utilityItems: [],
  mainNavigation: [],
};

const serviceFooter = {
  serviceLogo: {
    src: '/krds/previews/qwik/local-assets/specimen-logo.svg',
    alt: '예제 서비스',
  },
  contacts: [{ label: '예제 문의', text: '로컬 예제 연락처' }],
  utilityLinks: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
  privacyPolicy: { href: '#local-privacy', label: '개인정보처리방침' },
  policyLinks: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
  copyrightText: 'Independent local specimen',
};

const operatingInstitution = {
  institutionName: '독립 예제 운영기관',
  logo: {
    src: '/krds/previews/qwik/local-assets/specimen-logo.svg',
    alt: '독립 예제 운영기관',
  },
  relationshipText: '독립 예제 운영기관이 운영하는 예제 서비스입니다.',
  theme: 'light' as const,
};

export const MastheadExample = component$(() => (
  <>
    <p role="note">
      공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가
      아닙니다.
    </p>
    <SkipLink
      links={[
        { id: 'main', label: '본문 바로가기', targetId: 'main-content' },
      ]}
    />
    <Masthead governmentService />
    <Header {...serviceHeader} />
    <main id="main-content" tabIndex={-1}>
      <h2>독립 로컬 예제</h2>
    </main>
  </>
));

export const IdentifierExample = component$(() => (
  <>
    <p role="note">
      공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가
      아닙니다.
    </p>
    <SkipLink
      links={[
        { id: 'main', label: '본문 바로가기', targetId: 'main-content' },
      ]}
    />
    <Masthead governmentService />
    <Header {...serviceHeader} />
    <main id="main-content" tabIndex={-1}>
      <h2>독립 로컬 예제</h2>
    </main>
    <Footer {...serviceFooter} institution={operatingInstitution} />
  </>
));

export const HeaderExample = component$(() => (
  <>
    <SkipLink
      links={[
        { id: 'main', label: '본문 바로가기', targetId: 'main-content' },
      ]}
    />
    <Header
      actionLayout="horizontal"
      sticky={false}
      home={{
        href: '#local-home',
        label: '예제 서비스 홈',
        logo: {
          src: '/krds/previews/qwik/local-assets/specimen-logo.svg',
          alt: '예제 서비스 홈',
        },
      }}
      utilityItems={[
        { id: 'policy', label: '이용약관', href: '#local-policy' },
      ]}
      mainNavigation={[
        { id: 'home', label: '홈', href: '#local-home' },
        {
          id: 'apply',
          label: '신청',
          children: [
            { id: 'apply-new', label: '신규 신청', href: '#local-apply' },
            { id: 'history', label: '신청 내역', href: '#local-history' },
          ],
        },
        { id: 'support', label: '지원', href: '#local-support' },
      ]}
    />
    <main id="main-content" tabIndex={-1}>
      <h1>예제 신청 서비스</h1>
      <p>지역별 신청 정보를 확인하세요.</p>
    </main>
  </>
));

export const FooterExample = component$(() => (
  <>
    <SkipLink
      links={[
        { id: 'main', label: '본문 바로가기', targetId: 'main-content' },
      ]}
    />
    <Header {...serviceHeader} />
    <main id="main-content" tabIndex={-1}>
      <h2>독립 로컬 예제</h2>
    </main>
    <Footer {...serviceFooter} />
  </>
));

export const SkipLinkExample = component$(() => (
  <>
    <SkipLink
      links={[
        { id: 'main', label: '본문 바로가기', targetId: 'main-content' },
      ]}
    />
    <Header {...serviceHeader} />
    <main id="main-content" tabIndex={-1}>
      <h2>신청 본문</h2>
      <Button variant="secondary" size="small">
        신청서 작성
      </Button>
    </main>
  </>
));

export const MainMenuExample = component$(() => (
  <>
    <MainMenu
      items={[
        { id: 'home', label: '홈', href: '#local-home' },
        { id: 'support', label: '지원', href: '#local-support' },
      ]}
      currentId="home"
    />
  </>
));

export const BreadcrumbExample = component$(() => (
  <>
    <Breadcrumb
      home={{ href: '#local-home', label: '홈' }}
      items={[{ id: 'apply', label: '신청', href: '#local-apply' }]}
      omitCurrent={true}
      maxVisible={4}
      currentItem={{ id: 'detail', label: '신청 상세' }}
    />
  </>
));

export const SideNavigationExample = component$(() => (
  <SideNavigation
    items={[
      { id: 'home', label: '홈', href: '#local-home' },
      {
        id: 'apply',
        label: '신청',
        children: [
          { id: 'apply-new', label: '신규 신청', href: '#local-apply' },
          { id: 'history', label: '신청 내역', href: '#local-history' },
        ],
      },
      { id: 'support', label: '지원', href: '#local-support' },
    ]}
    currentId="apply-new"
    defaultExpandedIds={['apply']}
  />
));

export const InPageNavigationExample = component$(() => {
  const active = useSignal('overview');
  return (
    <div class="preview-outline">
      <InPageNavigation
        sections={[
          { id: 'overview', label: '신청 개요' },
          { id: 'requirements', label: '신청 조건' },
        ]}
        title="이 페이지의 구성"
        activeId={active.value}
        narrowMode="inline"
        onActiveChange$={detail => {
          active.value = detail.id;
        }}
      />
      <article>
        <section id="overview" style={{ 'min-height': '400px' }} tabIndex={-1}>
          <h2>신청 개요</h2>
          <p>예제 신청 서비스의 개요입니다.</p>
        </section>
        <section
          id="requirements"
          style={{ 'min-height': '400px' }}
          tabIndex={-1}
        >
          <h2>신청 조건</h2>
          <p>거주 지역과 제출 서류를 확인하세요.</p>
        </section>
      </article>
    </div>
  );
});

export const PaginationExample = component$(() => {
  const page = useSignal(1);
  return (
    <Pagination
      page={page.value}
      pageCount={12}
      hrefTemplate="#local-results-{page}"
      hrefForPage$={$((next: number) => `#local-results-${next}`)}
      onPageChange$={detail => {
        page.value = detail.page;
      }}
    />
  );
});

export const StructuredListExample = component$(() => (
  <StructuredList
    items={[
      {
        id: 'a',
        title: '예제 신청 공고',
        href: '#local-notice-a',
        metadata: [
          { label: '마감일', value: '2026-11-30' },
          { label: '담당 부서', value: '예제 부서' },
        ],
      },
      {
        id: 'b',
        title: '다음 신청 공고',
        href: '#local-notice-b',
        metadata: [{ label: '마감일', value: '2026-12-31' }],
      },
    ]}
  />
));

export const CriticalAlertExample = component$(() => (
  <>
    <CriticalAlert
      urgency="high"
      label="긴급 안내"
      message="예제 점검으로 신청이 잠시 중단됩니다."
      details={{
        href: '#local-maintenance',
        label: '점검 상세 안내',
        destinationTitle: '점검 상세 안내',
      }}
    />
  </>
));

export const DisclosureExample = component$(() => (
  <Disclosure label="신청 도움말" contentId="application-help">
    신청서를 작성하는 방법입니다.
  </Disclosure>
));

export const BadgeExample = component$(() => (
  <Badge label="진행 중" appearance="outline" tone="information" />
));

export const AccordionExample = component$(() => (
  <Accordion
    items={[
      { id: 'eligibility', title: '신청 자격', content: '예제 신청 자격 안내' },
      { id: 'documents', title: '제출 서류', content: '예제 제출 서류 안내' },
    ]}
    defaultOpenIds={[]}
    multiple={true}
    variant="default"
  />
));

export const ImageExample = component$(() => (
  <div class="preview-stack">
    <Image
      src="/krds/previews/qwik/local-assets/example-landscape.svg"
      alt="산과 강이 있는 독립 예제 그림"
      width={640}
      height={360}
      loading="eager"
    />
    <Image
      src="/krds/previews/qwik/local-assets/intentional-missing-image.svg"
      alt="불러올 수 없는 예제 그림"
      width={640}
      height={360}
      loading="eager"
    />
  </div>
));

export const CarouselExample = component$(() => {
  const requests = useSignal(0);
  return (
    <>
      <Carousel
        items={[
          { id: 'a', label: '신청 안내', content: '첫 번째 신청 안내' },
          { id: 'b', label: '서류 안내', content: '두 번째 서류 안내' },
          { id: 'c', label: '문의 안내', content: '세 번째 문의 안내' },
        ]}
        defaultIndex={0}
        layout="single"
        autoplay={true}
        intervalMs={6000}
        loop={false}
        onPlayingChange$={() => {
          requests.value++;
        }}
      />
      <p role="status">자동 재생 요청 {requests.value}회</p>
    </>
  );
});

export const TableExample = component$(() => (
  <Table
    caption="예제 신청 내역"
    rowHeaderColumnId="name"
    columns={[
      { id: 'name', label: '신청명', kind: 'text' },
      { id: 'count', label: '수량', kind: 'number' },
    ]}
    rows={[
      { id: 'a', cells: { name: '신청 가', count: 2 } },
      { id: 'b', cells: { name: '신청 나', count: 1 } },
    ]}
  />
));

export const TextListExample = component$(() => (
  <TextList
    ordered={true}
    items={[
      { id: 'one', content: '신청 조건 확인' },
      { id: 'two', content: '제출 서류 준비' },
    ]}
  />
));

export const FaviconExample = component$(() => (
  <>
    <Favicon
      light={{
        href: '/krds/previews/qwik/local-assets/specimen-icon-light.svg',
        type: 'image/svg+xml',
        sizes: 'any',
      }}
      dark={{
        href: '/krds/previews/qwik/local-assets/specimen-icon-dark.svg',
        type: 'image/svg+xml',
        sizes: 'any',
      }}
    />
    <p>이 예제 문서의 탭 아이콘을 로컬 이미지로 설정했습니다.</p>
    <img
      src="/krds/previews/qwik/local-assets/specimen-icon-light.svg"
      width={48}
      height={48}
      alt="로컬 예제 탭 아이콘 미리보기"
    />
  </>
));

export const LinkExample = component$(() => (
  <Link
    href={'#local-application'}
    label="신청 안내"
    appearance="basic"
    size="medium"
    underline={true}
  />
));

export const FABExample = component$(() => {
  const count = useSignal(0);
  return (
    <>
      <FAB
        label="새 신청"
        icon="plus"
        onAction$={() => {
          count.value++;
        }}
      />
      <p role="status">새 신청 {count.value}건</p>
    </>
  );
});

const regions = [
  { id: 'a', label: '서울' },
  { id: 'b', label: '부산' },
  { id: 'c', label: '대구' },
  { id: 'd', label: '인천' },
  { id: 'e', label: '광주' },
];

export const TagExample = component$(() => {
  const ids = useSignal<readonly string[]>([]);
  return (
    <>
      <Tag
        mode="toggle"
        visibleCount={3}
        items={regions}
        selectedIds={ids.value}
        onSelectionChange$={detail => {
          ids.value = detail.ids;
        }}
      />
      <p role="status">
        선택 지역:{' '}
        {regions
          .filter(({ id }) => ids.value.includes(id))
          .map(({ label }) => label)
          .join(', ') || '없음'}
      </p>
    </>
  );
});

export const StepIndicatorExample = component$(() => (
  <StepIndicator
    mode="sequential"
    steps={[
      { id: 'a', label: '약관 확인', status: 'complete' },
      { id: 'b', label: '정보 입력', status: 'current' },
      { id: 'c', label: '신청 완료', status: 'pending' },
    ]}
  />
));

export const SpinnerExample = component$(() => {
  const done = useSignal(false);
  return (
    <div class="preview-stack">
      <Spinner
        pending={!done.value}
        label="신청 내역 불러오는 중"
        completionMessage="신청 내역을 불러왔습니다."
        size="medium"
        value={done.value ? 100 : 40}
      />
      <Button
        variant="secondary"
        size="small"
        disabled={done.value}
        onClick$={() => {
          done.value = true;
        }}
      >
        작업 완료
      </Button>
    </div>
  );
});

export const HelpPanelExample = component$(() => (
  <HelpPanel
    defaultOpen={true}
    topics={[
      {
        id: 'eligibility',
        title: '신청 자격',
        content: '예제 신청 자격 도움말',
        relatedLinks: [
          { id: 'policy', label: '이용약관', href: '#local-policy' },
        ],
      },
      {
        id: 'documents',
        title: '제출 서류',
        content: '예제 제출 서류 도움말',
        relatedLinks: [],
      },
    ]}
  />
));

export const TutorialPanelExample = component$(() => {
  const task = useSignal<string | null>('apply');
  const step = useSignal<string | null>(null);
  const label =
    step.value === 'one'
      ? '신청인 이름'
      : step.value === 'two'
        ? '신청 저장'
        : '없음';
  const move = $((id: string | null) => {
    step.value = id;
    if (id)
      document
        .getElementById(id === 'one' ? 'applicant-name' : 'save-application')
        ?.focus();
  });
  return (
    <>
      <div class="preview-stack preview-beside-panel">
        <label for="applicant-name">신청인 이름</label>
        <input
          id="applicant-name"
          data-active-target={String(step.value === 'one')}
        />
        <div id="applicant-name-after" />
        <Button
          id="save-application"
          variant="secondary"
          size="small"
          data-active-target={String(step.value === 'two')}
        >
          신청 저장
        </Button>
        <div id="save-application-after" />
        <p role="status">현재 대상: {label}</p>
        <Button id="tutorial-fallback" variant="tertiary" size="small">
          도움말로 돌아가기
        </Button>
      </div>
      <TutorialPanel
        defaultOpen={true}
        defaultActivePanel="tutorial"
        startActionId="tutorial-start"
        fallbackFocusId="tutorial-fallback"
        activeTaskId={task.value}
        activeStepId={step.value}
        running={step.value !== null}
        tasks={[
          {
            id: 'apply',
            title: '예제 신청하기',
            steps: [
              {
                id: 'one',
                title: '이름 입력',
                targetId: 'applicant-name',
                instruction: '신청인 이름을 입력하세요',
              },
              {
                id: 'two',
                title: '신청 저장',
                targetId: 'save-application',
                instruction: '저장을 눌러 완료하세요',
              },
            ],
          },
        ]}
        onStart$={({ taskId, stepId }) => {
          task.value = taskId;
          return move(stepId);
        }}
        onTaskChange$={({ id }) => {
          task.value = id;
          step.value = null;
        }}
        onStepChange$={({ id }) => move(id)}
        onStop$={() => {
          step.value = null;
        }}
      />
    </>
  );
});

export const ContextualHelpExample = component$(() => (
  <ContextualHelp
    title="신청 자격 도움말"
    content="신청 자격에 관한 예제 설명입니다."
    triggerLabel="신청 자격 도움말"
    variant="information"
    placement="bottom-start"
  />
));

export const CoachMarkExample = component$(() => {
  const open = useSignal(false);
  return (
    <CoachMark
      open={open.value}
      startActionId="example-tour-start"
      onOpenChange$={detail => {
        open.value = detail.open;
      }}
      steps={[
        {
          id: 'name',
          targetId: 'example-target',
          title: '이름 입력',
          instruction: '신청인 이름을 입력하세요.',
        },
      ]}
      boundaries={[
        {
          targetId: 'example-target',
          insertionBoundaryId: 'example-target-after',
        },
      ]}
    >
      <div class="preview-stack">
        <Button
          id="example-tour-start"
          variant="secondary"
          size="small"
          onClick$={() => {
            open.value = true;
          }}
        >
          따라하기 시작
        </Button>
        <label for="example-target">신청인 이름</label>
        <input id="example-target" />
        <div id="example-target-after">
          <CoachMarkOutlet targetId="example-target" />
        </div>
      </div>
    </CoachMark>
  );
});

export const TooltipExample = component$(() => (
  <Tooltip
    text="신청 도움말을 엽니다"
    relationship="description"
    triggerLabel="신청 도움말"
    triggerId="help-trigger"
    textId="help-tooltip"
    placement="bottom-start"
  />
));

export const TTSExample = component$(() => {
  const state = useSignal<TTSProps['state']>('idle');
  return (
    <>
      <p role="note">
        로컬 음성 안내 시뮬레이션입니다. 실제 음성이나 외부 음성 서비스를
        사용하지 않습니다.
      </p>
      <TTS
        summary="이 페이지는 예제 신청 방법을 안내합니다."
        locale="ko-KR"
        label="음성 안내"
        size="small"
        state={state.value}
        onRequest$={detail => {
          state.value =
            detail.action === 'pause'
              ? 'paused'
              : detail.action === 'stop'
                ? 'idle'
                : 'playing';
        }}
      />
    </>
  );
});

export const LanguageSwitcherExample = component$(() => {
  const locale = useSignal('ko');
  return (
    <>
      <LanguageSwitcher
        currentLocale={locale.value}
        options={[
          {
            locale: 'ko',
            nativeLabel: '한국어',
            translatedLabel: '한국어',
            href: '#local-ko',
          },
          {
            locale: 'en',
            nativeLabel: 'English',
            translatedLabel: '영어',
            href: '#local-en',
          },
        ]}
        onLocaleRequest$={detail => {
          locale.value = detail.locale;
        }}
      />
      <p lang={locale.value}>
        {locale.value === 'ko' ? '한국어 예제' : 'English example'}
      </p>
    </>
  );
});

export const ResizeExample = component$(() => {
  const value = useSignal('100');
  return (
    <>
      <Resize
        value={value.value}
        onValueChange$={detail => {
          value.value = detail.value;
        }}
      />
      <section style={{ 'font-size': `${value.value}%` }}>
        확대된 예제 내용과{' '}
        <Button variant="secondary" size="small">
          작업
        </Button>
      </section>
    </>
  );
});

export const AccessibleMediaExample = component$(() => (
  <AccessibleMedia
    media={{
      kind: 'audio',
      src: '/krds/previews/qwik/local-assets/specimen-audio.wav',
      type: 'audio/wav',
    }}
    captionTracks={[]}
    transcript={{
      content: '약 1초 동안 일정한 높이의 예제 신호음이 들립니다.',
    }}
    title="로컬 예제 미디어"
    controls={true}
    autoplay={false}
  />
));

export const VisuallyHiddenExample = component$(() => (
  <>
    <Button variant="secondary" size="small" aria-describedby="hidden-help">
      신청 확인
    </Button>
    <VisuallyHidden
      id="hidden-help"
      content="신청 내용을 확인하세요"
      lang="ko"
    />
  </>
));

export const BackButtonExample = component$(() => {
  const screen = useSignal('신청 상세');
  return (
    <>
      <BackButton
        label="뒤로가기"
        canGoBack
        onBackRequest$={() => {
          screen.value = '신청 안내';
        }}
      />
      <p role="status">현재 화면: {screen.value}</p>
    </>
  );
});

export const BottomSheetExample = component$(() => {
  const open = useSignal(true);
  const region = useSignal('seoul');
  return (
    <>
      <Button
        id="sheet-opener"
        variant="secondary"
        size="small"
        aria-haspopup="dialog"
        aria-expanded={open.value}
        onClick$={() => {
          open.value = true;
        }}
      >
        지역 선택 열기
      </Button>
      <BottomSheet
        title="지역 선택"
        description="예제 지역을 선택하세요"
        open={open.value}
        dismissOnOutside={false}
        returnFocusId="sheet-opener"
        onOpenChange$={detail => {
          open.value = detail.open;
        }}
      >
        <RadioGroup
          label="거주 지역"
          name="region"
          value={region.value}
          options={[
            { value: 'seoul', label: '서울' },
            { value: 'busan', label: '부산' },
          ]}
          onValueChange$={detail => {
            region.value = detail.value ?? 'seoul';
          }}
        />
      </BottomSheet>
      <p role="status">
        선택 지역: {region.value === 'seoul' ? '서울' : '부산'}
      </p>
    </>
  );
});

export const ToastExample = component$(() => {
  const message = useSignal<ToastProps['message']>(null);
  const saved = useSignal(false);
  return (
    <>
      <Button
        variant="secondary"
        size="small"
        onClick$={() => {
          saved.value = true;
          message.value = {
            id: 'saved',
            text: '신청이 저장되었습니다.',
            tone: 'information',
            persistentResultId: 'example-saved-result',
          };
        }}
      >
        신청 저장
      </Button>
      <p id="example-saved-result">
        {saved.value ? '신청이 저장되었습니다.' : '저장 전입니다.'}
      </p>
      <Toast
        message={message.value}
        onDismiss$={() => {
          message.value = null;
        }}
      />
    </>
  );
});

export const SnackbarExample = component$(() => {
  const message = useSignal<SnackbarProps['message']>({
    id: 'saved',
    title: '저장 완료',
    text: '예제 신청을 저장했습니다.',
  });
  const result = useSignal('저장된 신청');
  return (
    <>
      <Button
        id="snack-origin"
        variant="secondary"
        size="small"
        onClick$={() => {
          message.value = {
            id: 'saved',
            title: '저장 완료',
            text: '예제 신청을 저장했습니다.',
          };
        }}
      >
        신청 저장
      </Button>
      <p role="status">{result.value}</p>
      <Snackbar
        message={message.value}
        durationMs={null}
        fallbackFocusId="snack-origin"
        action={{ kind: 'button', id: 'undo', label: '실행 취소' }}
        onAction$={() => {
          result.value = '저장을 취소했습니다.';
          message.value = null;
        }}
        onDismiss$={() => {
          message.value = null;
        }}
      />
    </>
  );
});

export const TabBarExample = component$(() => (
  <TabBar
    currentId="home"
    items={[
      { id: 'home', label: '홈', href: '#local-home', icon: 'home' },
      { id: 'apply', label: '신청', href: '#local-apply', icon: 'document' },
      {
        id: 'profile',
        label: '내 정보',
        href: '#local-profile',
        icon: 'person',
      },
    ]}
  />
));

export const examples: Record<string, Component<object>> = {
  'accessible-media': AccessibleMediaExample,
  accordion: AccordionExample,
  'back-button': BackButtonExample,
  badge: BadgeExample,
  'bottom-sheet': BottomSheetExample,
  breadcrumb: BreadcrumbExample,
  button: ButtonExample,
  calendar: CalendarExample,
  carousel: CarouselExample,
  checkbox: CheckboxExample,
  'coach-mark': CoachMarkExample,
  'contextual-help': ContextualHelpExample,
  'critical-alert': CriticalAlertExample,
  'date-input': DateInputExample,
  disclosure: DisclosureExample,
  fab: FABExample,
  favicon: FaviconExample,
  'file-upload': FileUploadExample,
  footer: FooterExample,
  header: HeaderExample,
  'help-panel': HelpPanelExample,
  identifier: IdentifierExample,
  image: ImageExample,
  'in-page-navigation': InPageNavigationExample,
  'language-switcher': LanguageSwitcherExample,
  link: LinkExample,
  'main-menu': MainMenuExample,
  masthead: MastheadExample,
  modal: ModalExample,
  'native-select': NativeSelectExample,
  pagination: PaginationExample,
  'quantity-toggle': QuantityToggleExample,
  'radio-group': RadioGroupExample,
  'range-slider': RangeSliderExample,
  resize: ResizeExample,
  'side-navigation': SideNavigationExample,
  'skip-link': SkipLinkExample,
  snackbar: SnackbarExample,
  spinner: SpinnerExample,
  'step-indicator': StepIndicatorExample,
  'structured-list': StructuredListExample,
  switch: SwitchExample,
  'tab-bar': TabBarExample,
  table: TableExample,
  tabs: TabsExample,
  tag: TagExample,
  'text-input': TextInputExample,
  'text-list': TextListExample,
  textarea: TextareaExample,
  toast: ToastExample,
  tooltip: TooltipExample,
  tts: TTSExample,
  'tutorial-panel': TutorialPanelExample,
  'visually-hidden': VisuallyHiddenExample,
};

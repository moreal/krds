import { createSignal } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as K from '@unofficial-krds/solid';

function FormExample(props: { children: JSX.Element }) {
  // The docs sandbox blocks form submission, so results are read from FormData in a click handler.
  const [result, setResult] = createSignal('');
  let form!: HTMLFormElement;
  return (
    <form
      ref={form}
      onSubmit={event => event.preventDefault()}
      onReset={() => setResult('')}
    >
      {props.children}
      <output aria-label="입력 결과">{result()}</output>
      <div class="preview-actions">
        <K.Button
          variant="secondary"
          size="small"
          onClick={() =>
            setResult(JSON.stringify(Object.fromEntries(new FormData(form))))
          }
        >
          입력 확인
        </K.Button>
        <K.Button type="reset" variant="tertiary" size="small">
          입력 초기화
        </K.Button>
      </div>
    </form>
  );
}

const AccessibleMediaProps = {
  media: {
    kind: 'audio',
    src: '/krds/previews/solid/local-assets/specimen-audio.wav',
    type: 'audio/wav',
  },
  captionTracks: [],
  transcript: { content: '약 1초 동안 일정한 높이의 예제 신호음이 들립니다.' },
  title: '로컬 예제 미디어',
  controls: true,
  autoplay: false,
} satisfies K.AccessibleMediaProps;
const AccordionProps = {
  items: [
    { id: 'eligibility', title: '신청 자격', content: '예제 신청 자격 안내' },
    { id: 'documents', title: '제출 서류', content: '예제 제출 서류 안내' },
  ],
  defaultOpenIds: [],
  multiple: true,
  variant: 'default',
} satisfies K.AccordionProps;
const BadgeProps = {
  label: '진행 중',
  appearance: 'outline',
  tone: 'information',
  size: 'medium',
  numeric: false,
} satisfies K.BadgeProps;
const BreadcrumbProps = {
  home: { href: '#local-home', label: '홈' },
  items: [{ id: 'apply', label: '신청', href: '#local-apply' }],
  omitCurrent: true,
  maxVisible: 4,
  currentItem: { id: 'detail', label: '신청 상세' },
} satisfies K.BreadcrumbProps;
const BottomSheetProps = {
  title: '지역 선택',
  description: '예제 지역을 선택하세요',
  dismissOnOutside: false,
} satisfies Partial<K.BottomSheetProps>;
const CarouselProps = {
  items: [
    { id: 'a', label: '신청 안내', content: '첫 번째 신청 안내' },
    { id: 'b', label: '서류 안내', content: '두 번째 서류 안내' },
    { id: 'c', label: '문의 안내', content: '세 번째 문의 안내' },
  ],
  defaultIndex: 0,
  layout: 'single',
  autoplay: true,
  intervalMs: 6000,
  loop: false,
} satisfies Partial<K.CarouselProps>;
const CheckboxProps = {
  label: '이용약관 동의',
  name: 'consent',
  defaultChecked: false,
  indeterminate: false,
  value: 'agreed',
} satisfies K.CheckboxProps;
const ContextualHelpProps = {
  title: '신청 자격 도움말',
  content: '신청 자격에 관한 예제 설명입니다.',
  triggerLabel: '신청 자격 도움말',
  defaultOpen: false,
  variant: 'information',
  placement: 'bottom-start',
} satisfies K.ContextualHelpProps;
const CriticalAlertProps = {
  urgency: 'high',
  label: '긴급 안내',
  message: '예제 점검으로 신청이 잠시 중단됩니다.',
  details: {
    href: '#local-maintenance',
    label: '점검 상세 안내',
    destinationTitle: '점검 상세 안내',
  },
} satisfies K.CriticalAlertProps;
const DisclosureProps = {
  label: '신청 도움말',
  contentId: 'application-help',
  defaultOpen: false,
} satisfies K.DisclosureProps;
const FABProps = { label: '새 신청', icon: 'plus' } satisfies Partial<K.FABProps>;
const FaviconProps = {
  light: {
    href: '/krds/previews/solid/local-assets/specimen-icon-light.svg',
    type: 'image/svg+xml',
    sizes: 'any',
  },
  dark: {
    href: '/krds/previews/solid/local-assets/specimen-icon-dark.svg',
    type: 'image/svg+xml',
    sizes: 'any',
  },
} satisfies K.FaviconProps;
const serviceHeader = {
  home: {
    href: '#local-home',
    label: '예제 서비스 홈',
    logo: {
      src: '/krds/previews/solid/local-assets/specimen-logo.svg',
      alt: '예제 서비스 홈',
    },
  },
  utilityItems: [],
  mainNavigation: [],
} satisfies K.HeaderProps;
const serviceFooter = {
  serviceLogo: {
    src: '/krds/previews/solid/local-assets/specimen-logo.svg',
    alt: '예제 서비스',
  },
  contacts: [{ label: '예제 문의', text: '로컬 예제 연락처' }],
  utilityLinks: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
  privacyPolicy: { href: '#local-privacy', label: '개인정보처리방침' },
  policyLinks: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
  copyrightText: 'Independent local specimen',
} satisfies K.FooterProps;
const HeaderProps = {
  home: {
    href: '#local-home',
    label: '예제 서비스 홈',
    logo: {
      src: '/krds/previews/solid/local-assets/specimen-logo.svg',
      alt: '예제 서비스 홈',
    },
  },
  utilityItems: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
  mainNavigation: [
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
  ],
  actionLayout: 'horizontal',
  sticky: false,
} satisfies K.HeaderProps;
const operatingInstitution = {
  institutionName: '독립 예제 운영기관',
  logo: {
    src: '/krds/previews/solid/local-assets/specimen-logo.svg',
    alt: '독립 예제 운영기관',
  },
  relationshipText: '독립 예제 운영기관이 운영하는 예제 서비스입니다.',
  theme: 'light',
} satisfies K.IdentifierProps;
const ImageProps = {
  src: '/krds/previews/solid/local-assets/example-landscape.svg',
  alt: '산과 강이 있는 독립 예제 그림',
  width: 640,
  height: 360,
  loading: 'eager',
} satisfies K.ImageProps;
const ImageFailureProps = {
  src: '/krds/previews/solid/local-assets/intentional-missing-image.svg',
  alt: '불러올 수 없는 예제 그림',
  width: 640,
  height: 360,
  loading: 'eager',
} satisfies K.ImageProps;
const InPageNavigationProps = {
  sections: [
    { id: 'overview', label: '신청 개요' },
    { id: 'requirements', label: '신청 조건' },
  ],
  title: '이 페이지의 구성',
  narrowMode: 'inline',
} satisfies Partial<K.InPageNavigationProps>;
const LinkProps = {
  href: '#local-application',
  label: '신청 안내',
  appearance: 'basic',
  size: 'medium',
  underline: true,
} satisfies K.LinkProps;
const MainMenuProps = {
  items: [
    { id: 'home', label: '홈', href: '#local-home' },
    { id: 'support', label: '지원', href: '#local-support' },
  ],
  currentId: 'home',
  defaultExpandedId: null,
  defaultMobileOpen: false,
} satisfies K.MainMenuProps;
const QuantityToggleProps = {
  label: '신청 수량',
  name: 'quantity',
  min: 0,
  max: 10,
  step: 1,
  defaultValue: 2,
  unit: '개',
} satisfies K.QuantityToggleProps;
const RadioGroupProps = {
  label: '거주 지역',
  name: 'region',
  options: [
    { value: 'seoul', label: '서울' },
    { value: 'busan', label: '부산' },
    { value: 'jeju', label: '제주', disabled: true },
  ],
  defaultValue: null,
  size: 'medium',
  appearance: 'default',
} satisfies K.RadioGroupProps;
const RangeSliderProps = {
  label: '예제 비율',
  name: 'ratio',
  min: 0,
  max: 100,
  step: 10,
  defaultValue: 50,
} satisfies K.RangeSliderProps;
const SideNavigationProps = {
  items: [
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
  ],
  currentId: 'apply-new',
  defaultExpandedIds: ['apply'],
} satisfies K.SideNavigationProps;
const SpinnerProps = {
  pending: true,
  label: '신청 내역 불러오는 중',
  completionMessage: '신청 내역을 불러왔습니다.',
  size: 'medium',
  value: 40,
} satisfies K.SpinnerProps;
const StepIndicatorProps = {
  steps: [
    { id: 'a', label: '약관 확인', status: 'complete' },
    { id: 'b', label: '정보 입력', status: 'current' },
    { id: 'c', label: '신청 완료', status: 'pending' },
  ],
  mode: 'sequential',
} satisfies K.StepIndicatorProps;
const StructuredListProps = {
  items: [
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
  ],
  variant: 'list',
} satisfies K.StructuredListProps;
const SwitchProps = {
  label: '예제 알림 받기',
  name: 'notification',
  defaultChecked: false,
  size: 'medium',
} satisfies K.SwitchProps;
const TabBarProps = {
  items: [
    { id: 'home', label: '홈', href: '#local-home', icon: 'home' },
    { id: 'apply', label: '신청', href: '#local-apply', icon: 'document' },
    { id: 'profile', label: '내 정보', href: '#local-profile', icon: 'person' },
  ],
  currentId: 'home',
} satisfies K.TabBarProps;
const TableProps = {
  caption: '예제 신청 내역',
  columns: [
    { id: 'name', label: '신청명', kind: 'text' },
    { id: 'count', label: '수량', kind: 'number' },
  ],
  rowHeaderColumnId: 'name',
  rows: [
    { id: 'a', cells: { name: '신청 가', count: 2 } },
    { id: 'b', cells: { name: '신청 나', count: 1 } },
  ],
} satisfies K.TableProps;
const TagProps = {
  items: [
    { id: 'a', label: '서울', href: '#local-seoul' },
    { id: 'b', label: '부산', href: '#local-busan' },
  ],
} satisfies K.TagProps;
const TextInputProps = {
  label: '신청인 이름',
  name: 'applicant',
  defaultValue: '',
  type: 'text',
  size: 'medium',
  status: 'error',
  autocomplete: 'name',
  errorId: 'name-error',
} satisfies K.TextInputProps;
const TextListProps = {
  ordered: true,
  items: [
    { id: 'one', content: '신청 조건 확인' },
    { id: 'two', content: '제출 서류 준비' },
  ],
} satisfies K.TextListProps;
const TextareaProps = {
  label: '신청 사유',
  name: 'reason',
  defaultValue: '',
  rows: 5,
  disabled: false,
  readOnly: false,
} satisfies K.TextareaProps;
const TooltipProps = {
  text: '신청 도움말을 엽니다',
  relationship: 'description',
  triggerLabel: '신청 도움말',
  triggerId: 'help-trigger',
  textId: 'help-tooltip',
  defaultOpen: false,
  placement: 'bottom-start',
} satisfies K.TooltipProps;
const VisuallyHiddenProps = {
  id: 'hidden-help',
  content: '신청 내용을 확인하세요',
  variant: 'text',
  lang: 'ko',
} satisfies K.VisuallyHiddenProps;
const TutorialPanelProps = {
  tasks: [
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
  ],
  activeTaskId: 'apply',
  startActionId: 'tutorial-start',
  fallbackFocusId: 'tutorial-fallback',
  defaultOpen: true,
  defaultActivePanel: 'tutorial',
} satisfies Partial<K.TutorialPanelProps>;
const HelpPanelProps = {
  defaultOpen: true,
  topics: [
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
  ],
} satisfies K.HelpPanelProps;
const CoachMarkProps = {
  steps: [
    {
      id: 'name',
      targetId: 'example-target',
      title: '이름 입력',
      instruction: '신청인 이름을 입력하세요.',
    },
  ],
  boundaries: [
    { targetId: 'example-target', insertionBoundaryId: 'example-target-after' },
  ],
  startActionId: 'example-tour-start',
} satisfies Partial<K.CoachMarkProps>;
const FileUploadProps = {
  label: '첨부 서류',
  name: 'documents',
  multiple: true,
  accept: '.txt,.pdf',
  maxFiles: 3,
  maxBytes: 1048576,
} satisfies Partial<K.FileUploadProps>;
const LanguageSwitcherProps = {
  options: [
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
  ],
  defaultOpen: false,
} satisfies Partial<K.LanguageSwitcherProps>;

const TTSProps = {
  summary: '이 페이지는 예제 신청 방법을 안내합니다.',
  locale: 'ko-KR',
  label: '음성 안내',
  size: 'small',
  iconOnly: false,
} satisfies Partial<K.TTSProps>;

const SnackbarProps = {
  message: {
    id: 'saved',
    title: '저장 완료',
    text: '예제 신청을 저장했습니다.',
  },
  durationMs: null,
} satisfies Partial<K.SnackbarProps>;
const ToastProps = { durationMs: 3000 } satisfies Partial<K.ToastProps>;
const PaginationProps = { pageCount: 12 } satisfies Partial<K.PaginationProps>;
export function AccessibleMediaExample() {
  return <K.AccessibleMedia {...AccessibleMediaProps} />;
}
export function AccordionExample() {
  return <K.Accordion {...AccordionProps} />;
}
export function BadgeExample() {
  return <K.Badge {...BadgeProps} />;
}
export function BreadcrumbExample() {
  return <K.Breadcrumb {...BreadcrumbProps} />;
}
export function CriticalAlertExample() {
  return <K.CriticalAlert {...CriticalAlertProps} />;
}
export function DisclosureExample() {
  return (
    <K.Disclosure {...DisclosureProps}>
      신청서를 작성하는 방법입니다.
    </K.Disclosure>
  );
}
export function ContextualHelpExample() {
  return <K.ContextualHelp {...ContextualHelpProps} />;
}
export function FooterExample() {
  return (
    <>
      <K.SkipLink
        links={[
          { id: 'main', label: '본문 바로가기', targetId: 'main-content' },
        ]}
      />
      <K.Header {...serviceHeader} />
      <main id="main-content" tabindex={-1}>
        <h2>독립 로컬 예제</h2>
      </main>
      <K.Footer {...serviceFooter} />
    </>
  );
}
export function HeaderExample() {
  return (
    <>
      <K.SkipLink
        links={[
          { id: 'main', label: '본문 바로가기', targetId: 'main-content' },
        ]}
      />
      <K.Header {...HeaderProps} />
      <main id="main-content" tabindex={-1}>
        <h1>예제 신청 서비스</h1>
        <p>지역별 신청 정보를 확인하세요.</p>
      </main>
    </>
  );
}
export function IdentifierExample() {
  return (
    <>
      <p role="note">
        공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가
        아닙니다.
      </p>
      <K.SkipLink
        links={[
          { id: 'main', label: '본문 바로가기', targetId: 'main-content' },
        ]}
      />
      <K.Masthead governmentService />
      <K.Header {...serviceHeader} />
      <main id="main-content" tabindex={-1}>
        <h2>독립 로컬 예제</h2>
      </main>
      <K.Footer {...serviceFooter} institution={operatingInstitution} />
    </>
  );
}
export function ImageExample() {
  return (
    <div class="preview-stack">
      <K.Image {...ImageProps} />
      <K.Image {...ImageFailureProps} />
    </div>
  );
}
export function LinkExample() {
  return <K.Link {...LinkProps} />;
}
export function MainMenuExample() {
  return <K.MainMenu {...MainMenuProps} />;
}
export function MastheadExample() {
  return (
    <>
      <p role="note">
        공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가
        아닙니다.
      </p>
      <K.SkipLink
        links={[
          { id: 'main', label: '본문 바로가기', targetId: 'main-content' },
        ]}
      />
      <K.Masthead governmentService />
      <K.Header {...serviceHeader} />
      <main id="main-content" tabindex={-1}>
        <h2>독립 로컬 예제</h2>
      </main>
    </>
  );
}
export function SideNavigationExample() {
  return <K.SideNavigation {...SideNavigationProps} />;
}
export function SkipLinkExample() {
  return (
    <>
      <K.SkipLink
        links={[
          { id: 'main', label: '본문 바로가기', targetId: 'main-content' },
        ]}
      />
      <K.Header {...serviceHeader} />
      <main id="main-content" tabindex={-1}>
        <h2>신청 본문</h2>
        <K.Button variant="secondary" size="small">
          신청서 작성
        </K.Button>
      </main>
    </>
  );
}
export function StepIndicatorExample() {
  return <K.StepIndicator {...StepIndicatorProps} />;
}
export function StructuredListExample() {
  return <K.StructuredList {...StructuredListProps} />;
}
export function TabBarExample() {
  return <K.TabBar {...TabBarProps} />;
}
export function TableExample() {
  return <K.Table {...TableProps} />;
}
export function TextListExample() {
  return <K.TextList {...TextListProps} />;
}
export function TooltipExample() {
  return <K.Tooltip {...TooltipProps} />;
}
export function VisuallyHiddenExample() {
  return (
    <>
      <K.Button variant="secondary" size="small" aria-describedby="hidden-help">
        신청 확인
      </K.Button>
      <K.VisuallyHidden {...VisuallyHiddenProps} />
    </>
  );
}
export function FaviconExample() {
  return (
    <>
      <K.Favicon {...FaviconProps} />
      <p>이 예제 문서의 탭 아이콘을 로컬 이미지로 설정했습니다.</p>
      <img
        src="/krds/previews/solid/local-assets/specimen-icon-light.svg"
        width="48"
        height="48"
        alt="로컬 예제 탭 아이콘 미리보기"
      />
    </>
  );
}
export function InPageNavigationExample() {
  const [activeId, setActiveId] = createSignal('overview');
  return (
    <div class="preview-outline">
      <K.InPageNavigation
        {...InPageNavigationProps}
        activeId={activeId()}
        onActiveChange={({ id }) => setActiveId(id)}
      />
      <article>
        <section id="overview" style={{ 'min-height': '400px' }} tabindex={-1}>
          <h2>신청 개요</h2>
          <p>예제 신청 서비스의 개요입니다.</p>
        </section>
        <section
          id="requirements"
          style={{ 'min-height': '400px' }}
          tabindex={-1}
        >
          <h2>신청 조건</h2>
          <p>거주 지역과 제출 서류를 확인하세요.</p>
        </section>
      </article>
    </div>
  );
}
export function PaginationExample() {
  const [page, setPage] = createSignal(1);
  return (
    <K.Pagination
      page={page()}
      pageCount={12}
      variant="number-links"
      hrefForPage={next => `#local-results-${next}`}
      onPageChange={({ page }) => setPage(page)}
    />
  );
}
export function CarouselExample() {
  const [requests, setRequests] = createSignal(0);
  return (
    <>
      <K.Carousel
        {...CarouselProps}
        onPlayingChange={() => setRequests(n => n + 1)}
      />
      <p role="status">자동 재생 요청 {requests()}회</p>
    </>
  );
}
export function FABExample() {
  const [count, setCount] = createSignal(0);
  return (
    <>
      <K.FAB {...FABProps} onAction={() => setCount(n => n + 1)} />
      <p role="status">새 신청 {count()}건</p>
    </>
  );
}
export function RadioGroupExample() {
  return (
    <FormExample>
      <K.RadioGroup {...RadioGroupProps} />
    </FormExample>
  );
}
export function CheckboxExample() {
  return (
    <FormExample>
      <K.Checkbox {...CheckboxProps} />
    </FormExample>
  );
}
export function SwitchExample() {
  return (
    <FormExample>
      <K.Switch {...SwitchProps} />
    </FormExample>
  );
}
export function TextareaExample() {
  return (
    <FormExample>
      <K.Textarea {...TextareaProps} />
    </FormExample>
  );
}
export function TextInputExample() {
  const [note, setNote] = createSignal('');
  return (
    <>
      <FormExample>
        <K.TextInput
          {...TextInputProps}
          iconAction={{
            label: '이름 입력 안내',
            onAction: () => setNote('이름 입력 안내를 열었습니다.'),
          }}
        />
        <p id="name-error">신청인 이름을 입력하세요.</p>
      </FormExample>
      <p role="status">{note()}</p>
    </>
  );
}
export function RangeSliderExample() {
  return (
    <FormExample>
      <K.RangeSlider {...RangeSliderProps} />
    </FormExample>
  );
}
export function QuantityToggleExample() {
  return (
    <FormExample>
      <K.QuantityToggle {...QuantityToggleProps} />
    </FormExample>
  );
}
const regions = [
  { id: 'a', label: '서울' },
  { id: 'b', label: '부산' },
  { id: 'c', label: '대구' },
  { id: 'd', label: '인천' },
  { id: 'e', label: '광주' },
];
export function TagExample() {
  const [ids, setIds] = createSignal<readonly string[]>([]);
  return (
    <>
      <K.Tag
        items={regions}
        visibleCount={3}
        mode="toggle"
        selectedIds={ids()}
        onSelectionChange={({ ids }) => setIds(ids)}
      />
      <p role="status">
        선택 지역:{' '}
        {regions
          .filter(({ id }) => ids().includes(id))
          .map(({ label }) => label)
          .join(', ') || '없음'}
      </p>
    </>
  );
}
export function SpinnerExample() {
  const [done, setDone] = createSignal(false);
  return (
    <div class="preview-stack">
      <K.Spinner
        {...SpinnerProps}
        pending={!done()}
        value={done() ? 100 : 40}
      />
      <K.Button
        variant="secondary"
        size="small"
        onClick={() => setDone(true)}
        disabled={done()}
      >
        작업 완료
      </K.Button>
    </div>
  );
}
export function HelpPanelExample() {
  return <K.HelpPanel {...HelpPanelProps} />;
}
const tutorialTargets: Record<string, { id: string; label: string }> = {
  one: { id: 'applicant-name', label: '신청인 이름' },
  two: { id: 'save-application', label: '신청 저장' },
};
export function TutorialPanelExample() {
  const [task, setTask] = createSignal<string | null>('apply');
  const [step, setStep] = createSignal<string | null>(null);
  const move = (id: string | null) => {
    setStep(id);
    if (id) document.getElementById(tutorialTargets[id].id)?.focus();
  };
  return (
    <>
      <div class="preview-stack preview-beside-panel">
        <label for="applicant-name">신청인 이름</label>
        <input
          id="applicant-name"
          data-active-target={String(step() === 'one')}
        />
        <div id="applicant-name-after" />
        <K.Button
          id="save-application"
          variant="secondary"
          size="small"
          data-active-target={String(step() === 'two')}
        >
          신청 저장
        </K.Button>
        <div id="save-application-after" />
        <p role="status">
          현재 대상: {step() ? tutorialTargets[step()!].label : '없음'}
        </p>
        <K.Button id="tutorial-fallback" variant="tertiary" size="small">
          도움말로 돌아가기
        </K.Button>
      </div>
      <K.TutorialPanel
        {...TutorialPanelProps}
        running={step() !== null}
        activeTaskId={task()}
        activeStepId={step()}
        onStart={({ taskId, stepId }) => {
          setTask(taskId);
          move(stepId);
        }}
        onTaskChange={({ id }) => {
          setTask(id);
          setStep(null);
        }}
        onStepChange={({ id }) => move(id)}
        onStop={() => setStep(null)}
      />
    </>
  );
}
export function CoachMarkExample() {
  const [open, setOpen] = createSignal(false);
  return (
    <>
      <div class="preview-stack">
        <K.Button
          id="example-tour-start"
          variant="secondary"
          size="small"
          onClick={() => setOpen(true)}
        >
          따라하기 시작
        </K.Button>
        <label for="example-target">신청인 이름</label>
        <input id="example-target" />
        <div id="example-target-after" />
      </div>
      <K.CoachMark
        {...CoachMarkProps}
        open={open()}
        onOpenChange={({ open }) => setOpen(open)}
      />
    </>
  );
}
export function TTSExample() {
  const [state, setState] = createSignal<K.TTSProps['state']>('idle');
  return (
    <>
      <p role="note">
        로컬 음성 안내 시뮬레이션입니다. 실제 음성이나 외부 음성 서비스를
        사용하지 않습니다.
      </p>
      <K.TTS
        {...TTSProps}
        state={state()}
        onRequest={({ action }) =>
          setState(
            action === 'pause'
              ? 'paused'
              : action === 'stop'
                ? 'idle'
                : 'playing',
          )
        }
      />
    </>
  );
}
const storedFiles = [
  {
    id: 'stored',
    name: '주민등록등본.pdf',
    size: 17408,
    downloadHref: '#local-download',
    viewHref: '#local-view',
  },
];
export function FileUploadExample() {
  const [files, setFiles] = createSignal<K.FileUploadProps['files']>([]);
  return (
    <>
      <K.FileUpload
        {...FileUploadProps}
        files={files()}
        storedFiles={storedFiles}
        onFilesChange={({ value }) => setFiles(value)}
      />
      <p role="status">{`선택한 파일: ${
        files()
          .map(({ file }) => file.name)
          .join(', ') || '없음'
      }`}</p>
    </>
  );
}
export function LanguageSwitcherExample() {
  const [locale, setLocale] = createSignal('ko');
  return (
    <>
      <K.LanguageSwitcher
        {...LanguageSwitcherProps}
        currentLocale={locale()}
        onLocaleRequest={({ locale }) => setLocale(locale)}
      />
      <p lang={locale()}>
        {locale() === 'ko' ? '한국어 예제' : 'English example'}
      </p>
    </>
  );
}
export function ResizeExample() {
  const [value, setValue] = createSignal('100');
  return (
    <>
      <K.Resize
        value={value()}
        onValueChange={({ value }) => setValue(value)}
      />
      <section style={{ 'font-size': `${value()}%` }}>
        확대된 예제 내용과{' '}
        <K.Button variant="secondary" size="small">
          작업
        </K.Button>
      </section>
    </>
  );
}
export function BackButtonExample() {
  const [screen, setScreen] = createSignal('신청 상세');
  return (
    <>
      <K.BackButton
        label="뒤로가기"
        canGoBack
        onBackRequest={() => setScreen('신청 안내')}
      />
      <p role="status">현재 화면: {screen()}</p>
    </>
  );
}
export function BottomSheetExample() {
  const [open, setOpen] = createSignal(true);
  const [region, setRegion] = createSignal<string | null>('seoul');
  return (
    <>
      <K.Button
        id="sheet-opener"
        variant="secondary"
        size="small"
        aria-haspopup="dialog"
        aria-expanded={open() ? 'true' : 'false'}
        onClick={() => setOpen(true)}
      >
        지역 선택 열기
      </K.Button>
      <K.BottomSheet
        {...BottomSheetProps}
        open={open()}
        returnFocusId="sheet-opener"
        onOpenChange={({ open }) => setOpen(open)}
      >
        <K.RadioGroup
          label="거주 지역"
          name="region"
          options={[
            { value: 'seoul', label: '서울' },
            { value: 'busan', label: '부산' },
          ]}
          value={region()}
          onValueChange={({ value }) => setRegion(value)}
        />
      </K.BottomSheet>
      <p role="status">선택 지역: {region() === 'seoul' ? '서울' : '부산'}</p>
    </>
  );
}
export function ToastExample() {
  const [message, setMessage] = createSignal<K.ToastProps['message']>(null);
  const [saved, setSaved] = createSignal(false);
  return (
    <>
      <K.Button
        variant="secondary"
        size="small"
        onClick={() => {
          setSaved(true);
          setMessage({
            id: 'saved',
            text: '신청이 저장되었습니다.',
            tone: 'information',
            persistentResultId: 'example-saved-result',
          });
        }}
      >
        신청 저장
      </K.Button>
      <p id="example-saved-result">
        {saved() ? '신청이 저장되었습니다.' : '저장 전입니다.'}
      </p>
      <K.Toast
        {...ToastProps}
        message={message()}
        onDismiss={() => setMessage(null)}
      />
    </>
  );
}
export function SnackbarExample() {
  const [message, setMessage] = createSignal<K.SnackbarProps['message']>({
    id: 'saved',
    title: '저장 완료',
    text: '예제 신청을 저장했습니다.',
  });
  const [result, setResult] = createSignal('저장된 신청');
  return (
    <>
      <K.Button
        variant="secondary"
        size="small"
        id="snack-origin"
        onClick={() =>
          setMessage({
            id: 'saved',
            title: '저장 완료',
            text: '예제 신청을 저장했습니다.',
          })
        }
      >
        신청 저장
      </K.Button>
      <p role="status">{result()}</p>
      <K.Snackbar
        message={message()}
        action={{ kind: 'button', id: 'undo', label: '실행 취소' }}
        onAction={() => {
          setResult('저장을 취소했습니다.');
          setMessage(null);
        }}
        onDismiss={() => setMessage(null)}
        durationMs={null}
        fallbackFocusId="snack-origin"
      />
    </>
  );
}
export function NativeSelectExample() {
  return (
    <FormExample>
      <K.NativeSelect
        label="지역"
        name="region"
        options={[
          { value: 'seoul', label: '서울' },
          { value: 'busan', label: '부산' },
        ]}
        defaultValue="seoul"
      />
    </FormExample>
  );
}

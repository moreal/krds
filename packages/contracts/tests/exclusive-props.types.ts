import type { AccessibleName, ActionName, CalendarSelection, CoachMarkBoundary, CoachMarkStep, ControlledOpen, ControlledText, ControlledValue, DateSelection, FABAction, FileRecord, FullCatalogContractMap, HiddenText, LinkTagItem, ModalExit, MonthNames, NavigationItem, NestedTextListItem, PaginationContract, PassiveCoachMarkStep, TagItem, TextListItem, TutorialPanelContract, WeekdayNames, WrittenAlt } from '../src/index.js';

type ControlledName<Default> = Default extends `default${infer Name}` ? Uncapitalize<Name> : never;
type Accepts<Props, Name> = Name extends keyof Props ? ([NonNullable<Props[Name]>] extends [never] ? false : true) : false;
type DefaultsAcceptedWithControlled<Props> = Props extends unknown
  ? { [Default in Extract<keyof Props, `default${string}`>]: Accepts<Props, Default> extends true ? (Accepts<Props, ControlledName<Default>> extends true ? Default : never) : never }[Extract<keyof Props, `default${string}`>]
  : never;
type Offenders = { [Id in keyof FullCatalogContractMap]: [DefaultsAcceptedWithControlled<FullCatalogContractMap[Id]>] extends [never] ? never : Id }[keyof FullCatalogContractMap];

type Expect<Condition extends true> = Condition;
export type EveryContractSeparatesControlledFromDefault = Expect<[Offenders] extends [never] ? true : false>;
export type TheCheckIsNotVacuous = Expect<[DefaultsAcceptedWithControlled<{ open?: boolean; defaultOpen?: boolean }>] extends [never] ? false : true>;

export const controlled: ControlledOpen = { open: true, onOpenChange: () => {} };
// @ts-expect-error
export const stuckOpen: ControlledOpen = { open: true };
export const uncontrolled: ControlledOpen = { defaultOpen: true };
export const neither: ControlledOpen = {};
declare const maybeOpen: boolean | undefined;
export const forwarded: ControlledOpen = { open: maybeOpen, onOpenChange: () => {} };
// @ts-expect-error
export const both: ControlledOpen = { open: true, defaultOpen: true };

declare const pagination: Pick<PaginationContract, 'pageCount' | 'hrefForPage'>;
// @ts-expect-error
export const bothPages: PaginationContract = { ...pagination, page: 1, defaultPage: 1 };

declare const tutorial: Pick<TutorialPanelContract, 'tasks' | 'activeTaskId' | 'activeStepId' | 'startActionId' | 'onTaskChange' | 'onStepChange'>;
declare const listen: () => void;
export const mixed: TutorialPanelContract = { ...tutorial, open: true, onOpenChange: listen, defaultRunning: false, activePanel: 'help', onActivePanelChange: listen };
// @ts-expect-error
export const bothRunning: TutorialPanelContract = { ...tutorial, open: true, onOpenChange: listen, onStop: listen, running: true, defaultRunning: true };

type Fits<Contract, Props> = Props extends Contract ? true : false;
type Rejects<Contract, Props> = Fits<Contract, Props> extends true ? false : true;
type Of<Id extends keyof FullCatalogContractMap> = FullCatalogContractMap[Id];
type With<Id extends keyof FullCatalogContractMap, Shared extends string, Props> = Pick<Of<Id>, Extract<keyof Of<Id>, Shared>> & Props;
type Run = () => void;
type Confirm = () => boolean;
type Listen = (detail: never) => void;
type Range = { start: string; end: string };

export type DateValueFollowsMode = Expect<Fits<DateSelection, { value: string; mode?: 'single'; onValueChange: Run }>>;
export type RangeValueFollowsMode = Expect<Fits<DateSelection, { value: Range; mode: 'range'; onValueChange: Run }>>;
export type SingleRejectsRange = Expect<Rejects<DateSelection, { value: Range; mode: 'single'; onValueChange: Run }>>;
export type RangeRejectsSingle = Expect<Rejects<DateSelection, { value: string; mode: 'range'; onValueChange: Run }>>;
export type RangeRejectsOneEnd = Expect<Rejects<DateSelection, { value: { start: string; end: null }; mode: 'range'; onValueChange: Run }>>;

export type NameFromLabel = Expect<Fits<AccessibleName<string>, { label: string }>>;
export type NameFromReference = Expect<Fits<AccessibleName<string>, { 'aria-labelledby': string }>>;
export type NameIsRequired = Expect<Rejects<AccessibleName<string>, { label?: string }>>;

type Crumbs<Props> = With<'breadcrumb', 'items' | 'home', Props>;
export type CurrentItemMayBeOmitted = Expect<Fits<Of<'breadcrumb'>, Crumbs<{ omitCurrent: true }>>>;
export type ShownCurrentItemIsRequired = Expect<Rejects<Of<'breadcrumb'>, Crumbs<{ omitCurrent: false }>>>;

type Pages<Props> = { pageCount: number; hrefForPage: (page: number) => string } & Props;
type LoadMore = { shown: number; total: number; pending: boolean; onLoadMore: Run };
export type LoadMoreFits = Expect<Fits<Of<'pagination'>, { variant: 'load-more'; loadMore: LoadMore }>>;
export type LoadMoreHasNoPages = Expect<Rejects<Of<'pagination'>, Pages<{ variant: 'load-more'; loadMore: LoadMore }>>>;
export type NumbersFit = Expect<Fits<Of<'pagination'>, Pages<{ page: number }>>>;
export type LoadMoreIsRequired = Expect<Rejects<Of<'pagination'>, { variant: 'load-more' }>>;
export type NumbersRejectLoadMore = Expect<Rejects<Of<'pagination'>, Pages<{ variant: 'number-links'; loadMore: LoadMore }>>>;

export type DecorativeImageHasEmptyAlt = Expect<Fits<Of<'image'>, { src: string; alt: ''; decorative: true }>>;
export type DecorativeImageRejectsAlt = Expect<Rejects<Of<'image'>, { src: string; alt: 'text'; decorative: true }>>;

type Slides<Props> = With<'carousel', 'items', Props>;
export type AutoplayFits = Expect<Fits<Of<'carousel'>, Slides<{ autoplay: true }>>>;
export type AutoplayRejectsPlaying = Expect<Rejects<Of<'carousel'>, Slides<{ autoplay: true; playing: true }>>>;
export type AutoplayRejectsDefaultPlaying = Expect<Rejects<Of<'carousel'>, Slides<{ autoplay: true; defaultPlaying: true }>>>;

export type OrderedListRejectsMarker = Expect<Rejects<Of<'text-list'>, With<'text-list', 'items', { ordered: true; marker: 'dot' }>>>;

type Actions = readonly [FABAction, FABAction];
type Fab<Props> = With<'fab', 'label' | 'icon', Props>;
export type ExpandingFabFits = Expect<Fits<Of<'fab'>, Fab<{ actions: Actions; defaultExpanded: true }>>>;
export type ExpandingFabRejectsAction = Expect<Rejects<Of<'fab'>, Fab<{ actions: Actions; onAction: Run }>>>;
export type SingleFabRejectsExpanded = Expect<Rejects<Of<'fab'>, Fab<{ onAction: Run; expanded: true }>>>;

export type LinkTagsNeedHref = Expect<Rejects<Of<'tag'>, { items: readonly TagItem[]; mode: 'link' }>>;
export type LinkTagsFit = Expect<Fits<Of<'tag'>, { items: readonly LinkTagItem[]; mode: 'link' }>>;
export type StaticTagsRejectSelection = Expect<Rejects<Of<'tag'>, { items: readonly TagItem[]; mode: 'static'; selectedIds: readonly string[] }>>;
export type ToggleTagsRejectRemoval = Expect<Rejects<Of<'tag'>, { items: readonly TagItem[]; mode: 'toggle'; onRemove: Run }>>;
export type OnlyAddFilterHasAppliedBar = Expect<Rejects<Of<'tag'>, { items: readonly TagItem[]; mode: 'removable'; appliedBarId: string }>>;

type Tour<Props> = { boundaries: readonly CoachMarkBoundary[]; startActionId: string } & Props;
type Passive = readonly [PassiveCoachMarkStep];
export type StoppableTourFits = Expect<Fits<Of<'coach-mark'>, Tour<{ steps: Passive; open: boolean; onStop: Run }>>>;
export type OnStopNeedsOpen = Expect<Rejects<Of<'coach-mark'>, Tour<{ steps: Passive; onStop: Run }>>>;
export type OnStopRejectsOnOpenChange = Expect<Rejects<Of<'coach-mark'>, Tour<{ steps: Passive; open: boolean; onStop: Run; onOpenChange: Run }>>>;
export type ActionStepsNeedAHandler = Expect<Rejects<Of<'coach-mark'>, Tour<{ steps: readonly [CoachMarkStep] }>>>;
export type HandledActionStepsFit = Expect<Fits<Of<'coach-mark'>, Tour<{ steps: readonly [CoachMarkStep]; onTargetAction: Confirm }>>>;

type Tip<Props> = { text: string; triggerId: string; textId: string } & Props;
export type DescriptionNeedsTriggerLabel = Expect<Rejects<Of<'tooltip'>, Tip<{ relationship: 'description' }>>>;
export type LabelRejectsTriggerLabel = Expect<Rejects<Of<'tooltip'>, Tip<{ relationship: 'label'; triggerLabel: string }>>>;

type Upload<Props> = With<'file-upload', 'files' | 'name' | 'label' | 'onFilesChange', Props>;
export type SeveralFilesMayBeLimited = Expect<Fits<Of<'file-upload'>, Upload<{ multiple: true; maxFiles: 3 }>>>;
export type OneFileRejectsMaxFiles = Expect<Rejects<Of<'file-upload'>, Upload<{ multiple: false; maxFiles: 3 }>>>;

export type QueryHandlerNeedsQuery = Expect<Rejects<Of<'main-menu'>, With<'main-menu', 'items', { onQueryChange: Run }>>>;

type Track = { src: string; lang: string; label: string };
type Media<Props> = { title: string; transcript: { content: string } } & Props;
export type VideoTakesPoster = Expect<Fits<Of<'accessible-media'>, Media<{ media: { kind: 'multimedia'; src: string; type: string; poster: string }; captionTracks: readonly [Track] }>>>;
export type AudioRejectsPoster = Expect<Rejects<Of<'accessible-media'>, Media<{ media: { kind: 'audio'; src: string; type: string; poster: string } }>>>;
export type TranscriptHasOneSource = Expect<Rejects<Of<'accessible-media'>['transcript'], { content: string; href: string }>>;

export type AssociationNeedsId = Expect<Rejects<Of<'visually-hidden'>, { content: string; variant: 'aria-association' }>>;

type Back<Props> = { canGoBack: boolean; onBackRequest: Run } & Props;
export type DirtyFormNeedsConfirmation = Expect<Rejects<Of<'back-button'>, Back<{ dirty: true }>>>;
export type ConfirmedDirtyFormFits = Expect<Fits<Of<'back-button'>, Back<{ dirty: true; requestConfirmation: Confirm }>>>;
export type LabelTipFits = Expect<Fits<Of<'tooltip'>, Tip<{ relationship: 'label' }>>>;
export type BulletListTakesMarker = Expect<Fits<Of<'text-list'>, With<'text-list', 'items', { ordered: false; marker: 'dot' }>>>;
export type HandledQueryFits = Expect<Fits<Of<'main-menu'>, With<'main-menu', 'items', { query: string; onQueryChange: Run }>>>;
export type AssociationWithIdFits = Expect<Fits<Of<'visually-hidden'>, { id: string; content: string; variant: 'aria-association' }>>;
export type ToggleTagsFit = Expect<Fits<Of<'tag'>, { items: readonly TagItem[]; mode: 'toggle'; selectedIds: readonly string[]; onSelectionChange: Run }>>;
type Item<Children> = { id: string; content: string; children: readonly Children[] };
export type ThreeLevelListFits = Expect<Fits<TextListItem, Item<Item<{ id: string; content: string }>>>>;
export type FourLevelListIsRejected = Expect<Rejects<TextListItem, Item<Item<Item<{ id: string; content: string }>>>>>;
export type LowerLevelsFitTheTopLevel = Expect<Fits<TextListItem, NestedTextListItem>>;

export type ValueNeedsListener = Expect<Rejects<ControlledValue<string>, { value: string }>>;
export type DefaultNeedsNoListener = Expect<Fits<ControlledValue<string>, { defaultValue: string }>>;
export type DisabledFieldNeedsNoListener = Expect<Fits<ControlledText, { value: string; disabled: true }>>;
export type ReadOnlyTextNeedsNoListener = Expect<Fits<ControlledText, { value: string; readOnly: true }>>;
export type WritableTextNeedsListener = Expect<Rejects<ControlledText, { value: string; readOnly: false }>>;
export type ConfirmationListensToACalendar = Expect<Fits<CalendarSelection, { value: string; onConfirm: Run }>>;
export type CalendarValueNeedsListener = Expect<Rejects<CalendarSelection, { value: string }>>;

type Controlling = {
  accordion: { items: readonly []; openIds: readonly string[] };
  'bottom-sheet': { title: string; open: boolean };
  carousel: { items: readonly []; index: number };
  checkbox: { label: string; checked: boolean };
  disclosure: { label: string; contentId: string; open: boolean };
  'in-page-navigation': { sections: readonly []; activeId: string };
  'main-menu': { items: readonly []; expandedId: string };
  'quantity-toggle': { label: string; value: number };
  'range-slider': { label: string; value: number };
  'side-navigation': { items: readonly []; expandedIds: readonly string[] };
  switch: { label: string; checked: boolean };
  'text-input': { label: string; value: string };
  textarea: { label: string; value: string };
};
type Handlers = { onOpenChange: Run; onIndexChange: Run; onCheckedChange: Run; onActiveChange: Run; onExpandedChange: Run; onValueChange: Run };
type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
type Unheard = { [Id in keyof Controlling]: Fits<Of<Id>, Controlling[Id]> extends true ? Id : never }[keyof Controlling];
type Heard = { [Id in keyof Controlling]: Fits<Of<Id>, Controlling[Id] & Handlers> extends true ? Id : never }[keyof Controlling];
export type NoControlledStateGoesUnheard = Expect<Same<Unheard, never>>;
export type EveryControlledStateFitsWithAListener = Expect<Same<Heard, keyof Controlling>>;

export type OneOpenPanel = Expect<Fits<Of<'accordion'>, { items: readonly []; multiple: false; defaultOpenIds: readonly [string] }>>;
export type SingleAccordionRejectsTwoOpenPanels = Expect<Rejects<Of<'accordion'>, { items: readonly []; multiple: false; defaultOpenIds: readonly [string, string] }>>;
export type WeekHasSevenNames = Expect<Rejects<WeekdayNames, readonly [string, string]>>;
export type YearHasTwelveNames = Expect<Rejects<MonthNames, WeekdayNames>>;
export type TourHasSteps = Expect<Rejects<Of<'coach-mark'>, Tour<{ steps: readonly [] }>>>;
export type FabDoesSomething = Expect<Rejects<Of<'fab'>, Fab<unknown>>>;
export type FabHasAtMostThreeActions = Expect<Rejects<Of<'fab'>, Fab<{ actions: readonly [FABAction, FABAction, FABAction, FABAction] }>>>;
export type SizesNeedSrcset = Expect<Rejects<Of<'image'>, { src: string; alt: string; sizes: string }>>;
export type DecorativeImageNeedsNoAlt = Expect<Fits<Of<'image'>, { src: string; decorative: true }>>;
export type EmptyAltMeansDecorative = Expect<Rejects<WrittenAlt<''>, { alt: '' }>>;
export type LoadedAltIsNotChecked = Expect<Fits<WrittenAlt<string>, { alt: string }>>;

type Level = { id: string; label: string; percent: number };
export type DefaultLevelsNeedNoStart = Expect<Fits<Of<'resize'>, Record<never, never>>>;
export type CustomLevelsNeedAStart = Expect<Rejects<Of<'resize'>, { levels: readonly [Level] }>>;
export type CustomLevelsWithAStartFit = Expect<Fits<Of<'resize'>, { levels: readonly [Level]; defaultValue: string }>>;
export type ResizeHasAtMostFiveLevels = Expect<Rejects<Of<'resize'>, { levels: readonly [Level, Level, Level, Level, Level, Level]; defaultValue: string }>>;

type Place = { id: string; label: string; href: string; icon: string };
type Menu = { label: string; onRequest: Run };
export type TabBarTakesFivePlaces = Expect<Fits<Of<'tab-bar'>, { currentId: string; items: readonly [Place, Place, Place, Place, Place] }>>;
export type MenuActionTakesTheFifthPlace = Expect<Rejects<Of<'tab-bar'>, { currentId: string; items: readonly [Place, Place, Place, Place, Place]; menuAction: Menu }>>;

export type DeadNavigationItemIsRejected = Expect<Rejects<NavigationItem, { id: string; label: string }>>;
export type HiddenCurrentItemIsRejected = Expect<Rejects<Of<'breadcrumb'>, Crumbs<{ currentItem: { id: string; label: string } }>>>;
export type QueryNeedsItsHandler = Expect<Rejects<Of<'main-menu'>, With<'main-menu', 'items', { query: string }>>>;

type Save = { id: string; label: string; kind: 'button' };
type Snack<Props> = { message: null; onDismiss: Run } & Props;
export type ButtonActionNeedsAHandler = Expect<Rejects<Of<'snackbar'>, Snack<{ action: Save }>>>;
export type LinkActionNeedsNone = Expect<Fits<Of<'snackbar'>, Snack<{ action: { id: string; label: string; kind: 'link'; href: string } }>>>;
export type ToolbarNeedsAHandler = Expect<Rejects<Of<'structured-list'>, { items: readonly []; toolbar: readonly [{ id: string; label: string }] }>>;
type Columns<Sortable> = { caption: string; rows: readonly []; columns: readonly [{ id: string; label: string; kind: 'text'; sortable: Sortable }] };
export type SortableColumnsNeedAHandler = Expect<Rejects<Of<'table'>, Columns<true>>>;
export type HandledSortableColumnsFit = Expect<Fits<Of<'table'>, Columns<true> & { onSortChange: Run }>>;
export type PlainColumnsNeedNone = Expect<Fits<Of<'table'>, Columns<false>>>;
export type RemovableTagsNeedAHandler = Expect<Rejects<Of<'tag'>, { items: readonly TagItem[]; mode: 'removable' }>>;
export type ToggleTagsNeedAHandler = Expect<Rejects<Of<'tag'>, { items: readonly TagItem[]; mode: 'toggle'; selectedIds: readonly string[] }>>;

export type SpokenVideoNeedsCaptions = Expect<Rejects<Of<'accessible-media'>, Media<{ media: { kind: 'multimedia'; src: string; type: string } }>>>;
export type AudioHasNothingToDescribe = Expect<Rejects<Of<'accessible-media'>, Media<{ media: { kind: 'audio'; src: string; type: string }; descriptionTrack: Track }>>>;
type Sent<Props> = { id: string; file: File } & Props;
export type FailedFileSaysWhy = Expect<Rejects<FileRecord, Sent<{ status: 'error' }>>>;
export type OnlyUploadsHaveProgress = Expect<Rejects<FileRecord, Sent<{ status: 'staged'; progress: number }>>>;
export type UploadHasProgress = Expect<Fits<FileRecord, Sent<{ status: 'uploading'; progress: number }>>>;

export type CountIsANumber = Expect<Rejects<Of<'badge'>, { numeric: true; label: 'new' }>>;
export type CappedCountFits = Expect<Fits<Of<'badge'>, { numeric: true; label: '99+' }>>;
type Field<Props> = { label: string } & Props;
export type InvalidFieldIsNotASuccess = Expect<Rejects<Of<'text-input'>, Field<{ status: 'success'; invalid: true }>>>;
export type UnknownInputModeIsRejected = Expect<Rejects<Of<'text-input'>, Field<{ inputMode: 'number' }>>>;
export type QuantityIsNeverEmpty = Expect<Same<Extract<keyof Of<'quantity-toggle'> | keyof Of<'range-slider'>, 'required'>, never>>;

export type ButtonNeedsAName = Expect<Rejects<ActionName<string>, { variant: 'primary' }>>;
export type ButtonNamedByItsContent = Expect<Fits<ActionName<string>, { children: string }>>;
export type IconButtonNeedsAWrittenName = Expect<Rejects<ActionName<string>, { variant: 'icon'; children: string }>>;
export type NamedIconButtonFits = Expect<Fits<ActionName<string>, { variant: 'icon'; 'aria-label': string }>>;
export type DialogKeepsAWayOut = Expect<Rejects<ModalExit<string, string>, { showCloseButton: false }>>;
export type DialogMayBringItsOwnWayOut = Expect<Fits<ModalExit<string, string>, { showCloseButton: false; actions: string }>>;
export type HiddenTextIsNotEmpty = Expect<Rejects<HiddenText<string>, { children?: string }>>;

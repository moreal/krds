import type { AccessibleName, CoachMarkBoundary, CoachMarkStep, ControlledOpen, DateSelection, FABAction, FullCatalogContractMap, LinkTagItem, NestedTextListItem, PaginationContract, PassiveCoachMarkStep, TagItem, TextListItem, TutorialPanelContract } from '../src/index.js';

type ControlledName<Default> = Default extends `default${infer Name}` ? Uncapitalize<Name> : never;
type Accepts<Props, Name> = Name extends keyof Props ? ([NonNullable<Props[Name]>] extends [never] ? false : true) : false;
type DefaultsAcceptedWithControlled<Props> = Props extends unknown
  ? { [Default in Extract<keyof Props, `default${string}`>]: Accepts<Props, Default> extends true ? (Accepts<Props, ControlledName<Default>> extends true ? Default : never) : never }[Extract<keyof Props, `default${string}`>]
  : never;
type Offenders = { [Id in keyof FullCatalogContractMap]: [DefaultsAcceptedWithControlled<FullCatalogContractMap[Id]>] extends [never] ? never : Id }[keyof FullCatalogContractMap];

type Expect<Condition extends true> = Condition;
export type EveryContractSeparatesControlledFromDefault = Expect<[Offenders] extends [never] ? true : false>;
export type TheCheckIsNotVacuous = Expect<[DefaultsAcceptedWithControlled<{ open?: boolean; defaultOpen?: boolean }>] extends [never] ? false : true>;

export const controlled: ControlledOpen = { open: true };
export const uncontrolled: ControlledOpen = { defaultOpen: true };
export const neither: ControlledOpen = {};
declare const maybeOpen: boolean | undefined;
export const forwarded: ControlledOpen = { open: maybeOpen };
// @ts-expect-error
export const both: ControlledOpen = { open: true, defaultOpen: true };

declare const pagination: Pick<PaginationContract, 'pageCount' | 'hrefForPage'>;
// @ts-expect-error
export const bothPages: PaginationContract = { ...pagination, page: 1, defaultPage: 1 };

declare const tutorial: Pick<TutorialPanelContract, 'tasks' | 'activeTaskId' | 'activeStepId' | 'startActionId'>;
export const mixed: TutorialPanelContract = { ...tutorial, open: true, defaultRunning: false, activePanel: 'help' };
// @ts-expect-error
export const bothRunning: TutorialPanelContract = { ...tutorial, open: true, running: true, defaultRunning: true };

type Fits<Contract, Props> = Props extends Contract ? true : false;
type Rejects<Contract, Props> = Fits<Contract, Props> extends true ? false : true;
type Of<Id extends keyof FullCatalogContractMap> = FullCatalogContractMap[Id];
type With<Id extends keyof FullCatalogContractMap, Shared extends string, Props> = Pick<Of<Id>, Extract<keyof Of<Id>, Shared>> & Props;
type Run = () => void;
type Confirm = () => boolean;
type Listen = (detail: never) => void;
type Range = { start: string; end: string };

export type DateValueFollowsMode = Expect<Fits<DateSelection, { value: string; mode?: 'single' }>>;
export type RangeValueFollowsMode = Expect<Fits<DateSelection, { value: Range; mode: 'range' }>>;
export type SingleRejectsRange = Expect<Rejects<DateSelection, { value: Range; mode: 'single' }>>;
export type RangeRejectsSingle = Expect<Rejects<DateSelection, { value: string; mode: 'range' }>>;
export type RangeRejectsOneEnd = Expect<Rejects<DateSelection, { value: { start: string; end: null }; mode: 'range' }>>;

export type NameFromLabel = Expect<Fits<AccessibleName<string>, { label: string }>>;
export type NameFromReference = Expect<Fits<AccessibleName<string>, { 'aria-labelledby': string }>>;
export type NameIsRequired = Expect<Rejects<AccessibleName<string>, { label?: string }>>;

type Crumbs<Props> = With<'breadcrumb', 'items' | 'home', Props>;
export type CurrentItemMayBeOmitted = Expect<Fits<Of<'breadcrumb'>, Crumbs<{ omitCurrent: true }>>>;
export type ShownCurrentItemIsRequired = Expect<Rejects<Of<'breadcrumb'>, Crumbs<{ omitCurrent: false }>>>;

type Pages<Props> = With<'pagination', 'pageCount' | 'hrefForPage', Props>;
type LoadMore = { shown: number; total: number; pending: boolean; onLoadMore: Run };
export type LoadMoreFits = Expect<Fits<Of<'pagination'>, Pages<{ variant: 'load-more'; loadMore: LoadMore }>>>;
export type LoadMoreIsRequired = Expect<Rejects<Of<'pagination'>, Pages<{ variant: 'load-more' }>>>;
export type NumbersRejectLoadMore = Expect<Rejects<Of<'pagination'>, Pages<{ variant: 'number-links'; loadMore: LoadMore }>>>;

export type DecorativeImageHasEmptyAlt = Expect<Fits<Of<'image'>, { src: string; alt: ''; decorative: true }>>;
export type DecorativeImageRejectsAlt = Expect<Rejects<Of<'image'>, { src: string; alt: 'text'; decorative: true }>>;

type Slides<Props> = With<'carousel', 'items', Props>;
export type AutoplayFits = Expect<Fits<Of<'carousel'>, Slides<{ autoplay: true }>>>;
export type AutoplayRejectsPlaying = Expect<Rejects<Of<'carousel'>, Slides<{ autoplay: true; playing: true }>>>;
export type AutoplayRejectsDefaultPlaying = Expect<Rejects<Of<'carousel'>, Slides<{ autoplay: true; defaultPlaying: true }>>>;

export type OrderedListRejectsMarker = Expect<Rejects<Of<'text-list'>, With<'text-list', 'items', { ordered: true; marker: 'dot' }>>>;

type Actions = readonly FABAction[];
type Fab<Props> = With<'fab', 'label' | 'icon', Props>;
export type ExpandingFabFits = Expect<Fits<Of<'fab'>, Fab<{ actions: Actions; defaultExpanded: true }>>>;
export type ExpandingFabRejectsAction = Expect<Rejects<Of<'fab'>, Fab<{ actions: Actions; onAction: Run }>>>;
export type SingleFabRejectsExpanded = Expect<Rejects<Of<'fab'>, Fab<{ onAction: Run; expanded: true }>>>;

export type LinkTagsNeedHref = Expect<Rejects<Of<'tag'>, { items: readonly TagItem[]; mode: 'link' }>>;
export type LinkTagsFit = Expect<Fits<Of<'tag'>, { items: readonly LinkTagItem[]; mode: 'link' }>>;
export type StaticTagsRejectSelection = Expect<Rejects<Of<'tag'>, { items: readonly TagItem[]; mode: 'static'; selectedIds: readonly string[] }>>;
export type ToggleTagsRejectRemoval = Expect<Rejects<Of<'tag'>, { items: readonly TagItem[]; mode: 'toggle'; onRemove: Listen }>>;
export type OnlyAddFilterHasAppliedBar = Expect<Rejects<Of<'tag'>, { items: readonly TagItem[]; mode: 'removable'; appliedBarId: string }>>;

type Tour<Props> = { boundaries: readonly CoachMarkBoundary[]; startActionId: string } & Props;
type Passive = readonly PassiveCoachMarkStep[];
export type StoppableTourFits = Expect<Fits<Of<'coach-mark'>, Tour<{ steps: Passive; open: boolean; onStop: Run }>>>;
export type OnStopNeedsOpen = Expect<Rejects<Of<'coach-mark'>, Tour<{ steps: Passive; onStop: Run }>>>;
export type OnStopRejectsOnOpenChange = Expect<Rejects<Of<'coach-mark'>, Tour<{ steps: Passive; open: boolean; onStop: Run; onOpenChange: Run }>>>;
export type ActionStepsNeedAHandler = Expect<Rejects<Of<'coach-mark'>, Tour<{ steps: readonly CoachMarkStep[] }>>>;
export type HandledActionStepsFit = Expect<Fits<Of<'coach-mark'>, Tour<{ steps: readonly CoachMarkStep[]; onTargetAction: Confirm }>>>;

type Tip<Props> = { text: string; triggerId: string; textId: string } & Props;
export type DescriptionNeedsTriggerLabel = Expect<Rejects<Of<'tooltip'>, Tip<{ relationship: 'description' }>>>;
export type LabelRejectsTriggerLabel = Expect<Rejects<Of<'tooltip'>, Tip<{ relationship: 'label'; triggerLabel: string }>>>;

type Upload<Props> = With<'file-upload', 'files' | 'name' | 'label' | 'onFilesChange', Props>;
export type SeveralFilesMayBeLimited = Expect<Fits<Of<'file-upload'>, Upload<{ multiple: true; maxFiles: 3 }>>>;
export type OneFileRejectsMaxFiles = Expect<Rejects<Of<'file-upload'>, Upload<{ multiple: false; maxFiles: 3 }>>>;

export type QueryHandlerNeedsQuery = Expect<Rejects<Of<'main-menu'>, With<'main-menu', 'items', { onQueryChange: Run }>>>;

type Media<Props> = { title: string; transcript: { content: string } } & Props;
export type VideoTakesPoster = Expect<Fits<Of<'accessible-media'>, Media<{ media: { kind: 'multimedia'; src: string; type: string; poster: string } }>>>;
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
export type ToggleTagsFit = Expect<Fits<Of<'tag'>, { items: readonly TagItem[]; mode: 'toggle'; selectedIds: readonly string[] }>>;
type Item<Children> = { id: string; content: string; children: readonly Children[] };
export type ThreeLevelListFits = Expect<Fits<TextListItem, Item<Item<{ id: string; content: string }>>>>;
export type FourLevelListIsRejected = Expect<Rejects<TextListItem, Item<Item<Item<{ id: string; content: string }>>>>>;
export type LowerLevelsFitTheTopLevel = Expect<Fits<TextListItem, NestedTextListItem>>;

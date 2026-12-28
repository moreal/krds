import type { ControlledOpen, FullCatalogContractMap, PaginationContract, TutorialPanelContract } from '../src/index.js';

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

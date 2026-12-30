import type { ActionStep, AssertionStep, DefaultActions, DefaultAssertions, actions, assertions, query } from '@siheom/core';

export interface SiheomKit {
  actions: typeof actions;
  assertions: typeof assertions;
  query: typeof query;
}

export type SiheomStep = ActionStep<DefaultActions> | AssertionStep<DefaultAssertions>;

export interface SiheomScenario {
  componentId: string;
  caseId: string;
  behavior: string;
  steps: SiheomStep[];
}

import { contentScenarios } from './content.js';
import { formScenarios } from './forms.js';
import { navigationScenarios } from './navigation.js';
import { overlayScenarios } from './overlays.js';
import type { SiheomKit, SiheomScenario } from './types.js';

export { keepTestPageLoaded } from './test-page.js';
export type { SiheomKit, SiheomScenario, SiheomStep } from './types.js';

export const siheomScenarioExclusions: Readonly<Record<string, string>> = {
  badge: '이름도 역할도 없는 글자만 표시해 siheom으로 찾을 요소가 없다',
  favicon: '화면이 아니라 문서 head에 링크를 넣는다',
  masthead: '이름도 역할도 없는 안내 문장만 표시해 siheom으로 찾을 요소가 없다',
};

export function siheomScenarios(kit: SiheomKit): SiheomScenario[] {
  return [
    ...navigationScenarios(kit),
    ...contentScenarios(kit),
    ...formScenarios(kit),
    ...overlayScenarios(kit),
  ];
}

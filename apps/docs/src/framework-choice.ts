import { createSignal } from 'solid-js';

const storageKey = 'krds-demo-framework';
export const [frameworkOfThisPage, chooseFramework] = createSignal('solid');

export function rememberedFramework(): string | null {
 try { return sessionStorage.getItem(storageKey); } catch { return null; }
}
export function rememberFramework(framework: string) {
 chooseFramework(framework);
 try { sessionStorage.setItem(storageKey, framework); } catch {}
}

import { useId, useRef, useEffect, type ReactElement } from 'react';
import type { LanguageSwitcherContract, LanguageSwitcherIds } from '@unofficial-krds/contracts';
import { part, useValue, focusSafe, useFloatingBox } from '../../catalog-utils.js';
export type LanguageSwitcherProps = LanguageSwitcherContract;
export function LanguageSwitcher<const Locale extends string, const Current extends string>(props: LanguageSwitcherProps & LanguageSwitcherIds<Locale, Current>): ReactElement;
export function LanguageSwitcher({ currentLocale, options, onLocaleRequest, open, defaultOpen, onOpenChange }: LanguageSwitcherProps) { const id = useId(); const state = useValue(open, defaultOpen, false, 'LanguageSwitcher'); const root = useRef<HTMLElement>(null); const trigger = useRef<HTMLButtonElement>(null);const popup=useRef<HTMLUListElement>(null);const floating=useFloatingBox(state.current,trigger,popup); const request = (next: boolean) => { if (next === state.current)
    return; state.commit(next); onOpenChange?.({ open: next }); }; useEffect(() => { if (!state.current)
    return; const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node))
    request(false); }; document.addEventListener('pointerdown', outside); return () => document.removeEventListener('pointerdown', outside); }, [state.current]);
    // Two languages (component_10_01 L934–935): link only to the other language.
    const shown = options.length === 2 ? options.filter(option => option.locale !== currentLocale) : options; const list = <ul ref={popup} style={options.length<3?undefined:floating} {...part('language-switcher', 'list')} id={id} hidden={options.length > 2 && !state.current}>{shown.map(option => <li key={option.locale}><a {...part('language-switcher', 'option', currentLocale === option.locale ? 'current' : '')} href={option.href} lang={option.locale} hrefLang={option.locale} aria-describedby={`${id}-${option.locale}-description`} aria-current={currentLocale === option.locale ? 'true' : undefined} target={option.separateService ? '_blank' : undefined} rel={option.separateService ? 'noopener noreferrer' : undefined} onClick={e => { if (onLocaleRequest && !option.separateService && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    e.preventDefault();
    if (option.locale !== currentLocale)
        onLocaleRequest({ locale: option.locale, href: option.href });
    request(false);
} }}>{option.nativeLabel}</a> <span id={`${id}-${option.locale}-description`} lang="ko">({option.translatedLabel}){option.separateService ? ' (새 창 열림)' : ''}</span></li>)}</ul>; return <nav {...part('language-switcher', 'root')} aria-label="언어 변경" ref={root} onKeyDown={e => { if (e.key === 'Escape' && !e.nativeEvent.isComposing && state.current) {
    e.preventDefault();
    request(false);
    queueMicrotask(() => { if (trigger.current?.getAttribute('aria-expanded')==='false')
        trigger.current?.focus(); });
} }}>{options.length > 2 && <button {...part('language-switcher', 'trigger')} ref={trigger} type="button" aria-expanded={state.current} aria-controls={id} onClick={() => request(!state.current)}><span {...part('language-switcher', 'globe')} aria-hidden="true"></span>언어 변경 <span {...part('language-switcher', 'current')}>{options.find(o => o.locale === currentLocale)?.nativeLabel ?? currentLocale}</span></button>}{list}</nav>; }

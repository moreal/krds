import { createEffect, createMemo, createSignal, onSettled, untrack, type Accessor } from 'solid-js';
/** One timer per semantic generation; host message presence remains authoritative. */
export function notificationLifetime(signature: Accessor<string | null>, duration: Accessor<number | null>, paused: Accessor<boolean>, timeout: (generation: number) => void) {
    type Lifetime = {
        generation: number;
        remaining: number;
        consumed: boolean;
    };
    const [visible, setVisible] = createSignal(true);
    let previous: string | null = null;
    let serial = 0;
    onSettled(() => { const update = () => setVisible(!document.hidden); update(); document.addEventListener('visibilitychange', update); return () => document.removeEventListener('visibilitychange', update); });
    const invalid = (key: string | null, delay: number | null): boolean => !!key && delay !== null && (!Number.isFinite(delay) || delay <= 0);
    // solid-js only logs a throw inside an effect, so the first duration is checked while the owner is created and reaches the caller.
    untrack(() => { if (!paused() && invalid(signature(), duration()))
        throw new RangeError('Notification duration must be positive'); });
    // A new semantic signature starts a new generation; its duration is read once, when that generation starts.
    const record = createMemo<Lifetime>(current => { const next = signature(); if (next === previous)
        return current ?? { generation: 0, remaining: 0, consumed: false }; previous = next; return { generation: ++serial, remaining: untrack(duration) ?? 0, consumed: false }; });
    createEffect(() => { const current = record(); const key = signature(); const delay = duration(); if (!key || delay === null || current.consumed || !visible() || paused())
        return undefined; if (invalid(key, delay))
        throw new RangeError('Notification duration must be positive'); return current; }, current => { if (!current)
        return; const started = performance.now(); const timer = setTimeout(() => { if (current.generation !== serial || current.consumed)
        return; current.consumed = true; timeout(current.generation); }, current.remaining); return () => { clearTimeout(timer); current.remaining = Math.max(0, current.remaining - (performance.now() - started)); }; });
    return () => record().generation;
}

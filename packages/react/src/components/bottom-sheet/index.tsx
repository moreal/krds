import { useId, useRef, type ReactNode } from 'react';
import type { BottomSheetContract } from '@unofficial-krds/contracts';
import { part, useValue, focusSafe } from '../../catalog-utils.js';
import { NativeLayer } from '../../native-layer.js';
export type BottomSheetProps = BottomSheetContract & {
    id?: string;
    children?: ReactNode;
    actions?: ReactNode;
    trigger?: ReactNode;
};
export function BottomSheet({ open, defaultOpen, onOpenChange, title, description, onCancel, returnFocusId, dismissOnOutside = false, children, actions, trigger, initialFocusId, id: providedId }: BottomSheetProps) { const generatedId = useId(); const id = providedId ?? generatedId; const state = useValue(open, defaultOpen, false, 'BottomSheet');
    const dragStart=useRef<number|null>(null); const dragged=useRef(false); const request = (next: boolean, reason: 'close' | 'escape' | 'outside' | 'drag') => { if (state.current === next)
    return; state.commit(next); onOpenChange?.({ open: next, reason }); if (!next)
    onCancel?.(); }; return <>{trigger != null && <span onClick={() => request(true, 'close')}>{trigger}</span>}<NativeLayer surface="modal-parts" hosts="bottom-sheet" initialFocusId={initialFocusId === id ? undefined : initialFocusId} open={state.current} titleId={`${id}-title`} descriptionId={description ? `${id}-description` : undefined} onEscape={() => request(false, 'escape')} onOutside={dismissOnOutside ? () => request(false, 'outside') : undefined} onReleased={opener => focusSafe(document, opener, returnFocusId)}><div data-krds-component="modal" data-krds-part="body" data-krds-state=""><div {...part('bottom-sheet', 'root', 'open')} id={id}><button {...part('bottom-sheet', 'handle')} type="button" aria-label="시트 닫기" onPointerDown={e=>{dragStart.current=e.clientY;dragged.current=false;e.currentTarget.setPointerCapture(e.pointerId);}} onPointerUp={e=>{const start=dragStart.current;dragStart.current=null;if(start!==null&&e.clientY-start>60){dragged.current=true;request(false,'drag');}}} onPointerCancel={()=>{dragStart.current=null;dragged.current=false;}} onClick={e => { if (dragged.current && e.detail !== 0) { dragged.current = false; return; } dragged.current = false; request(false, 'close'); }}/><div {...part('bottom-sheet', 'header')}><h2 {...part('bottom-sheet', 'title')} id={`${id}-title`}>{title}</h2><button {...part('bottom-sheet', 'close')} id={`${id}-close`} type="button" onClick={() => request(false, 'close')}>닫기</button></div>{description && <p id={`${id}-description`}>{description}</p>}<div {...part('bottom-sheet', 'body')}>{children}</div></div></div>{actions != null && <div data-krds-component="modal" data-krds-part="actions" data-krds-state=""><div {...part('bottom-sheet', 'actions')}>{actions}</div></div>}</NativeLayer></>; }

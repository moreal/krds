import { createContextId } from '@builder.io/qwik';
export interface ModalComposed { titleId?: string; hosts?: 'bottom-sheet' }
export const ModalComposition = createContextId<ModalComposed>('krds.modal-composition');

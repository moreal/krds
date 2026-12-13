import { createContext } from 'solid-js';
export const ModalDismissCause = createContext<{ titleId: string; report: (reason: 'close' | 'escape' | 'outside') => void } | null>(null);

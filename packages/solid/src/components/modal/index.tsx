import type { JSX } from '@solidjs/web';
import type { OpenChangeDetails } from '@unofficial-krds/contracts';
import { ModalSurface } from './surface';
export interface ModalProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title' | 'children' | 'onChange'> {
    title: JSX.Element;
    titleId?: string;
    description?: JSX.Element;
    descriptionId?: string;
    children?: JSX.Element;
    actions?: JSX.Element;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (details: OpenChangeDetails) => void;
    closeOnOutsideClick?: boolean;
    showCloseButton?: boolean;
    initialFocusId?: string;
    returnFocusId?: string;
    closeLabel?: string;
    locale?: 'ko-KR' | 'en-US';
}
export function Modal(props: ModalProps): JSX.Element {
    return ModalSurface(props);
}

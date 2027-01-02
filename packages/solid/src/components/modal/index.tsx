import type { JSX } from '@solidjs/web';
import type { ControlledOpen, ModalExit } from '@unofficial-krds/contracts';
import { ModalSurface } from './surface';
export type ModalProps = ControlledOpen & ModalExit<JSX.Element, JSX.Element> & Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title' | 'children' | 'onChange'> & {
    title: JSX.Element;
    titleId?: string;
    description?: JSX.Element;
    descriptionId?: string;
    closeOnOutsideClick?: boolean;
    initialFocusId?: string;
    returnFocusId?: string;
    closeLabel?: string;
    locale?: 'ko-KR' | 'en-US';
};
export function Modal(props: ModalProps): JSX.Element {
    return ModalSurface(props);
}

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import type { ActionName } from '@unofficial-krds/contracts';
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ActionName<NonNullable<ReactNode>> & {
  size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge';
};
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ variant = 'primary', size = 'medium', type = 'button', children, ...props }, ref) {
  return <button {...props} ref={ref} type={type} data-krds-component="button" data-krds-part="root" data-krds-variant={variant} data-krds-size={size} data-krds-state={props.disabled ? 'disabled' : ''}><span data-krds-component="button" data-krds-part="label" data-krds-state="">{children}</span></button>;
});

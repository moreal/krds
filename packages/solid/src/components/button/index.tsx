import { children, createEffect, omit, untrack } from 'solid-js';
import { isServer, type JSX } from '@solidjs/web';
import { rethrowToBoundary } from '../../internal/catalog';

export interface ButtonProps extends JSX.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'text' | 'icon';
  size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge';
  /** Decorative content after the action label; excluded from the accessible name. */
  icon?: JSX.Element;
}

export function Button(props: ButtonProps): JSX.Element {
  const native = omit(props, 'children', 'icon', 'variant', 'size', 'type', 'disabled');
  const content = children(() => props.children);
  function validate() {
    if (!['primary', 'secondary', 'tertiary', 'text', 'icon'].includes(props.variant ?? 'primary')) throw new TypeError('Invalid Button variant');
    if (!['xsmall', 'small', 'medium', 'large', 'xlarge'].includes(props.size ?? 'medium')) throw new TypeError('Invalid Button size');
    if (!['button', 'submit', 'reset'].includes(props.type || 'button')) throw new TypeError('Invalid Button type');
  }
  untrack(validate);
  let label!: HTMLSpanElement;
  function requireActionName(ariaLabel: string | false | undefined, ariaLabelledby: string | false | undefined) {
    const accessibleLabel = label.cloneNode(true) as HTMLSpanElement;
    accessibleLabel.querySelectorAll('[aria-hidden="true"], [hidden]').forEach(element => element.remove());
    const hasImageAlternative = [...accessibleLabel.querySelectorAll('img[alt], [role="img"][aria-label]')]
      .some(element => Boolean(element.getAttribute('alt')?.trim() || element.getAttribute('aria-label')?.trim()));
    if (!(ariaLabel || '').trim() && !(ariaLabelledby || '').trim() && !accessibleLabel.textContent?.trim() && !hasImageAlternative) throw new TypeError('Button requires an accessible action name');
  }
  const root = <button {...native} type={props.type || 'button'} disabled={props.disabled}
    data-krds-component="button" data-krds-part="root" data-krds-state={props.disabled ? 'disabled' : ''}
    data-krds-variant={props.variant ?? 'primary'} data-krds-size={props.size ?? 'medium'}>
    <span ref={label} data-krds-component="button" data-krds-part="label" data-krds-state="">{content()}</span>
    {props.icon != null && <span data-krds-component="button" data-krds-part="icon" data-krds-state="" aria-hidden="true">{props.icon}</span>}
  </button>;
  if (!isServer) untrack(() => requireActionName(props['aria-label'], props['aria-labelledby']));
  createEffect(() => {
    validate();
    content();
    return { ariaLabel: props['aria-label'], ariaLabelledby: props['aria-labelledby'] };
  }, { effect: ({ ariaLabel, ariaLabelledby }) => requireActionName(ariaLabel, ariaLabelledby), error: rethrowToBoundary });
  return root;
}

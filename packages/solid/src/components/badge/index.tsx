import type { BadgeContract } from '@unofficial-krds/contracts';
import { owned, validateConfiguration } from '../../internal/catalog';
export type BadgeProps = BadgeContract;
export function Badge(props: BadgeProps) {
  const validate = () => { if (!props.label.trim() || !['secondary', 'gray', 'point', 'danger', 'warning', 'success', 'information', 'disabled'].includes(props.tone ?? 'secondary'))
    throw new TypeError('Badge requires a label and supported tone'); };
  // Configuration errors throw from render(); the effect keeps checking later changes.
  validateConfiguration(validate);
  return <span {...owned('badge','root',props.numeric?'numeric':'')} data-krds-appearance={props.appearance ?? 'outline'} data-krds-tone={props.tone ?? 'secondary'} data-krds-size={props.size ?? 'medium'}><span {...owned('badge', 'label')}>{props.label}</span></span>;
}

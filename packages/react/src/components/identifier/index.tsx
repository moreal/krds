import { identifierText, type IdentifierContract } from '@unofficial-krds/contracts';
import { part } from '../../catalog-utils.js';
export type IdentifierProps = IdentifierContract;
export function Identifier({ institutionName, logo, relationshipText, theme = 'light' }: IdentifierProps) { return <section {...part('identifier', 'root', theme)} data-krds-theme={theme} aria-label={institutionName}><img {...part('identifier', 'logo')} src={logo.src} alt={institutionName}/><p {...part('identifier', 'text')}>{identifierText({ institutionName, relationshipText })}</p></section>; }

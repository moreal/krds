import { Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { HeaderIds, PageFrameContract } from '@unofficial-krds/contracts';
import { Footer } from '../footer';
import { Header, type HeaderProps } from '../header';
import { Masthead } from '../masthead';
import { SkipLink } from '../skip-link';
export type PageFrameProps = PageFrameContract<HeaderProps> & { beforeMain?: JSX.Element; children: JSX.Element };
export function PageFrame<const Id extends string, const Current extends string>(props: PageFrameProps & { header: HeaderIds<Id, Current> }): JSX.Element {
  const mainId = () => props.mainId ?? 'main-content';
  return <>
    <SkipLink visibility={props.skipLinkVisibility} links={[{ id: 'main', label: props.skipLinkLabel ?? '본문 바로가기', targetId: props.skipTargetId ?? mainId() }, ...props.extraSkipLinks ?? []]}/>
    <Masthead governmentService={props.governmentService}/>
    <Header {...props.header as HeaderProps}/>
    {props.beforeMain}
    <main id={mainId()} tabindex={-1}>{props.children}</main>
    <Show when={props.footer}>{footer => <Footer {...footer()} institution={props.institution}/>}</Show>
  </>;
}

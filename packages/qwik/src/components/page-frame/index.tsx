import { component$, Slot, type JSXChildren, type JSXOutput, type PublicProps, type QRL } from '@builder.io/qwik';
import type { HeaderIds, PageFrameContract } from '@unofficial-krds/contracts';
import type { ComponentRest } from '../../internal/catalog';
import { Footer } from '../footer';
import { Header, type HeaderProps } from '../header';
import { Masthead } from '../masthead';
import { SkipLink } from '../skip-link';
export type PageFrameProps = PageFrameContract<HeaderProps> & { onConfigurationError$?: QRL<(detail: { targetId: string; message: string }) => void> };
export const PageFrame: <const Id extends string, const Current extends string>(props: PublicProps<PageFrameProps> & { header: HeaderIds<Id, Current>; children: JSXChildren }, ...rest: ComponentRest) => JSXOutput = component$<PageFrameProps>((props) => {
  const mainId = props.mainId ?? 'main-content';
  return <>
    <SkipLink visibility={props.skipLinkVisibility} links={[{ id: 'main', label: props.skipLinkLabel ?? '본문 바로가기', targetId: props.skipTargetId ?? mainId }, ...props.extraSkipLinks ?? []]} onConfigurationError$={props.onConfigurationError$}/>
    <Masthead governmentService={props.governmentService}/>
    <Header {...props.header}/>
    <Slot name="before-main"/>
    <main id={mainId} tabIndex={-1}><Slot/></main>
    {props.footer && <Footer {...props.footer} institution={props.institution}/>}
  </>;
});

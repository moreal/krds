import type { ReactElement, ReactNode } from 'react';
import type { HeaderIds, PageFrameContract } from '@unofficial-krds/contracts';
import { Footer } from '../footer/index.js';
import { Header, type HeaderProps } from '../header/index.js';
import { Masthead } from '../masthead/index.js';
import { SkipLink } from '../skip-link/index.js';
export type PageFrameProps = PageFrameContract<HeaderProps> & { beforeMain?: ReactNode; children: NonNullable<ReactNode>; };
export function PageFrame<const Id extends string, const Current extends string>(props: PageFrameProps & { header: HeaderIds<Id, Current>; }): ReactElement;
export function PageFrame({ governmentService, institution, header, footer, mainId = 'main-content', skipTargetId = mainId, skipLinkLabel = '본문 바로가기', skipLinkVisibility, extraSkipLinks = [], beforeMain, children }: PageFrameProps) {
    return <>
        <SkipLink visibility={skipLinkVisibility} links={[{ id: 'main', label: skipLinkLabel, targetId: skipTargetId }, ...extraSkipLinks]}/>
        <Masthead governmentService={governmentService}/>
        <Header {...header}/>
        {beforeMain}
        <main id={mainId} tabIndex={-1}>{children}</main>
        {footer && <Footer {...footer} institution={institution}/>}
    </>;
}

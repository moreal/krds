import { inject, provide, type InjectionKey } from 'vue';

const hostOwnsMobileTrigger: InjectionKey<boolean> = Symbol('main-menu host owns mobile trigger');

export function provideHostMobileTrigger() {
    provide(hostOwnsMobileTrigger, true);
}

export function useHostOwnsMobileTrigger(): boolean {
    return inject(hostOwnsMobileTrigger, false);
}

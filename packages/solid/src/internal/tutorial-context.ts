import { createContext } from 'solid-js';
import type { TutorialStopDetails } from '@unofficial-krds/contracts';
export const TutorialCoordinator=createContext<{requestStop:(reason:TutorialStopDetails['reason'])=>void}|null>(null);

// Node --import runs before test-module static imports initialize Playwright's registry.
import { browserPath } from './support.mjs';

process.env.PLAYWRIGHT_BROWSERS_PATH ??= browserPath;

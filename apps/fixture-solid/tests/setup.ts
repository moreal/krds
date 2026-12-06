import type {} from '@unofficial-krds/test-contracts';
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from './render';

afterEach(() => {
  cleanup();
  window.__KRDS_FIXTURE__?.dispose();
});

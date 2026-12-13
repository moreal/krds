import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';

export default defineConfig({
  test: {
    include: ['tests/*.browser.test.ts'],
    passWithNoTests: false,
    browser: { enabled: true, provider: playwright(), headless: true, instances: [{ browser: 'chromium' }], viewport: { width: 1280, height: 800 } },
  },
});

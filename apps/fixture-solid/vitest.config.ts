import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';
import solid from '@solidjs/vite-plugin';

export default defineConfig({
  plugins: [solid()],
  test: {
    // Execution is real browser mode below; the node environment is never used for these files.
    environment: 'node',
    include: process.env.KRDS_TEST_MODE === 'probe' ? ['tests/siheom/native-probe.test.tsx'] : ['tests/siheom/*.test.tsx'],
    exclude: process.env.KRDS_TEST_MODE === 'probe' ? [] : ['tests/siheom/native-probe.test.tsx'],
    setupFiles: ['tests/setup.ts'],
    passWithNoTests: false,
    browser: {
      enabled: true,
      provider: playwright({ contextOptions: { locale: 'ko-KR', timezoneId: 'Asia/Seoul', colorScheme: 'light', reducedMotion: 'reduce' } }),
      headless: true,
      screenshotDirectory: `test-results/siheom-${process.pid}`,
      viewport: { width: 1280, height: 800 },
      instances: [{ browser: 'chromium' }],
    },
  },
});

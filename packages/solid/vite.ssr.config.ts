import { defineConfig, mergeConfig } from 'vite';
import client from './vite.config';

export default mergeConfig(client, defineConfig({
  build: {
    ssr: true,
    outDir: 'dist/server',
    emptyOutDir: true,
  },
}));

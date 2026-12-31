import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@shubamasthu/api-client': path.resolve(__dirname, '../../packages/api-client/src/index.ts'),
      '@shubamasthu/types': path.resolve(__dirname, '../../packages/types/src/index.ts'),
      '@shubamasthu/validation': path.resolve(__dirname, '../../packages/validation/src/index.ts'),
      '@shubamasthu/business-logic': path.resolve(
        __dirname,
        '../../packages/business-logic/src/index.ts',
      ),
      '@shubamasthu/design-tokens': path.resolve(
        __dirname,
        '../../packages/design-tokens/src/index.ts',
      ),
      '@shubamasthu/utils': path.resolve(__dirname, '../../packages/utils/src/index.ts'),
    },
  },
  server: {
    port: 5173,
  },
});

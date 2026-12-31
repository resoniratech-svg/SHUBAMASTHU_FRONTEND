import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const requiredPaths = [
  'package.json',
  'tsconfig.base.json',
  'eslint.config.js',
  'prettier.config.js',
  'apps/web/package.json',
  'apps/web/index.html',
  'apps/web/vite.config.js',
  'apps/web/src/app/App.jsx',
  'apps/web/src/app/main.jsx',
  'apps/web/src/app/router/index.jsx',
  'apps/mobile/package.json',
  'apps/mobile/app.json',
  'apps/mobile/eas.json',
  'apps/mobile/src/app/_layout.tsx',
  'apps/mobile/src/app/(tabs)/_layout.tsx',
  'packages/api-client/package.json',
  'packages/types/package.json',
  'packages/validation/package.json',
  'packages/business-logic/package.json',
  'packages/design-tokens/package.json',
  'packages/config/package.json',
  'packages/utils/package.json',
];

let hasErrors = false;

for (const rel of requiredPaths) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    console.error(`MISSING: ${rel}`);
    hasErrors = true;
    continue;
  }
  if (rel.endsWith('.json')) {
    try {
      JSON.parse(fs.readFileSync(full, 'utf8'));
    } catch (err) {
      console.error(`INVALID JSON: ${rel} (${err.message})`);
      hasErrors = true;
    }
  }
}

if (hasErrors) {
  process.exitCode = 1;
} else {
  console.log(`Workspace check passed (${requiredPaths.length} required files verified).`);
}

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const envPairs = [
  ['.env.example', '.env'],
  ['apps/web/.env.example', 'apps/web/.env'],
  ['apps/mobile/.env.example', 'apps/mobile/.env'],
];

console.log(`Node version: ${process.version}`);

for (const [srcRel, destRel] of envPairs) {
  const src = path.join(root, srcRel);
  const dest = path.join(root, destRel);
  if (!fs.existsSync(src)) {
    console.warn(`Missing template: ${srcRel}`);
    continue;
  }
  if (fs.existsSync(dest)) {
    console.log(`Skipped existing: ${destRel}`);
  } else {
    fs.copyFileSync(src, dest);
    console.log(`Created: ${destRel}`);
  }
}

console.log('Setup complete.');

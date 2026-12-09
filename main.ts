import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { buildPlaybook } from './src/playbook.ts';

function outputDirectory(): string {
  if (process.env.MAKEFUN_OUTPUT_DIR) return resolve(process.env.MAKEFUN_OUTPUT_DIR);
  return '/output';
}

const text = buildPlaybook();
const characters = [...text].length;
if (characters < 1 || characters > 900) {
  throw new Error(`playbook must be 1-900 characters, got ${characters}`);
}

const directory = outputDirectory();
mkdirSync(directory, { recursive: true });
writeFileSync(join(directory, 'entry.txt'), text, 'utf8');

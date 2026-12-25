import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const out = (line) => line.replace(/\d+/g, (line) => line.padStart(99, 0)).split('\t')[1];
writeFileSync(path.replace(/in/g, 'out'), readFileSync(path, 'utf8').split('\n').sort((a, b) =>-(out(a) <out(b))).join('\n'));
}
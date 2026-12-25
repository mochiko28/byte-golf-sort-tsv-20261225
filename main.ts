import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const nd = (line) => line.replace(/\d+/g, (line) => line.padStart(99, 0)).split('\t') [1];
 writeFileSync(path.split('in').join('out'), readFileSync(path, 'utf8').split('\n').sort((a, b) => - (nd(a) <nd(b))).join('\n'));
}
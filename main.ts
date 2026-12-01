// Release Notes From Real Life — entry (Node 22, standard library only).
// Writes one brutally honest changelog line (<=160 characters) to
// /output/entry.txt. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One line, changelog format: version, bug ID, a concrete 3 a.m. moment,
// and the punchline last — flat, factual, unflattering, no explanation.
const LINE =
  'v1.4.2 — Fixed the 3 a.m. wake-up loop (BUG-0312): brain now replays the embarrassing thing I said in 2019 instead of sleeping. Won\u2019t fix.';

if (LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} characters, over the 160 cap`);
}
if (!LINE.trim()) {
  throw new Error('entry line must not be empty');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');

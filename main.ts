import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The dog's verdict on the mailman: a two-star review with a grievance
// about missing treats and a professional bark at the gate.
const review = [
  'Two stars. He comes every day, smells like other people\'s houses,',
  'and has never once brought a single treat.',
  'The gate barking is professional, not personal.',
].join(' ');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || 'out';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), review, 'utf8');

// Self-check against the gate: 1–200 characters, not only whitespace,
// and the file on disk must match the intended line byte for byte.
if (review.length < 1 || review.length > 200 || review.trim().length === 0) {
  throw new Error(`gate check failed: length ${review.length}`);
}
const written = readFileSync(join(outDir, 'entry.txt'), 'utf8');
if (written !== review) {
  throw new Error('read-back mismatch: entry.txt drifted from the review');
}

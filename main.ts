// One Line, Anyone: Advice for a Fresh Start — entry program (Node 22, standard library only).
// Writes the one entry line (108 of at most 120 characters) to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "Begin again with one tiny promise kept before noon—proof you can trust yourself beats waiting to feel ready.";
if (entry.length < 1 || entry.length > 120 || entry.includes('\n')) {
  throw new Error(`entry must be one line of 1-120 characters, got ${entry.length}`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n', 'utf8');
console.log(entry);

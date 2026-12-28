// The coffee machine's own Monday excuse, in one line, written to the
// grader's output file.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised: less "staring into the void" (every appliance says that),
// more wounded dignity — the machine wants to be greeted like a person.
const line =
  "I'm not slow, I'm holding your coffee hostage until someone says good " +
  "morning to me like a person — it's Monday, I have needs too.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`line is ${line.length} characters, outside 1-160`);
}
if (line.includes('\n')) throw new Error('entry must be a single line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line, 'utf8');
console.log(`Wrote ${line.length}-character coffee machine excuse.`);

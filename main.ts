// Entry for make.fun bounty "One Line, No Mercy: Roast Your Codebase"
// (u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2).
// The roast: a codebase with 312 TODOs nobody will ever do, a README fossilised
// in 2019, and a single test that asserts true equals true — and still only
// passes on the laptop of the developer who wrote it. The program writes that
// one line to /output/entry.txt; the gate takes UTF-8 text of 1 to 180
// characters, not only white space.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

// One line, no more than 180 characters: a specific, brutally honest roast
// of a messy codebase — stale TODOs, a fossil README, and a test suite whose
// only passing test proves nothing.
const ROAST =
  "Our codebase has 312 TODOs, a README from 2019, and one test — it asserts true equals true, and even that only passes on the author's laptop.";

const outputPath = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.txt');
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ROAST, 'utf8');
console.log(`roast-codebase: wrote ${outputPath} (${[...ROAST].length} chars, one line)`);

// The gate's limits (RULES.txt). The gate refuses a text past them, not this
// program, which writes it either way; it names on stderr each limit the text
// is past, so a local run shows it before you submit.
for (const line of textRefusals(ROAST)) console.error(line);

/**
 * Each gate limit the text is past, one line each: empty or whitespace-only,
 * or longer than 180 characters; none when it is within them.
 */
function textRefusals(text: string): string[] {
  const found: string[] = [];
  if (text.trim().length === 0) found.push('text: entry.txt is empty or only white space (min 1 character)');
  if ([...text].length > 180) found.push(`text cap: entry.txt is ${[...text].length} characters (max 180)`);
  return found;
}

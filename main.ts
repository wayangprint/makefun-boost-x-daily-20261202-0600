// Entry program for a make.fun boost-posts bounty (Node 22, standard library only).
//
// The entry is the four X posts named in POSTS.json: each one quotes, or directly
// replies to, a different one of make.fun's newest posts on x.com/makefunai, all
// from the same public account, each carrying make.fun (or @makefunai) and the play
// code in its own words. The house reads POSTS.json from the submitted repository
// and the posts' reposts, quotes and likes from X, so nothing this program writes
// is scored. All it has to do is hand the list on: copy POSTS.json from the
// repository root into the output directory and exit 0.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no wall clock, no files outside the repository. The program prints
// nothing on success; on any problem it explains the problem on stderr and
// exits 1.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy the list, then read the copy back and check it matches the source byte
// for byte: a silent short write must fail the run, not hand the gate a
// truncated list.
function deliverList(): void {
  const source = join(botDir, 'POSTS.json');
  const target = join(outputDir, 'POSTS.json');
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, target);
  if (!readFileSync(source).equals(readFileSync(target))) {
    throw new Error(`copy of POSTS.json to ${target} does not match the source`);
  }
}

try {
  deliverList();
} catch (err) {
  console.error(`could not deliver POSTS.json from ${botDir} to ${outputDir}: ${(err as Error).message}`);
  process.exit(1);
}

// Entry program for a make.fun boost-posts bounty (Node 22, standard library only).
//
// The scored entry is the list of X posts in POSTS.json: each one quotes, or
// directly replies to, a different post of make.fun's newest posts on
// x.com/makefunai, all from the same public account, each carrying make.fun
// (or @makefunai) and the play code in its own words. The house reads
// POSTS.json out of the submitted repository and checks the posts, reposts,
// quotes and likes on X itself, so nothing this program writes is scored.
// This program only hands the list on: it copies POSTS.json from the bot
// directory into the output directory, checks the copy against the source
// byte for byte, and exits 0. Any failure is reported on stderr with exit 1.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no wall clock, no files outside the repository.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function handOnList(): void {
  const sourcePath = join(botDir, 'POSTS.json');
  const targetPath = join(outputDir, 'POSTS.json');
  const sourceBytes = readFileSync(sourcePath);
  let parsed: unknown;
  try {
    parsed = JSON.parse(sourceBytes.toString('utf8'));
  } catch (err) {
    throw new Error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  }
  if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as { posts?: unknown }).posts)) {
    throw new Error('POSTS.json does not contain a posts array');
  }
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, targetPath);
  const targetBytes = readFileSync(targetPath);
  if (!sourceBytes.equals(targetBytes)) {
    throw new Error(`copy of POSTS.json to ${targetPath} differs from the source`);
  }
}

try {
  handOnList();
} catch (err) {
  console.error(`could not hand on POSTS.json from ${botDir} to ${outputDir}: ${(err as Error).message}`);
  process.exit(1);
}

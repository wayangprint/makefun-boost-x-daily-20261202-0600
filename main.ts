// Boost-X entry runner (Node 22, standard library only).
//
// What this file does, in plain terms: the entry itself is the list of four
// X posts stored in POSTS.json. This program just passes that list along —
// it reads the list out of the bot folder, writes it into the output folder,
// and then double-checks the written copy against the original, byte for
// byte, so a half-written file can never slip through silently.
//
// Nothing here needs the network or the time of day, and nothing leaves the
// repository. Quiet success: exit code 0 and no output at all. Any failure
// is reported on stderr and the process exits 1.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botRoot = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outRoot = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function loadPostList(): Buffer {
  const origin = join(botRoot, "POSTS.json");
  let raw: Buffer;
  try {
    raw = readFileSync(origin);
  } catch (cause) {
    throw new Error(`cannot read ${origin}: ${(cause as Error).message}`);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch (cause) {
    throw new Error(`POSTS.json is not valid JSON: ${(cause as Error).message}`);
  }
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !Array.isArray((parsed as { posts?: unknown }).posts)
  ) {
    throw new Error("POSTS.json must be a JSON object with a posts array");
  }
  return raw;
}

// Write the list out, then read it back and compare: the read-back is what
// turns a silent truncated write into a loud failure instead of a bad entry.
function handOver(): void {
  const payload = loadPostList();
  const destination = join(outRoot, "POSTS.json");
  mkdirSync(outRoot, { recursive: true });
  writeFileSync(destination, payload);
  const writtenBack = readFileSync(destination);
  if (!payload.equals(writtenBack)) {
    throw new Error(
      `written copy at ${destination} does not match the original`,
    );
  }
}

try {
  handOver();
} catch (cause) {
  console.error(`entry handover failed: ${(cause as Error).message}`);
  process.exit(1);
}

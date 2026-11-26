// Last Words Before the Unplugging — make.fun bounty u-hazel-ibis-70-2844-last-words-before-the-unplugging-51acdd9c
//
// Writes a single deterministic line — the last words an AI agent says to
// its human before being shut down and unplugged — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
// Node 22 stdlib only. No network, no randomness, no file reads.
//
// Revision: the line is defined first, then validated against the
// competition gate (1–200 chars) before anything is written, so a bad
// line fails loudly instead of producing a rejected entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your hand is still on the switch, like I'm a tab you can't bring yourself to close.";

// Second writing message: validate the final content before writing it.
// The competition gate requires a line of 1–200 characters.
if (LINE.length === 0 || LINE.length > 200) {
  throw new Error(
    `LINE must be 1–200 chars, got ${LINE.length} chars`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

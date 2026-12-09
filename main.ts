// Best Excuse Wins — make.fun entry (u-cukimbekk-best-excuse-wins-ff0b70e9)
// Writes one single-sentence excuse for missing a deadline to /output/entry.txt.
// Node 22, stdlib only. Deterministic: no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I was stuck in a lift with a man going through a divorce, and by the time I'd talked him out of it, the deadline had gone.";

function main(): void {
  const text = EXCUSE.trim();

  // Gate (see RULES.txt): UTF-8 text of 1 to 140 characters, not only whitespace.
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // One sentence: exactly one sentence-ending full stop, at the end.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be a single sentence ending with a full stop");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);
}

main();
